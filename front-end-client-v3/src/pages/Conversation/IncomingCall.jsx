import React from 'react'
import { EYESPAY, Icon, Avatar } from '../../shared/index.jsx'
import { useCallContext } from '../../services/CallContext.jsx'

export function IncomingCallScreen() {
  const { callState, callType, callerName, acceptCall, declineCall } = useCallContext()
  const accent = EYESPAY.greenBright

  if (callState !== 'ringing') return null

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 999,
      background: 'linear-gradient(180deg, #0a1a13 0%, #050a08 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      fontFamily: 'Inter, system-ui, sans-serif', overflow: 'hidden',
    }}>
      {/* Aurora */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(60% 50% at 50% 30%, ${accent}40 0%, transparent 70%)`,
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', top: -120, right: -120, width: 360, height: 360, borderRadius: '50%',
        background: `radial-gradient(circle, ${accent}30 0%, transparent 65%)`,
        filter: 'blur(40px)', pointerEvents: 'none',
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 2,
        marginTop: 'calc(env(safe-area-inset-top, 44px) + 70px)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0,
      }}>
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 600, marginBottom: 28, letterSpacing: 0.2 }}>
          {callType === 'video' ? 'Appel vidéo entrant · EyesPay' : 'Appel vocal entrant · EyesPay'}
        </div>

        {/* Avatar with pulse rings */}
        <div style={{ position: 'relative', width: 128, height: 128, marginBottom: 24 }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{
              position: 'absolute',
              inset: -(i + 1) * 18,
              borderRadius: '50%',
              border: `1.5px solid ${accent}${['44', '2a', '18'][i]}`,
              animation: `inc-ring 2.4s ${i * 0.8}s infinite ease-out`,
            }} />
          ))}
          <Avatar name={callerName} size={128} ring="#050a08" />
        </div>

        <div style={{ fontSize: 30, fontWeight: 800, color: '#fff', letterSpacing: -0.6, textAlign: 'center' }}>
          {callerName}
        </div>
        <div style={{
          marginTop: 8, fontSize: 14, color: accent, fontWeight: 600,
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <span style={{
            width: 7, height: 7, borderRadius: '50%', background: accent,
            animation: 'inc-blink 1.4s infinite',
          }} />
          {callType === 'video' ? 'Appel vidéo EyesPay' : 'Appel vocal EyesPay'}
        </div>
      </div>

      {/* Action buttons */}
      <div style={{
        position: 'absolute',
        bottom: 'calc(env(safe-area-inset-bottom, 20px) + 48px)',
        left: 0, right: 0, zIndex: 2,
        display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 72,
      }}>
        {/* Decline */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <div
            onClick={declineCall}
            style={{
              width: 72, height: 72, borderRadius: '50%',
              background: 'linear-gradient(135deg, #f43f5e, #be123c)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 14px 30px rgba(244,63,94,0.50), inset 0 1px 0 rgba(255,255,255,0.20)',
            }}
          >
            <div style={{ transform: 'rotate(135deg)', color: '#fff' }}>
              <Icon d="M22 17a2 2 0 0 1-2 2c-9 0-17-8-17-17a2 2 0 0 1 2-2h3l2 5-2 1a11 11 0 0 0 6 6l1-2 5 2v5z" size={28} />
            </div>
          </div>
          <span style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 600 }}>Refuser</span>
        </div>

        {/* Accept */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <div
            onClick={acceptCall}
            style={{
              width: 72, height: 72, borderRadius: '50%',
              background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: `0 14px 30px ${accent}66, inset 0 1px 0 rgba(255,255,255,0.30)`,
            }}
          >
            <Icon d="M22 17a2 2 0 0 1-2 2c-9 0-17-8-17-17a2 2 0 0 1 2-2h3l2 5-2 1a11 11 0 0 0 6 6l1-2 5 2v5z" size={28} style={{ color: '#06231a' }} />
          </div>
          <span style={{ fontSize: 14, color: '#fff', fontWeight: 700 }}>Accepter</span>
        </div>
      </div>

      <style>{`
        @keyframes inc-ring {
          0%   { transform: scale(1); opacity: 0.7; }
          100% { transform: scale(1.6); opacity: 0; }
        }
        @keyframes inc-blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.3; }
        }
      `}</style>
    </div>
  )
}
