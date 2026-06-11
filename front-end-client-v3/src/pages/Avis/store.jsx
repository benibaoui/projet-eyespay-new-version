import React from 'react'
import { api, getSession } from '../../services/api.js'
import { BOUTIQUES, POSTS, SHOP_PRODUCTS, PEOPLE } from './data.jsx'

// ════════════════════════════════════════════════════════════
// Store des vraies données "Avis & Achats"
// Charge boutiques/produits/avis depuis l'API et remplit les maps
// partagées (BOUTIQUES, SHOP_PRODUCTS, POSTS) lues par les écrans.
// Garde le design : si une boutique n'a pas de photo, on retombe sur
// le placeholder dégradé via `hue`.
// ════════════════════════════════════════════════════════════

let loaded = false
const listeners = new Set()
let status = 'idle' // idle | loading | ready | error
let version = 0     // incrémenté à chaque mutation → force les re-render

function notify() { version++; listeners.forEach((fn) => fn(status)) }

// catégorie backend → catégorie d'onglet Découvrir (best effort)
function catGroupe(c = '') {
  const s = c.toLowerCase()
  if (/mode|vetement|wax|pagne/.test(s)) return 'Mode'
  if (/resto|food|plat|cuisine|restau/.test(s)) return 'Food'
  if (/tech|electro|audio|accessoire/.test(s)) return 'Tech'
  if (/beaut|cosm|soin/.test(s)) return 'Beauté'
  if (/maison|auto|piece/.test(s)) return 'Maison'
  return 'Tout'
}

// teinte stable dérivée d'un id si le backend n'en fournit pas
function hueFromId(id = '') {
  let h = 0
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 360
  return h
}

// Enregistre une personne (auteur d'avis) dans PEOPLE si absente.
function ensurePerson(u) {
  if (!u) return 'anon'
  const key = u.id || 'anon'
  if (!PEOPLE[key]) {
    PEOPLE[key] = {
      name: u.nom || 'Client Eyespay',
      handle: u.identifiantEyespay ? '@' + u.identifiantEyespay : '@client',
      bio: 'Membre Eyespay',
      followers: 0, following: 0,
      photo: u.photoProfil || null,
    }
  }
  return key
}

// Transforme une boutique API → entrée BOUTIQUES[key] (format écran).
function mapBoutique(b) {
  return {
    id: b.id,
    proprietaireId: b.proprietaire?.id || null,  // pour cibler le wallet du vendeur
    name: b.nomBoutique,
    cat: b.categorie,
    catGroupe: catGroupe(b.categorie),
    hue: b.hue ?? hueFromId(b.id),
    rating: b.noteReelle ?? b.noteGlobale ?? 0,
    reviews: b.nbAvis ?? b._count?.avisClients ?? 0,
    followers: 0,
    loc: b.adresse || '',
    verified: !!b.verifie,
    blurb: b.description || '',
    photo: b.photoProfil && b.photoProfil.startsWith('/') ? b.photoProfil : (b.photoProfil || null),
    cover: b.photoCouverture || null,
  }
}

// Transforme un produit API → entrée catalogue (format shopProducts()).
function mapProduit(p, shopKey, i, shopHue) {
  return {
    id: p.id,
    shop: shopKey,
    product: p.nom,
    price: Number(p.prix),
    type: 'photo',
    hue: p.hue ?? (shopHue + i * 16) % 360,
    rating: 0,         // pas de note par produit pour l'instant
    reviews: 0,
    sold: 0,
    desc: p.description || '',
    photo: p.photo || null,
    user: 'anon',
  }
}

// Transforme un avis API → post du fil (format POSTS).
function mapAvis(a, shopKey, shop) {
  const userKey = ensurePerson(a.utilisateur)
  return {
    id: a.id,
    user: userKey,
    shop: shopKey,
    product: shop?.name || 'Achat',
    price: 0,
    hue: shop?.hue ?? 145,
    type: a.video ? 'video' : 'photo',
    rating: a.note || 5,
    caption: a.commentaire || '',
    likes: a.nbLikes ?? 0,
    comments: a.nbCommentaires ?? 0,
    likedByMe: !!a.likedByMe,
    time: tempsRelatif(a.dateAvis || a.createdAt),
    verifie: !!a.verifie,
    photo: a.photo || null,
    video: a.video || null,
  }
}

