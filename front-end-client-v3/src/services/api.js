const BASE = ''

// ── Session (JWT + IDs) ────────────────────────────────────────
export function getSession() {
  try { return JSON.parse(localStorage.getItem('eyespay_session') || '{}') }
  catch { return {} }
}

export function setSession(apiResponse) {
  const { token, user } = apiResponse
  const session = {
    token,
    userId:   user.id,
    walletId: user.portefeuille?.id ?? null,
  }
  localStorage.setItem('eyespay_session', JSON.stringify(session))

  // Sync profil visible
  const names = (user.nom || '').trim().split(/\s+/)
  localStorage.setItem('eyespay_user', JSON.stringify({
    firstName:  names[0] || '',
    lastName:   names.slice(1).join(' ') || '',
    fullName:   user.nom || '',
    email:      user.email || '',
    phone:      user.telephone || '',
    picture:    user.photoProfil || null,
    provider:   'eyespay',
    avatarHue:  140,
    userId:     user.id,
    walletId:   user.portefeuille?.id ?? null,
  }))
}

export function savePin(pin) {
  localStorage.setItem('eyespay_pin', pin)
}

export function getPin() {
  return localStorage.getItem('eyespay_pin') ?? null
}

export function clearSession() {
  localStorage.removeItem('eyespay_session')
  localStorage.removeItem('eyespay_user')
  localStorage.removeItem('eyespay_pin')
}

export function hasValidSession() {
  const s = getSession()
  if (!s.token) return false
  try {
    const parts = s.token.split('.')
    if (parts.length !== 3) return false
    // JWT uses base64url (- and _ instead of + and /), atob needs standard base64
    const b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/')
    const padded = b64 + '='.repeat((4 - b64.length % 4) % 4)
    const payload = JSON.parse(atob(padded))
    return payload.exp * 1000 > Date.now()
  } catch { return false }
}

// ── HTTP wrapper ───────────────────────────────────────────────
async function req(path, options = {}) {
  const { token } = getSession()
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const res = await fetch(`${BASE}${path}`, { ...options, headers })
  let body
  try { body = await res.json() } catch { body = {} }

  if (!res.ok) {
    const msg = body?.message
    throw new Error(Array.isArray(msg) ? msg.join(' · ') : (msg || `Erreur ${res.status}`))
  }
  return body
}

