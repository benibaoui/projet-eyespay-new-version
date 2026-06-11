import React from 'react'
import { io } from 'socket.io-client'

const STUN = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
]

function getUserInfo() {
  try {
    const session = JSON.parse(localStorage.getItem('eyespay_session') || '{}')
    const profile = JSON.parse(localStorage.getItem('eyespay_user') || '{}')
    return { userId: session.userId || null, fullName: profile.fullName || 'Utilisateur' }
  } catch { return { userId: null, fullName: 'Utilisateur' } }
}

const CallContext = React.createContext(null)
export const useCallContext = () => React.useContext(CallContext)

export function CallProvider({ children }) {
  // idle | calling | ringing | connecting | connected | ended
  const [callState, setCallState] = React.useState('idle')
  const [callType, setCallType]   = React.useState('voice') // voice | video
  const [remoteUserId, setRemoteUserId] = React.useState(null)
  const [callerName, setCallerName]     = React.useState('')
  const [duration, setDuration]         = React.useState(0)
  const [isMuted, setIsMuted]           = React.useState(false)
  const [isCamOff, setIsCamOff]         = React.useState(false)
  const [localStream, setLocalStream]   = React.useState(null)
  const [remoteStream, setRemoteStream] = React.useState(null)

  const pcRef            = React.useRef(null)
  const incomingOffer    = React.useRef(null)
  const remoteIdRef      = React.useRef(null)
  const timerRef         = React.useRef(null)
  const sockRef          = React.useRef(null)
  const localStreamRef   = React.useRef(null)
  const callTypeRef      = React.useRef('voice')

  React.useEffect(() => { remoteIdRef.current = remoteUserId }, [remoteUserId])
  React.useEffect(() => { callTypeRef.current = callType }, [callType])

  // ── Cleanup all call resources ────────────────────────────────
  const cleanup = React.useCallback(() => {
    clearInterval(timerRef.current)
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach(t => t.stop())
      localStreamRef.current = null
    }
    if (pcRef.current) { pcRef.current.close(); pcRef.current = null }
    incomingOffer.current = null
    setLocalStream(null)
    setRemoteStream(null)
    setDuration(0)
    setIsMuted(false)
    setIsCamOff(false)
  }, [])

  // ── Build RTCPeerConnection ───────────────────────────────────
  const createPC = React.useCallback((toUserId) => {
    if (pcRef.current) { pcRef.current.close() }
    const pc = new RTCPeerConnection({ iceServers: STUN })

    pc.onicecandidate = ({ candidate }) => {
      if (candidate && sockRef.current) {
        sockRef.current.emit('ice-candidate', { toUserId, candidate })
      }
    }

    pc.ontrack = ({ streams }) => {
      if (streams[0]) setRemoteStream(streams[0])
    }

    pc.onconnectionstatechange = () => {
      if (pc.connectionState === 'connected') {
        setCallState('connected')
        setDuration(0)
        timerRef.current = setInterval(() => setDuration(d => d + 1), 1000)
      }
      if (pc.connectionState === 'failed' || pc.connectionState === 'closed') {
        // Partner disconnected abruptly — cleanup silently
        cleanup()
        setCallState('idle')
      }
    }

    pcRef.current = pc
    return pc
  }, [cleanup])

  // ── Socket.io connection + signaling listeners ────────────────
  React.useEffect(() => {
    const sock = io('/call', { path: '/socket.io', transports: ['websocket', 'polling'] })
    sockRef.current = sock

    const register = () => {
      const { userId } = getUserInfo()
      if (userId) sock.emit('register', { userId })
    }

    sock.on('connect', register)
    register()

    sock.on('call-incoming', ({ fromUserId, offer, callType: ct, callerName: cn }) => {
      // Ignore if already in a call
      if (callState !== 'idle') {
        sock.emit('call-decline', { toUserId: fromUserId })
        return
      }
      incomingOffer.current = offer
      setRemoteUserId(fromUserId)
      setCallerName(cn)
      setCallType(ct)
      setCallState('ringing')
    })

    sock.on('call-answered', async ({ answer }) => {
      if (pcRef.current) {
        try {
          await pcRef.current.setRemoteDescription(new RTCSessionDescription(answer))
        } catch {}
      }
    })

    sock.on('ice-candidate', async ({ candidate }) => {
      if (pcRef.current && candidate) {
        try { await pcRef.current.addIceCandidate(new RTCIceCandidate(candidate)) } catch {}
      }
    })

    sock.on('call-declined', () => {
      cleanup()
      setCallState('ended')
      setTimeout(() => setCallState('idle'), 2500)
    })

    sock.on('call-ended', () => {
      cleanup()
      setCallState('ended')
      setTimeout(() => setCallState('idle'), 2500)
    })

    return () => {
      sock.off('connect')
      sock.off('call-incoming')
      sock.off('call-answered')
      sock.off('ice-candidate')
      sock.off('call-declined')
      sock.off('call-ended')
      sock.disconnect()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // ── Outgoing call ─────────────────────────────────────────────
  const startCall = React.useCallback(async (toUserId, type = 'voice', toName = '') => {
    if (!toUserId || callState !== 'idle') return
    setCallType(type)
    setRemoteUserId(toUserId)
    setCallerName(toName)
    setCallState('calling')

    let stream
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: type === 'video',
      })
    } catch {
      setCallState('idle')
      return
    }
    localStreamRef.current = stream
    setLocalStream(stream)

    const pc = createPC(toUserId)
    stream.getTracks().forEach(t => pc.addTrack(t, stream))

    const offer = await pc.createOffer()
    await pc.setLocalDescription(offer)

    const { userId, fullName } = getUserInfo()
    sockRef.current.emit('call-offer', {
      fromUserId: userId,
      toUserId,
      offer,
      callType: type,
      callerName: fullName,
    })
  }, [callState, createPC])

  // ── Accept incoming call ──────────────────────────────────────
  const acceptCall = React.useCallback(async () => {
    const offer = incomingOffer.current
    const toId  = remoteIdRef.current
    if (!offer || !toId) return
    setCallState('connecting')

    let stream
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: callTypeRef.current === 'video',
      })
    } catch {
      setCallState('idle')
      return
    }
    localStreamRef.current = stream
    setLocalStream(stream)

    const pc = createPC(toId)
    stream.getTracks().forEach(t => pc.addTrack(t, stream))

    await pc.setRemoteDescription(new RTCSessionDescription(offer))
    const answer = await pc.createAnswer()
    await pc.setLocalDescription(answer)

    sockRef.current.emit('call-answer', { toUserId: toId, answer })
    incomingOffer.current = null
  }, [createPC])

  // ── Decline ───────────────────────────────────────────────────
  const declineCall = React.useCallback(() => {
    if (sockRef.current && remoteIdRef.current) {
      sockRef.current.emit('call-decline', { toUserId: remoteIdRef.current })
    }
    cleanup()
  }, [cleanup])

  // ── End active call ───────────────────────────────────────────
  const endCall = React.useCallback(() => {
    if (sockRef.current && remoteIdRef.current) {
      sockRef.current.emit('call-end', { toUserId: remoteIdRef.current })
    }
    cleanup()
    setCallState('ended')
    setTimeout(() => setCallState('idle'), 2500)
  }, [cleanup])

  // ── Controls ──────────────────────────────────────────────────
  const toggleMute = React.useCallback(() => {
    if (localStreamRef.current) {
      const next = !isMuted
      localStreamRef.current.getAudioTracks().forEach(t => { t.enabled = !next })
      setIsMuted(next)
    }
  }, [isMuted])

  const toggleCam = React.useCallback(() => {
    if (localStreamRef.current) {
      const next = !isCamOff
      localStreamRef.current.getVideoTracks().forEach(t => { t.enabled = !next })
      setIsCamOff(next)
    }
  }, [isCamOff])

  const fmtDuration = (s) =>
    `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`

  return (
    <CallContext.Provider value={{
      callState, callType, remoteUserId, callerName,
      duration: fmtDuration(duration),
      isMuted, isCamOff,
      localStream, remoteStream,
      startCall, acceptCall, declineCall, endCall,
      toggleMute, toggleCam,
    }}>
      {children}
    </CallContext.Provider>
  )
}