function tempsRelatif(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  const diff = Date.now() - d.getTime()
  const h = Math.floor(diff / 3600000)
  if (h < 1) return "à l'instant"
  if (h < 24) return `${h} h`
  const j = Math.floor(h / 24)
  if (j < 7) return `${j} j`
  return `${Math.floor(j / 7)} sem`
}

// Vide les maps de démo et les remplit avec les vraies données.
function remplir(boutiques, produitsParBoutique, avisParBoutique) {
  // reset maps (on garde l'objet référencé par les imports)
  for (const k of Object.keys(BOUTIQUES)) delete BOUTIQUES[k]
  for (const k of Object.keys(SHOP_PRODUCTS)) delete SHOP_PRODUCTS[k]
  POSTS.length = 0

  for (const b of boutiques) {
    const m = mapBoutique(b)
    BOUTIQUES[b.id] = m

    const prods = (produitsParBoutique[b.id] || []).map((p, i) => mapProduit(p, b.id, i, m.hue))
    // SHOP_PRODUCTS stocke des tuples [nom,prix,type,note×10,avis,vendus,desc] dans la démo,
    // mais shopProducts() le re-mappe. Ici on court-circuite en mémorisant les vrais produits
    // sous une forme déjà mappée, et shopProducts lira ce cache.
    SHOP_PRODUCTS[b.id] = prods

    const avis = (avisParBoutique[b.id] || []).map((a) => mapAvis(a, b.id, m))
    for (const post of avis) POSTS.push(post)
  }
}

export async function chargerAvisAchats(force = false) {
  if (loaded && !force) return status
  status = 'loading'; notify()
  try {
    const { userId } = getSession()
    const boutiques = await api.getBoutiques()
    const visibles = (boutiques || []).filter((b) => b.statut !== 'INACTIF')

    const produitsParBoutique = {}
    const avisParBoutique = {}
    await Promise.all(
      visibles.map(async (b) => {
        const [prods, avis] = await Promise.all([
          api.getBoutiqueProduits(b.id).catch(() => []),
          api.getBoutiqueAvis(b.id, userId).catch(() => []),
        ])
        produitsParBoutique[b.id] = prods || []
        avisParBoutique[b.id] = avis || []
      })
    )

    remplir(visibles, produitsParBoutique, avisParBoutique)
    loaded = true
    status = 'ready'; notify()
  } catch (e) {
    status = 'error'; notify()
  }
  return status
}

// Like / unlike un post (avis) réel. Met à jour le POST en mémoire + notifie.
export async function toggleLikePost(postId) {
  const { userId } = getSession()
  if (!userId) return
  const post = POSTS.find((p) => p.id === postId)
  if (!post) return
  // Optimiste : on bascule tout de suite.
  const avant = { liked: post.likedByMe, likes: post.likes }
  post.likedByMe = !post.likedByMe
  post.likes = Math.max(0, post.likes + (post.likedByMe ? 1 : -1))
  notify()
  try {
    const res = await api.toggleLikeAvis(postId, userId)
    post.likedByMe = res.liked
    post.likes = res.nbLikes
    notify()
  } catch (e) {
    // rollback en cas d'échec
    post.likedByMe = avant.liked
    post.likes = avant.likes
    notify()
  }
}

// Incrémente le compteur de commentaires d'un post (après ajout réel).
export function bumpCommentCount(postId) {
  const post = POSTS.find((p) => p.id === postId)
  if (post) { post.comments = (post.comments || 0) + 1; notify() }
}

// Hook : déclenche le chargement et expose le statut (+ re-render sur mutation).
export function useAvisData() {
  const [, force] = React.useReducer((x) => x + 1, 0)
  const [s, setS] = React.useState(status)
  React.useEffect(() => {
    const fn = (st) => { setS(st); force() }
    listeners.add(fn)
    chargerAvisAchats()
    setS(status)
    return () => listeners.delete(fn)
  }, [])
  return s
}

// Hook léger : se re-render à chaque mutation du store (likes, commentaires…).
export function useAvisVersion() {
  const [, force] = React.useReducer((x) => x + 1, 0)
  React.useEffect(() => {
    const fn = () => force()
    listeners.add(fn)
    return () => listeners.delete(fn)
  }, [])
  return version
}
