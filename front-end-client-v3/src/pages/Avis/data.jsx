import React from 'react'
import { EYESPAY, Icon, I, Avatar, fmt } from '../../shared/index.jsx'

// ════════════════════════════════════════════════════════════
// Eyespay — "Avis & Achats" · données, atomes & routeur interne
// Repris du prototype eyespay-new-design, converti en modules ESM.
// Réutilise EYESPAY / Icon / I / Avatar / fmt de shared/index.jsx.
// ════════════════════════════════════════════════════════════

// ── Glyphs (paths pour <Icon d=…>) ───────────────────────────
export const G = {
  heart:   'M12 20.4C12 20.4 3.6 15.3 3.6 9.1 3.6 6.2 5.9 4.4 8.3 4.4 10 4.4 11.3 5.3 12 6.5 12.7 5.3 14 4.4 15.7 4.4 18.1 4.4 20.4 6.2 20.4 9.1 20.4 15.3 12 20.4 12 20.4Z',
  comment: 'M21 11.5a8.5 8.5 0 0 1-12.6 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5Z',
  bookmark:'M6 3.5h12a1 1 0 0 1 1 1V21l-7-4.4L5 21V4.5a1 1 0 0 1 1-1Z',
  play:    'M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z',
  star:    'M12 3.4l2.7 5.5 6 .9-4.35 4.24 1.03 6L12 17.7l-5.38 2.84 1.03-6L3.3 9.8l6-.9Z',
  loc:     'M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  cart:    'M4 5h2l1.5 11h10L20 8H7M9 20a1 1 0 1 0 0 .01M17 20a1 1 0 1 0 0 .01',
  flame:   'M12 3c1 3 4 4 4 8a4 4 0 0 1-8 0c0-1 .5-2 1-2.5C9 11 8 12 8 14a4 4 0 0 0 8 0c0-4-3-7-4-11z',
  menu:    'M4 7h16M4 12h16M4 17h16',
  x:       'M6 6l12 12M18 6 6 18',
  back:    'm15 6-6 6 6 6',
  cam:     'M4 8h3l1.5-2.2h7L17 8h3v11H4zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  video:   'M4 6h11v12H4zM15 10l5-3v10l-5-3z',
  text:    'M5 6h14M5 12h14M5 18h9',
  check:   'M4 12l5 5L20 6',
  share:   'M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z',
  plus:    'M12 5v14M5 12h14',
  shield:  'M12 3 5 6v6c0 4.2 2.9 7.4 7 9 4.1-1.6 7-4.8 7-9V6l-7-3z',
  bolt:    'M13 2 4 14h7l-1 8 9-12h-7z',
  grid:    'M5 5h6v6H5zM13 5h6v6h-6zM5 13h6v6H5zM13 13h6v6h-6z',
  list:    'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
  expand:  'M4 9V5a1 1 0 0 1 1-1h4M20 9V5a1 1 0 0 0-1-1h-4M4 15v4a1 1 0 0 0 1 1h4M20 15v4a1 1 0 0 1-1 1h-4',
  pause:   'M7 5h3v14H7zM14 5h3v14h-3z',
  mute:    'M11 5 6 9H3v6h3l5 4zM16 9l5 6M21 9l-5 6',
  sound:   'M11 5 6 9H3v6h3l5 4zM16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14',
}

// ── Badge "vérifié par Eyespay" ───────────────────────────────
export function Verified({ size = 16, accent = EYESPAY.greenBright }) {
  return (
    <span style={{
      width: size, height: size, borderRadius: '50%', flexShrink: 0,
      background: accent, color: '#06231a',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: `0 0 8px ${accent}80`,
    }}>
      <Icon d={G.check} size={size * 0.62} stroke={3.4} />
    </span>
  )
}

// ── Notation étoilée ──────────────────────────────────────────
export function Stars({ value = 5, size = 13, color = '#facc15', gap = 1, showVal = false }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
      <span style={{ display: 'inline-flex', gap }}>
        {[1, 2, 3, 4, 5].map(i => (
          <Icon key={i} d={G.star} size={size} stroke={0}
            style={{ fill: i <= Math.round(value) ? color : 'rgba(255,255,255,0.18)' }} />
        ))}
      </span>
      {showVal && <span style={{ fontSize: size, fontWeight: 700, color, fontFamily: 'JetBrains Mono, monospace' }}>{value.toFixed(1)}</span>}
    </span>
  )
}

