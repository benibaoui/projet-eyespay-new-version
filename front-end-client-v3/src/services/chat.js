import React from 'react'
import { io } from 'socket.io-client'
import { getSession } from './api.js'

// ── Messagerie temps réel (WebSocket /chat) ──────────────────────
// Socket partagé : reçoit les nouveaux messages et les indicateurs de frappe,
// et permet d'émettre l'état "en train d'écrire".

let socket = null
const msgListeners = new Set()    // (message) => void
const typingListeners = new Set() // ({ fromUserId, typing }) => void
const readListeners = new Set()   // ({ byUserId }) => void
const liveListeners = new Set()   // ({ fromUserId, sessionId, lat, lng }) => void
const liveStopListeners = new Set() // ({ fromUserId, sessionId }) => void

function ensureSocket() {
  if (socket) return socket
  socket = io('/chat', { path: '/socket.io', transports: ['websocket', 'polling'] })

  const register = () => {
    const { userId } = getSession()
    if (userId) socket.emit('register', { userId })
  }
  socket.on('connect', register)
  register()

  socket.on('new-message', (payload) => {
    const message = payload && payload.message
    if (message) msgListeners.forEach((fn) => fn(message))
  })
  socket.on('typing', (data) => {
    if (data) typingListeners.forEach((fn) => fn(data))
  })
  socket.on('messages-read', (data) => {
    if (data) readListeners.forEach((fn) => fn(data))
  })
  socket.on('live-location', (data) => {
    if (data) liveListeners.forEach((fn) => fn(data))
  })
  socket.on('live-location-stop', (data) => {
    if (data) liveStopListeners.forEach((fn) => fn(data))
  })

  return socket
}

// Émet une mise à jour de position en direct vers un destinataire.
export function emitLiveLocation(toUserId, sessionId, lat, lng) {
  ensureSocket()
  const { userId } = getSession()
  if (socket && userId && toUserId) {
    socket.emit('live-location', { fromUserId: userId, toUserId, sessionId, lat, lng })
  }
}

// Signale l'arrêt d'un partage en direct.
export function emitLiveLocationStop(toUserId, sessionId) {
  ensureSocket()
  const { userId } = getSession()
  if (socket && userId && toUserId) {
    socket.emit('live-location-stop', { fromUserId: userId, toUserId, sessionId })
  }
}

// Hook : s'abonne aux mises à jour de position en direct + arrêts.
export function useLiveLocation({ onUpdate, onStop } = {}) {
  const upRef = React.useRef(onUpdate)
  const stopRef = React.useRef(onStop)
  upRef.current = onUpdate
  stopRef.current = onStop

  React.useEffect(() => {
    ensureSocket()
    const up = (d) => { if (upRef.current) upRef.current(d) }
    const st = (d) => { if (stopRef.current) stopRef.current(d) }
    liveListeners.add(up)
    liveStopListeners.add(st)
    return () => { liveListeners.delete(up); liveStopListeners.delete(st) }
  }, [])
}

// Émet l'indicateur de frappe vers un destinataire.
export function emitTyping(toUserId, typing) {
  ensureSocket()
  const { userId } = getSession()
  if (socket && userId && toUserId) {
    socket.emit('typing', { fromUserId: userId, toUserId, typing: !!typing })
  }
}

// Hook : s'abonne aux nouveaux messages (filtrés optionnellement par contact)
// et à l'indicateur de frappe du contact.
export function useChatSocket({ contactId, onNewMessage, onTyping, onRead } = {}) {
  const onMsgRef  = React.useRef(onNewMessage)
  const onTypRef  = React.useRef(onTyping)
  const onReadRef = React.useRef(onRead)
  onMsgRef.current  = onNewMessage
  onTypRef.current  = onTyping
  onReadRef.current = onRead

  React.useEffect(() => {
    ensureSocket()

    const msgHandler = (message) => {
      // Si un contactId est fourni, ne notifie que les messages de cette conv
      if (contactId) {
        const concerne =
          message.expediteurId === contactId || message.destinataireId === contactId
        if (!concerne) return
      }
      if (onMsgRef.current) onMsgRef.current(message)
    }
    const typHandler = (data) => {
      if (contactId && data.fromUserId !== contactId) return
      if (onTypRef.current) onTypRef.current(data)
    }
    const readHandler = (data) => {
      // data.byUserId = celui qui a lu. On ne réagit que pour la conv concernée.
      if (contactId && data.byUserId !== contactId) return
      if (onReadRef.current) onReadRef.current(data)
    }

    msgListeners.add(msgHandler)
    typingListeners.add(typHandler)
    readListeners.add(readHandler)
    return () => {
      msgListeners.delete(msgHandler)
      typingListeners.delete(typHandler)
      readListeners.delete(readHandler)
    }
  }, [contactId])
}
