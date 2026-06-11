import React from 'react'
import { emitLiveLocation, emitLiveLocationStop } from './chat.js'

// ── Partage de position en direct (live) ─────────────────────────
// Singleton : maintient au plus UNE session de partage active à la fois.
// Survit à la fermeture de l'écran (le watchPosition continue tant que la
// session n'est pas arrêtée ou expirée).

let session = null   // { sessionId, toUserId, expiresAt, watchId, lat, lng }
let timer = null
const listeners = new Set() // (state|null) => void

function snapshot() {
  if (!session) return null
  return {
    sessionId: session.sessionId,
    toUserId: session.toUserId,
    expiresAt: session.expiresAt,
    lat: session.lat,
    lng: session.lng,
  }
}
function notify() { const s = snapshot(); listeners.forEach((fn) => fn(s)) }

export function startLiveShare({ sessionId, toUserId, durationMs }) {
  stopLiveShare() // une seule session à la fois
  if (!('geolocation' in navigator)) return false

  session = { sessionId, toUserId, expiresAt: Date.now() + durationMs, watchId: null, lat: null, lng: null }

  session.watchId = navigator.geolocation.watchPosition(
    (p) => {
      if (!session) return
      session.lat = p.coords.latitude
      session.lng = p.coords.longitude
      emitLiveLocation(toUserId, sessionId, session.lat, session.lng)
      notify()
    },
    () => { /* erreur de position ignorée, on garde la session */ },
    { enableHighAccuracy: true, maximumAge: 5000, timeout: 20000 }
  )

  // Arrêt automatique à l'expiration
  timer = setTimeout(() => stopLiveShare(), durationMs)
  notify()
  return true
}

export function stopLiveShare() {
  if (!session) return
  const { toUserId, sessionId, watchId } = session
  if (watchId != null && navigator.geolocation) navigator.geolocation.clearWatch(watchId)
  if (timer) { clearTimeout(timer); timer = null }
  emitLiveLocationStop(toUserId, sessionId)
  session = null
  notify()
}

export function getActiveSessionId() { return session ? session.sessionId : null }

// Hook : état de la session live active (ou null)
export function useLiveShare() {
  const [state, setState] = React.useState(snapshot())
  React.useEffect(() => {
    const fn = (s) => setState(s)
    listeners.add(fn)
    setState(snapshot())
    return () => { listeners.delete(fn) }
  }, [])
  return state
}