// ── Média plein cadre (vraie photo si fournie, sinon placeholder dégradé) ──
export function MediaBG({ hue = 145, type = 'photo', label = '', dim = 0, showStamp = true, photo = null }) {
  const hasPhoto = !!photo
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0,
        background: `linear-gradient(165deg, oklch(0.56 0.15 ${hue}) 0%, oklch(0.34 0.17 ${(hue + 28) % 360}) 52%, #06120c 100%)` }} />
      {hasPhoto && (
        <div style={{ position: 'absolute', inset: 0,
          backgroundImage: `url(${photo})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
      )}
      <div style={{ position: 'absolute', inset: 0,
        background: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.045) 0 6px, transparent 6px 24px)' }} />
      <div style={{ position: 'absolute', top: -90, right: -60, width: 280, height: 280, borderRadius: '50%',
        background: `radial-gradient(circle, oklch(0.7 0.16 ${hue})66 0%, transparent 70%)`, filter: 'blur(8px)' }} />
      {showStamp && !hasPhoto && (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center', gap: 12, textAlign: 'center', padding: 24 }}>
          {type === 'video' && (
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(255,255,255,0.14)',
              backdropFilter: 'blur(6px)', border: '1.5px solid rgba(255,255,255,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon d={G.play} size={26} stroke={0} style={{ fill: '#fff', marginLeft: 3 }} />
            </div>
          )}
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: 1,
            color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' }}>
            {type === 'video' ? '◢ vidéo' : '▢ photo'}{label ? ' · ' + label : ''}
          </span>
        </div>
      )}
      <div style={{ position: 'absolute', inset: 0,
        background: `linear-gradient(180deg, rgba(4,8,6,${0.42 + dim}) 0%, transparent 26%, transparent 48%, rgba(4,8,6,0.85) 100%)` }} />
    </div>
  )
}

// ── Pastille de prix ──────────────────────────────────────────
export function PricePill({ price, accent = '#a3e635', big = false }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 4,
      fontFamily: 'JetBrains Mono, monospace', fontWeight: 700,
      fontSize: big ? 22 : 13, color: '#06231a', background: accent,
      padding: big ? '6px 12px' : '4px 9px', borderRadius: 999,
      boxShadow: `0 4px 14px ${accent}55`, whiteSpace: 'nowrap' }}>
      {fmt(price)}<span style={{ fontSize: big ? 11 : 9, fontWeight: 800, opacity: 0.7 }}>XOF</span>
    </span>
  )
}

export const kCount = n => n > 999 ? (n / 1000).toFixed(n > 9999 ? 0 : 1).replace('.0', '') + 'k' : '' + n

// ── DATASET ───────────────────────────────────────────────────
export const PEOPLE = {
  adjoua:  { name: 'Adjoua K.', handle: '@adjoua', bio: 'Mode & artisanat · Abidjan', followers: 1240, following: 312 },
  moussa:  { name: 'Moussa T.', handle: '@moussadev', bio: 'Gadgets & tech reviews 🔌', followers: 8900, following: 145 },
  awa:     { name: 'Awa D.', handle: '@awacooks', bio: 'Bonnes adresses food 🍲', followers: 3400, following: 520 },
  koffi:   { name: 'Koffi B.', handle: '@koffisneaks', bio: 'Sneakers addict', followers: 2100, following: 410 },
  fatou:   { name: 'Fatou N.', handle: '@fatouglow', bio: 'Skincare & beauté', followers: 5600, following: 230 },
  yao:     { name: 'Yao M.', handle: '@yaoreads', bio: 'Livres & papeterie', followers: 740, following: 180 },
  nick:    { name: 'Nick', handle: '@nick', bio: 'Mon profil Eyespay', followers: 86, following: 134 },
}

export const BOUTIQUES = {
  akwaba:  { name: 'Marché Akwaba', cat: 'Mode & wax', hue: 28, rating: 4.8, reviews: 214, followers: 3200, loc: 'Treichville, Abidjan', verified: true, blurb: 'Artisanat & accessoires faits main. Paiement Eyespay accepté.' },
  techc:   { name: 'TechCorner Plateau', cat: 'High-tech', hue: 215, rating: 4.6, reviews: 982, followers: 12400, loc: 'Plateau, Abidjan', verified: true, blurb: 'Smartphones, audio & accessoires garantis.' },
  coumba:  { name: 'Coumba Café', cat: 'Restauration', hue: 45, rating: 4.9, reviews: 1503, followers: 8700, loc: 'Cocody, Abidjan', verified: true, blurb: 'Cuisine locale, brunchs & jus frais.' },
  sneaker: { name: 'Sneaker Lab', cat: 'Mode', hue: 320, rating: 4.5, reviews: 430, followers: 6100, loc: 'Marcory, Abidjan', verified: true, blurb: 'Baskets rétro & éditions limitées.' },
  glow:    { name: 'Glow Beauté', cat: 'Beauté', hue: 350, rating: 4.7, reviews: 760, followers: 9300, loc: 'Cocody, Abidjan', verified: true, blurb: 'Soins visage & cosmétiques.' },
  saphir:  { name: 'Librairie Saphir', cat: 'Culture', hue: 165, rating: 4.8, reviews: 188, followers: 1500, loc: 'Plateau, Abidjan', verified: false, blurb: 'Romans, BD & papeterie.' },
}

// posts == achats vérifiés
export const POSTS = [
  { id: 'p1', user: 'adjoua', shop: 'akwaba', product: 'Sac à main en wax', price: 12500, hue: 28, type: 'photo', rating: 5,
    caption: 'Trop fière de ce sac fait main 😍 La finition est dingue, le vendeur super sympa.', likes: 342, comments: 28, time: '2 h' },
  { id: 'p2', user: 'moussa', shop: 'techc', product: 'Écouteurs sans fil', price: 18900, hue: 215, type: 'video', rating: 4,
    caption: 'Test son en live — pour ce prix c\'est imbattable 🔥 autonomie au top.', likes: 1208, comments: 96, time: '5 h' },
  { id: 'p3', user: 'awa', shop: 'coumba', product: 'Brunch 2 personnes', price: 9000, hue: 45, type: 'photo', rating: 5,
    caption: 'Le meilleur attiéké-poisson du quartier, sans hésiter. On y retourne.', likes: 521, comments: 41, time: '1 j' },
  { id: 'p4', user: 'koffi', shop: 'sneaker', product: 'Baskets rétro', price: 32000, hue: 320, type: 'photo', rating: 4,
    caption: 'Édition rétro nickel, taille parfaite. Livraison rapide.', likes: 870, comments: 64, time: '1 j' },
  { id: 'p5', user: 'fatou', shop: 'glow', product: 'Routine soin visage', price: 15400, hue: 350, type: 'video', rating: 5,
    caption: 'Ma peau a changé en 3 semaines ✨ je recommande les yeux fermés.', likes: 2100, comments: 188, time: '2 j' },
  { id: 'p6', user: 'yao', shop: 'saphir', product: 'Roman + carnet', price: 7800, hue: 165, type: 'photo', rating: 5,
    caption: 'Petit combo lecture du week-end, accueil adorable.', likes: 233, comments: 12, time: '3 j' },
]

export const postById = id => POSTS.find(p => p.id === id)
export const peopleEntries = () => Object.entries(PEOPLE)

// ── Catalogue par boutique ────────────────────────────────────
// [nom, prix, type, note×10, avis, vendus, blurb]
export const SHOP_PRODUCTS = {
  akwaba: [
    ['Sac à main en wax', 12500, 'photo', 50, 214, 480, 'Sac fait main en tissu wax authentique, doublure coton, fermeture aimantée.'],
    ['Robe en pagne', 24000, 'photo', 49, 132, 210, 'Coupe ajustée, pagne premium, finitions cousues main.'],
    ['Pochette perlée', 6500, 'photo', 48, 76, 340, 'Petite pochette de soirée brodée de perles.'],
    ['Foulard wax', 4500, 'video', 47, 54, 620, 'Foulard léger, motifs colorés, 100% coton.'],
    ['Sandales en cuir', 15000, 'photo', 49, 88, 150, 'Cuir véritable tanné localement, semelle confort.'],
    ['Ensemble enfant', 9000, 'photo', 50, 41, 95, 'Tenue assortie pour enfant, tissu doux.'],
  ],
  techc: [
    ['Écouteurs sans fil', 18900, 'video', 46, 982, 2400, 'Réduction de bruit active, 30 h d\'autonomie, étui de charge.'],
    ['Chargeur rapide 65W', 12000, 'photo', 48, 410, 1800, 'Charge 3 appareils, GaN, ultra-compact.'],
    ['Coque antichoc', 4500, 'photo', 47, 256, 3200, 'Protection militaire, bords renforcés.'],
    ['Powerbank 20 000 mAh', 15900, 'photo', 49, 188, 760, 'Charge rapide, écran LED, 2 ports USB-C.'],
    ['Câble USB-C tressé', 3500, 'photo', 48, 134, 4100, 'Nylon tressé 2 m, charge 100 W.'],
    ['Support voiture magnétique', 6000, 'video', 46, 97, 540, 'Aimant puissant, rotation 360°.'],
  ],
  coumba: [
    ['Brunch 2 personnes', 9000, 'photo', 50, 1503, 3400, 'Œufs, attiéké, jus frais, viennoiseries — pour deux.'],
    ['Attiéké-poisson', 3500, 'photo', 49, 890, 5600, 'Le classique : poisson braisé, attiéké, sauce piment.'],
    ['Jus de bissap 1L', 2000, 'photo', 48, 320, 2200, 'Bissap maison, peu sucré, bien frais.'],
    ['Plat du jour', 4500, 'video', 49, 460, 1900, 'Le chef change chaque jour — toujours généreux.'],
    ['Café gourmand', 3000, 'photo', 48, 210, 880, 'Expresso + trois mignardises maison.'],
    ['Menu déjeuner', 5500, 'photo', 49, 380, 1500, 'Entrée, plat, boisson — formule rapide.'],
  ],
  sneaker: [
    ['Baskets rétro', 32000, 'photo', 48, 430, 720, 'Silhouette rétro, cuir et daim, semelle gomme.'],
    ['Sneakers running', 28000, 'video', 47, 312, 540, 'Amorti réactif, mesh respirant, légères.'],
    ['Claquettes premium', 12000, 'photo', 46, 156, 980, 'Mousse à mémoire, ultra-confort.'],
    ['Chaussettes premium ×3', 4000, 'photo', 47, 88, 2100, 'Coton peigné, maintien renforcé.'],
    ['Kit nettoyage sneakers', 6500, 'photo', 49, 64, 430, 'Brosse, mousse, chiffon microfibre.'],
    ['Édition limitée', 45000, 'photo', 50, 38, 60, 'Série numérotée, box collector incluse.'],
  ],
  glow: [
    ['Routine soin visage', 15400, 'video', 50, 760, 1400, 'Nettoyant, sérum et crème — la routine complète.'],
    ['Crème hydratante', 8900, 'photo', 48, 420, 2300, 'Hydratation 24 h, fini non gras.'],
    ['Sérum vitamine C', 12000, 'photo', 49, 510, 1600, 'Éclat et uniformité du teint, 30 ml.'],
    ['Masque purifiant', 6500, 'photo', 47, 230, 1100, 'Argile + charbon, pores resserrés.'],
    ['Kit complet', 29000, 'photo', 50, 140, 320, 'La gamme entière dans un coffret.'],
    ['Baume lèvres', 3000, 'photo', 48, 180, 3400, 'Réparateur, beurre de karité.'],
  ],
  saphir: [
    ['Roman + carnet', 7800, 'photo', 50, 188, 240, 'Le combo lecture-écriture du week-end.'],
    ['BD collector', 9500, 'photo', 49, 96, 180, 'Édition reliée, papier épais.'],
    ['Carnet cuir', 5000, 'photo', 48, 120, 560, 'Couverture cuir, papier ivoire 90 g.'],
    ['Stylo plume', 12000, 'video', 49, 74, 210, 'Plume acier, écriture douce.'],
    ['Pack lecture', 15000, 'photo', 48, 52, 130, 'Trois titres sélectionnés + marque-page.'],
    ['Affiche d\'art', 4500, 'photo', 47, 64, 420, 'Tirage numéroté, papier mat.'],
  ],
}

export function shopProducts(key) {
  const list = SHOP_PRODUCTS[key]
  // Données réelles (store) : déjà des objets produits mappés → renvoyer tel quel.
  if (Array.isArray(list) && list.length && typeof list[0] === 'object') {
    return list
  }
  // Données de démo : tuples [nom,prix,type,note×10,avis,vendus,desc].
  const shop = BOUTIQUES[key] || Object.values(BOUTIQUES)[0] || { hue: 145 }
  const tuples = list || SHOP_PRODUCTS.akwaba || []
  return tuples.map((p, i) => ({
    id: key + '-' + i, shop: key, product: p[0], price: p[1], type: p[2],
    hue: (shop.hue + i * 16) % 360, rating: p[3] / 10, reviews: p[4], sold: p[5],
    desc: p[6], user: ['adjoua', 'moussa', 'awa', 'koffi', 'fatou', 'yao'][i % 6],
  }))
}
export const productById = pid => {
  if (!pid) return undefined
  // Données réelles : id produit = uuid (pas de préfixe "shop-i").
  for (const key of Object.keys(SHOP_PRODUCTS)) {
    const found = shopProducts(key).find(p => p.id === pid)
    if (found) return found
  }
  // Démo : id = "shopKey-index"
  const key = pid.split('-')[0]
  return shopProducts(key).find(p => p.id === pid)
}

// sélecteur de variante par catégorie
export const VARIANTS = {
  akwaba:  { label: 'Taille', opts: ['S', 'M', 'L', 'XL'] },
  techc:   { label: 'Couleur', opts: ['Noir', 'Blanc', 'Bleu'] },
  coumba:  { label: 'Format', opts: ['1 pers.', '2 pers.', 'Famille'] },
  sneaker: { label: 'Pointure', opts: ['39', '40', '41', '42', '43'] },
  glow:    { label: 'Contenance', opts: ['30 ml', '50 ml', '100 ml'] },
  saphir:  { label: 'Édition', opts: ['Standard', 'Collector'] },
}

// commentaires d'exemple
export const COMMENTS = [
  { user: 'moussa', text: 'Il est où exactement ? Je veux le même 🔥', time: '1 h', likes: 12 },
  { user: 'awa', text: 'La qualité a l\'air folle 😍', time: '1 h', likes: 8 },
  { user: 'koffi', text: 'Tu as payé combien la livraison ?', time: '46 min', likes: 2 },
  { user: 'fatou', text: 'Validé, j\'y suis allée aussi, top !', time: '20 min', likes: 5 },
]

// ── Routeur en pile (interne à la section Avis) ───────────────
const NavCtx = React.createContext(null)
export const useNav = () => React.useContext(NavCtx)

export function NavProvider({ children, initial = 'discover', onExit }) {
  const [stack, setStack] = React.useState([{ screen: initial, params: {} }])
  const [dir, setDir] = React.useState('fwd')
  const [sheet, setSheet] = React.useState(null)
  const [drawer, setDrawer] = React.useState(false)
  const [toast, setToast] = React.useState(null)

  const push = (screen, params = {}) => { setDir('fwd'); setStack(s => [...s, { screen, params }]); setDrawer(false) }
  const back = () => {
    setDir('back')
    setStack(s => {
      if (s.length > 1) return s.slice(0, -1)
      // pile vide → on quitte la section Avis (retour app principale)
      if (onExit) onExit()
      return s
    })
  }
  const go = (screen, params = {}) => { setDir('fwd'); setStack([{ screen, params }]); setDrawer(false); setSheet(null) }
  const openSheet = (type, params = {}) => setSheet({ type, params })
  const closeSheet = () => setSheet(null)
  const flash = (msg) => { setToast(msg); clearTimeout(window.__avisT); window.__avisT = setTimeout(() => setToast(null), 1900) }
  const exit = () => { if (onExit) onExit() }

  const top = stack[stack.length - 1]
  const val = { stack, top, dir, push, back, go, depth: stack.length,
    sheet, openSheet, closeSheet, drawer, setDrawer, toast, flash, exit }
  return <NavCtx.Provider value={val}>{children}</NavCtx.Provider>
}

// ── Chrome partagé ────────────────────────────────────────────
// Bouton verre rond (barres du haut)
export function GlassBtn({ d, onClick, size = 38, accent, fill, badge }) {
  return (
    <div onClick={onClick} style={{
      width: size, height: size, borderRadius: '50%', position: 'relative', cursor: 'pointer', flexShrink: 0,
      background: fill ? accent : 'rgba(0,0,0,0.34)', backdropFilter: 'blur(10px)',
      border: fill ? 'none' : '1px solid rgba(255,255,255,0.16)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: fill ? '#06231a' : '#fff',
      boxShadow: fill ? `0 6px 16px ${accent}55` : 'none',
    }}>
      <Icon d={d} size={size * 0.5} stroke={2.1} />
      {badge && <span style={{ position: 'absolute', top: 7, right: 8, width: 7, height: 7, borderRadius: '50%', background: EYESPAY.yellow, boxShadow: '0 0 6px rgba(250,204,21,0.8)' }} />}
    </div>
  )
}

// Barre d'application standard pour les sous-pages (retour + titre + action)
export function TopBar({ title, onBack, action, light = false, transparent = false }) {
  const nav = useNav()
  return (
    <div style={{
      position: transparent ? 'absolute' : 'sticky', top: 0, left: 0, right: 0, zIndex: 30,
      padding: '54px 16px 12px',
      background: transparent ? 'transparent' : 'rgba(4,8,6,0.72)',
      backdropFilter: transparent ? 'none' : 'blur(20px) saturate(150%)',
      display: 'flex', alignItems: 'center', gap: 12,
    }}>
      <GlassBtn d={G.back} onClick={onBack || nav.back} />
      <div style={{ flex: 1, fontSize: 17, fontWeight: 800, letterSpacing: -0.3, color: '#fff',
        textShadow: transparent ? '0 1px 6px rgba(0,0,0,0.5)' : 'none',
        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</div>
      {action}
    </div>
  )
}

export { EYESPAY, Icon, I, Avatar, fmt }
