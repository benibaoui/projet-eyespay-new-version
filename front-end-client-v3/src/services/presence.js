import React from 'react'
import { io } from 'socket.io-client'
import { getSession } from './api.js'

// ── Présence en ligne réelle (WebSocket /presence) ───────────────
// Un seul socket partagé pour toute l'app. Maintient l'ensemble des
// userIds en ligne et notifie les composants abonnés.

let socket = null
let onlineSet = new Set()
let lastSeenMap = new Map() // userId -> ISO date de dernière connexion
const listeners = new Set()

function notify() {
  // Nouvelles références à chaque changement pour déclencher le re-render React
  const onlineSnap = new Set(onlineSet)
  const lastSeenSnap = new Map(lastSeenMap)
  listeners.forEach((fn) => fn(onlineSnap, lastSeenSnap))
}

function ensureSocket() {
  if (socket) return socket
  socket = io('/presence', { path: '/socket.io', transports: ['websocket', 'polling'] })

  const register = () => {
    const { userId } = getSession()
    if (userId) socket.emit('register', { userId })
  }

  socket.on('connect', register)
  register()

  socket.on('online-list', (ids) => {
    onlineSet = new Set(Array.isArray(ids) ? ids : [])
    notify()
  })
  socket.on('user-online', ({ userId }) => {
    if (!userId) return
    onlineSet.add(userId)
    notify()
  })
  socket.on('user-offline', ({ userId, lastSeen }) => {
    if (!userId) return
    onlineSet.delete(userId)
    if (lastSeen) lastSeenMap.set(userId, lastSeen)
    notify()
  })

  return socket
}

// Formate une date ISO en libellé "Vu …" lisible.
export function formatLastSeen(iso) {
  if (!iso) return 'Hors ligne'
  const d = new Date(iso)
  if (isNaN(d.getTime())) return 'Hors ligne'
  const now = new Date()
  const heure = d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
  const sameDay = d.toDateString() === now.toDateString()
  if (sameDay) return `Vu à ${heure}`
  const hier = new Date(now); hier.setDate(now.getDate() - 1)
  if (d.toDateString() === hier.toDateString()) return `Vu hier à ${heure}`
  const diffJours = Math.floor((now - d) / 86400000)
  if (diffJours < 7) return `Vu ${d.toLocaleDateString('fr-FR', { weekday: 'long' })}`
  return `Vu le ${d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' })}`
}

// Hook : renvoie l'ensemble des userIds en ligne + les helpers isOnline() et
// lastSeenOf(). Les références changent uniquement à un vrai changement d'état.
export function usePresence() {
  const [online, setOnline]     = React.useState(() => new Set(onlineSet))
  const [lastSeen, setLastSeen] = React.useState(() => new Map(lastSeenMap))

  React.useEffect(() => {
    ensureSocket()
    const handler = (onlineSnap, lastSeenSnap) => {
      setOnline(onlineSnap)
      setLastSeen(lastSeenSnap)
    }
    listeners.add(handler)
    // Demande la liste à jour à l'abonnement
    if (socket) socket.emit('get-online')
    return () => { listeners.delete(handler) }
  }, [])

  const isOnline   = React.useCallback((id) => !!id && online.has(id), [online])
  // Statut texte : "En ligne" si connecté, sinon "Vu …" (depuis le live ou la base)
  const statutOf   = React.useCallback((id, fallbackIso) => {
    if (id && online.has(id)) return 'En ligne'
    const iso = (id && lastSeen.get(id)) || fallbackIso
    return formatLastSeen(iso)
  }, [online, lastSeen])

  return { online, isOnline, statutOf }
}
