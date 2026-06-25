// Eyespay — Push Notifications hook
// Usage: usePushNotifs() dans le composant racine.
// Enregistre le SW, demande la permission, expose sendLocalNotif().

const SW_URL = '/sw.js'

// ── Enregistrement du Service Worker ─────────────────────────
export async function registerSW() {
  if (!('serviceWorker' in navigator)) return null
  try {
    const reg = await navigator.serviceWorker.register(SW_URL, { scope: '/' })
    await navigator.serviceWorker.ready
    return reg
  } catch (err) {
    console.warn('[SW] Enregistrement échoué', err)
    return null
  }
}

// ── Demande de permission push ────────────────────────────────
export async function requestPushPermission() {
  if (!('Notification' in window)) return 'unsupported'
  if (Notification.permission === 'granted') return 'granted'
  if (Notification.permission === 'denied') return 'denied'
  const result = await Notification.requestPermission()
  return result
}

// ── Notification locale immédiate (sans serveur) ──────────────
// Utilisée en-app pour tester, ou pour simuler les events backend.
export function sendLocalNotif({ title = 'Eyespay', body, tag = 'local', url = '/', actions = [] } = {}) {
  if (!('serviceWorker' in navigator) || Notification.permission !== 'granted') {
    // Fallback : notification Web directe (iOS Safari 16.4+ PWA)
    try { new Notification(title, { body, icon: '/icon-192.png', tag }) } catch {}
    return
  }
  navigator.serviceWorker.ready.then(reg => {
    reg.showNotification(title, {
      body,
      tag,
      icon: '/icon-192.png',
      badge: '/icon-192.png',
      vibrate: [120, 60, 120],
      data: { url },
      actions,
      requireInteraction: false,
    })
  })
}

// ── Hook principal ────────────────────────────────────────────
import { useEffect, useRef } from 'react'

export function usePushNotifs({ onSyncRequest } = {}) {
  const swReg = useRef(null)

  useEffect(() => {
    let unsub = null

    ;(async () => {
      const reg = await registerSW()
      swReg.current = reg
      if (!reg) return

      // Écouter les messages du SW (ex: SYNC_REQUESTED)
      const handler = e => {
        if (e.data?.type === 'SYNC_REQUESTED') onSyncRequest?.()
      }
      navigator.serviceWorker.addEventListener('message', handler)
      unsub = () => navigator.serviceWorker.removeEventListener('message', handler)
    })()

    return () => unsub?.()
  }, [])

  return { sendLocalNotif, requestPushPermission }
}

// ── Helpers métier ────────────────────────────────────────────
// Appeler ces fonctions depuis n'importe quel composant après un event.

export function notifyTransactionReceived({ who, amount }) {
  sendLocalNotif({
    title: `+${amount} XOF reçu`,
    body: `${who} t'a envoyé de l'argent`,
    tag: 'tx-in',
    url: '/wallet',
    actions: [{ action: 'view', title: 'Voir' }],
  })
}

export function notifyTontineEcheance({ name, amount, daysLeft }) {
  sendLocalNotif({
    title: `Tontine — ${name}`,
    body: daysLeft === 0
      ? `Versement de ${amount} XOF aujourd'hui !`
      : `Versement de ${amount} XOF dans ${daysLeft} jour${daysLeft > 1 ? 's' : ''}`,
    tag: 'tontine',
    url: '/tontine',
  })
}

export function notifyMessageRecu({ from, preview }) {
  sendLocalNotif({
    title: from,
    body: preview,
    tag: 'msg',
    url: '/messages',
    actions: [{ action: 'reply', title: 'Répondre' }],
  })
}