// ── Auth ───────────────────────────────────────────────────────
export const api = {
  // Inscription classique
  register: (data) =>
    req('/auth/register', { method: 'POST', body: JSON.stringify(data) }),

  // Vérifier si un email a un compte
  checkEmail: (email) =>
    req('/auth/check-email', { method: 'POST', body: JSON.stringify({ email }) }),

  // Connexion email + mot de passe
  login: (email, motDePasse) =>
    req('/auth/login', { method: 'POST', body: JSON.stringify({ email, motDePasse }) }),

  // Auth sociale Google / Apple
  socialAuth: (data) =>
    req('/auth/social', { method: 'POST', body: JSON.stringify(data) }),

  // ── Portefeuille ─────────────────────────────────────────────
  getWallet: (userId) =>
    req(`/portefeuilles/utilisateur/${userId}`),

  getWalletSummary: (walletId) =>
    req(`/portefeuilles/${walletId}/summary`),

  getWalletHistory: (walletId) =>
    req(`/portefeuilles/${walletId}/historique`),

  // Transactions (envoyées + reçues) façonnées pour l'UI
  getWalletTransactions: (walletId) =>
    req(`/portefeuilles/${walletId}/transactions`),

  // Détail d'une transaction
  getTransactionDetail: (txId) =>
    req(`/portefeuilles/transactions/${txId}/detail`),

  // Annuler une transaction (fenêtre 1h, transactions INITIE)
  annulerTransaction: (txId) =>
    req(`/portefeuilles/transactions/${txId}/annuler`, { method: 'POST' }),

  // Envoi P2P (initier + confirmer en 1 appel)
  sendMoney: (data) =>
    req('/portefeuilles/envoyer', { method: 'POST', body: JSON.stringify(data) }),

  // ── NabooPay (dépôt & retrait réels) ─────────────────────────
  initierDepot: (walletId, montant, methode) =>
    req('/naboopay/depot', {
      method: 'POST',
      body: JSON.stringify({ walletId, montant, methode }),
    }),

  initierRetrait: (walletId, montant, methode, telephone, nomComplet) =>
    req('/naboopay/retrait', {
      method: 'POST',
      body: JSON.stringify({ walletId, montant, methode, telephone, nomComplet }),
    }),

  verifierDepot: (orderId) =>
    req(`/naboopay/depot/${orderId}`),

  // ── Messages ─────────────────────────────────────────────────
  getConversations: (userId) =>
    req(`/message/conversations/${userId}`),

  getConversation: (userId, contactId) =>
    req(`/message/${userId}/${contactId}`),

  // Total des paiements échangés avec un contact ce mois (réel)
  getEchangeMois: (userId, contactId) =>
    req(`/message/echange/${userId}/${contactId}`),

  sendMessage: (data) =>
    req('/message', { method: 'POST', body: JSON.stringify(data) }),

  markRead: (userId, expediteurId) =>
    req(`/message/lu/${userId}/${expediteurId}`, { method: 'PATCH' }),

  // ── Utilisateurs ─────────────────────────────────────────────
  getUser: (userId) =>
    req(`/users/${userId}`),

  findByPhone: (telephone) =>
    req(`/users/by-phone/${encodeURIComponent(telephone)}`),

  searchUsers: (q) =>
    req(`/users${q ? `?search=${encodeURIComponent(q)}` : ''}`),

  updateUser: (userId, data) =>
    req(`/users/${userId}`, { method: 'PATCH', body: JSON.stringify(data) }),

  // ── PIN ──────────────────────────────────────────────────────
  setPin: (pin) =>
    req('/auth/set-pin', { method: 'POST', body: JSON.stringify({ pin }) }),

  verifyPin: (pin) =>
    req('/auth/verify-pin', { method: 'POST', body: JSON.stringify({ pin }) }),

  // ── Réunions (Tontines) ───────────────────────────────────────
  getTontines: () =>
    req('/reunion'),

  createTontine: (data) =>
    req('/reunion', { method: 'POST', body: JSON.stringify(data) }),

  // ── Avis & Achats (boutiques, produits, avis) ─────────────────
  getBoutiques: () =>
    req('/boutiques'),

  getBoutique: (id) =>
    req(`/boutiques/${id}`),

  getBoutiqueProduits: (id) =>
    req(`/boutiques/${id}/produits`),

  getBoutiqueAvis: (id, me) =>
    req(`/boutiques/${id}/avis${me ? `?me=${me}` : ''}`),

  // Social sur un avis (like / commentaires)
  toggleLikeAvis: (avisId, utilisateurId) =>
    req(`/avis-client/${avisId}/like`, { method: 'POST', body: JSON.stringify({ utilisateurId }) }),

  getAvisCommentaires: (avisId) =>
    req(`/avis-client/${avisId}/commentaires`),

  addAvisCommentaire: (avisId, utilisateurId, contenu) =>
    req(`/avis-client/${avisId}/commentaires`, { method: 'POST', body: JSON.stringify({ utilisateurId, contenu }) }),

  // Paiements de l'utilisateur éligibles à un avis (transactions confirmées vers boutiques)
  getPaiementsEligibles: (userId) =>
    req(`/avis-client/eligibles/${userId}`),

  // Publier un avis (lié à une transaction confirmée)
  publierAvis: (data) =>
    req('/avis-client', { method: 'POST', body: JSON.stringify(data) }),

  // Créer une commande (escrow) lors d'un achat boutique
  createCommande: (data) =>
    req('/portefeuilles/commandes', { method: 'POST', body: JSON.stringify(data) }),
}
