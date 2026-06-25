// Eyespay Service Worker — Push Notifications
const CACHE = 'eyespay-v1'

// ── Install / Activate ────────────────────────────────────────
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()))

// ── Push handler ──────────────────────────────────────────────
self.addEventListener('push', e => {
  let data = { title: 'Eyespay', body: 'Nouvelle notification', tag: 'default', url: '/' }
  try { data = { ...data, ...e.data.json() } } catch {}

  const options = {
    body: data.body,
    tag: data.tag,
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    vibrate: [120, 60, 120],
    data: { url: data.url },
    actions: data.actions || [],
    requireInteraction: false,
    silent: false,
  }

  e.waitUntil(self.registration.showNotification(data.title, options))
})

// ── Notification click ────────────────────────────────────────
self.addEventListener('notificationclick', e => {
  e.notification.close()
  const url = e.notification.data?.url || '/'

  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clients => {
      // Focaliser une fenêtre déjà ouverte
      for (const client of clients) {
        if (client.url.includes(self.location.origin) && 'focus' in client) {
          client.navigate(url)
          return client.focus()
        }
      }
      // Ouvrir une nouvelle fenêtre
      if (self.clients.openWindow) return self.clients.openWindow(url)
    })
  )
})

// ── Background sync (optionnel — planifie un re-check) ────────
self.addEventListener('sync', e => {
  if (e.tag === 'eyespay-sync') {
    // Le SW signale à l'app qu'il faut rafraîchir les données
    e.waitUntil(
      self.clients.matchAll({ type: 'window' }).then(clients => {
        clients.forEach(c => c.postMessage({ type: 'SYNC_REQUESTED' }))
      })
    )
  }
})
