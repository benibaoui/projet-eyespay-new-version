import React from 'react'
import { EYESPAY, Icon, I, Avatar } from '../../shared/index.jsx'
import { useCallContext } from '../../services/CallContext.jsx'

// ── Call-specific icons ───────────────────────────────────────
const KI = {
  mute:    <Icon d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3zM19 11a7 7 0 0 1-14 0M12 18v3M9 21h6" />,
  muteOff: <Icon d="M3 3l18 18M9 9v3a3 3 0 0 0 5.1 2.1M12 1a3 3 0 0 1 3 3v6M19 11a7 7 0 0 1-1.2 3.9M12 18v3M9 21h6" />,
  speaker: <Icon d="M11 5 6 9H2v6h4l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a9 9 0 0 1 0 14" />,
  flip:    <Icon d="M3 7v5a4 4 0 0 0 4 4h10M17 13l4 3-4 3M21 17v-5a4 4 0 0 0-4-4H7M7 11 3 8l4-3" />,
  camOff:  <Icon d="M3 3l18 18M23 7l-5 4M2 6a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zM18 14l5 3V8l-5 3" />,
  camOn:   <Icon d="M23 7l-7 5 7 5V7zM2 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" />,
  decline: <Icon d="M22 17a2 2 0 0 1-2 2c-9 0-17-8-17-17a2 2 0 0 1 2-2h3l2 5-2 1a11 11 0 0 0 6 6l1-2 5 2v5z" />,
  call:    <Icon d="M22 17a2 2 0 0 1-2 2c-9 0-17-8-17-17a2 2 0 0 1 2-2h3l2 5-2 1a11 11 0 0 0 6 6l1-2 5 2v5z" />,
  msg:     <Icon d="M21 11a8 8 0 0 1-3.5 6.5L18 22l-4-2.5a8 8 0 0 1-11-7A8 8 0 0 1 11 3a8 8 0 0 1 10 8z" />,
  add:     <Icon d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M8.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM20 8v6M23 11h-6" />,
  fullscreen: <Icon d="M4 4h6M4 4v6M20 4h-6M20 4v6M4 20h6M4 20v-6M20 20h-6M20 20v-6" />,
};

// ── Animated voice waveform ───────────────────────────────────
function VoiceWaveform({ accent }) {
  const bars = Array.from({ length: 36 }, (_, i) => {
    const t = (Math.sin(i * 0.5) + Math.cos(i * 0.3) + 2) / 4;
    return 4 + t * 32;
  });
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3, height: 44 }}>
      {bars.map((h, i) => (
        <span key={i} style={{
          width: 3, height: h, borderRadius: 999,
          background: `linear-gradient(180deg, ${accent}, ${EYESPAY.greenMid})`,
          boxShadow: `0 0 6px ${accent}88`,
          animation: `voice-pulse 1.4s ${i * 0.04}s infinite ease-in-out`,
        }} />
      ))}
      <style>{`
        @keyframes voice-pulse {
          0%, 100% { transform: scaleY(0.4); opacity: 0.6; }
          50% { transform: scaleY(1.0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

// ── Aurora bg ─────────────────────────────────────────────────
function CallAurora({ accent }) {
  return (
    <>
      <div style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(60% 50% at 50% 30%, ${accent}45 0%, transparent 70%)`,
      }} />
      <div style={{
        position: 'absolute', top: -120, right: -120, width: 360, height: 360, borderRadius: '50%',
        background: `radial-gradient(circle, ${accent}40 0%, transparent 65%)`,
        filter: 'blur(40px)',
      }} />
      <div style={{
        position: 'absolute', bottom: -100, left: -100, width: 300, height: 300, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(163,230,53,0.30) 0%, transparent 65%)',
        filter: 'blur(40px)',
      }} />
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.15, pointerEvents: 'none',
        backgroundImage: `radial-gradient(${accent} 1px, transparent 1px)`,
        backgroundSize: '32px 32px',
      }} />
    </>
  );
}

// ── Round call button ─────────────────────────────────────────
function CallBtn({ icon, color, active, big, label, sub, bg, danger, onClick }) {
  const size = big ? 72 : 56;
  return (
    <div onClick={onClick} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: onClick ? 'pointer' : 'default' }}>
      <div style={{
        width: size, height: size, borderRadius: '50%',
        background: bg || (active ? color : 'rgba(255,255,255,0.10)'),
        border: active ? 'none' : '1px solid rgba(255,255,255,0.15)',
        color: active ? '#0a1410' : '#fff',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: danger
          ? '0 14px 30px rgba(244,63,94,0.50), inset 0 1px 0 rgba(255,255,255,0.30)'
          : active
            ? `0 10px 24px ${color}66, inset 0 1px 0 rgba(255,255,255,0.30)`
            : 'inset 0 1px 0 rgba(255,255,255,0.08)',
        backdropFilter: active ? 'none' : 'blur(20px)',
      }}>{icon}</div>
      {label && (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: '#fff' }}>{label}</div>
          {sub && <div style={{ fontSize: 8, color: 'rgba(255,255,255,0.50)', marginTop: 1 }}>{sub}</div>}
        </div>
      )}
    </div>
  );
}

// ── Status label mapping ──────────────────────────────────────
function statusLabel(callState, duration) {
  if (callState === 'calling')    return 'Appel en cours…'
  if (callState === 'ringing')    return 'Sonnerie · EyesPay'
  if (callState === 'connecting') return 'Connexion…'
  if (callState === 'connected')  return duration
  if (callState === 'ended')      return 'Appel terminé'
  return ''
}

// ── Video element helper ──────────────────────────────────────
function VideoEl({ stream, muted = false, style }) {
  const ref = React.useRef(null)
  React.useEffect(() => {
    if (ref.current && stream) ref.current.srcObject = stream
  }, [stream])
  return <video ref={ref} autoPlay playsInline muted={muted} style={style} />
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  VOICE CALL                                                  ║
// ╚══════════════════════════════════════════════════════════════╝
export function ActionVoiceCall({ accent = EYESPAY.greenBright, contact, onBack }) {
  const ctx = useCallContext()
  const ct  = contact || { n: 'Contact' }

  // Start the call on mount (only if idle)
  React.useEffect(() => {
    if (ctx.callState === 'idle' && ct.contactId) {
      ctx.startCall(ct.contactId, 'voice', ct.n)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleEnd = () => { ctx.endCall(); onBack?.() }

  const label = statusLabel(ctx.callState, ctx.duration)

  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(180deg, #0a1a13 0%, #050a08 80%)',
    }}>
      <CallAurora accent={accent} />

      {/* Top bar */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, zIndex: 4,
        padding: 'calc(env(safe-area-inset-top,44px) + 10px) 18px 0',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div onClick={onBack} style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
          backdropFilter: 'blur(12px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', cursor: 'pointer',
        }}>
          <Icon d="m18 15-6-6-6 6" size={16} />
        </div>
        <div style={{
          padding: '6px 12px', borderRadius: 999,
          background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
          backdropFilter: 'blur(12px)',
          display: 'inline-flex', alignItems: 'center', gap: 6,
          fontSize: 14, fontWeight: 700, color: '#fff',
        }}>
          <span style={{
            width: 6, height: 6, borderRadius: '50%',
            background: ctx.callState === 'connected' ? accent : EYESPAY.yellow,
            boxShadow: `0 0 6px ${ctx.callState === 'connected' ? accent : EYESPAY.yellow}`,
            animation: 'voice-blink 1.4s infinite',
          }} />
          <span>Crypté · End-to-end</span>
        </div>
        <div style={{ width: 36 }} />
        <style>{`@keyframes voice-blink { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }`}</style>
      </div>

      {/* Avatar with rings */}
      <div style={{
        position: 'absolute', top: 130, left: 0, right: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, zIndex: 3,
      }}>
        <div style={{
          position: 'relative', width: 220, height: 220, borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {ctx.callState === 'connected' && [0, 1, 2].map(i => (
            <div key={i} style={{
              position: 'absolute', inset: 0, borderRadius: '50%',
              border: `1.5px solid ${accent}33`,
              animation: `pulse-ring 2.4s ${i * 0.8}s infinite ease-out`,
            }} />
          ))}
          <div style={{
            position: 'absolute', inset: 0, borderRadius: '50%',
            background: `conic-gradient(from 0deg, ${accent}, ${EYESPAY.greenLime}, ${accent})`,
            padding: 3, opacity: 0.7,
          }}>
            <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: '#050a08' }} />
          </div>
          <div style={{ position: 'relative', zIndex: 1 }}>
            <Avatar name={ct.n} size={184} ring="#050a08" />
          </div>
          <style>{`
            @keyframes pulse-ring {
              0% { transform: scale(1); opacity: 0.8; }
              100% { transform: scale(1.35); opacity: 0; }
            }
          `}</style>
        </div>

        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: -0.6, display: 'flex', alignItems: 'center', gap: 6, justifyContent: 'center' }}>
            {ct.n}
            <span style={{ color: accent }}>
              <Icon d="M9 12l2 2 4-4M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z" size={18} />
            </span>
          </div>
          <div style={{ fontSize: 14, color: EYESPAY.textSoft, fontWeight: 600, marginTop: 6 }}>
            {label}
          </div>
          {ctx.callState === 'connected' && (
            <div style={{ marginTop: 12 }}>
              <VoiceWaveform accent={accent} />
            </div>
          )}
        </div>
      </div>

      {/* Quick-pay strip */}
      <div style={{ position: 'absolute', left: 16, right: 16, bottom: 'calc(env(safe-area-inset-bottom,0px) + 210px)', zIndex: 4 }}>
        <div style={{
          padding: '10px 14px', borderRadius: 18,
          background: 'rgba(15, 26, 20, 0.65)',
          backdropFilter: 'blur(20px) saturate(160%)',
          border: `1px solid ${accent}33`,
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 34, height: 34, borderRadius: 11,
            background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
            color: '#06231a',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 4px 10px ${accent}55`, flexShrink: 0,
          }}>{I.send}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 600 }}>Pendant l'appel</div>
            <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', marginTop: 1 }}>
              Envoyer ou demander de l'argent à {ct.n.split(' ')[0]}
            </div>
          </div>
          <span style={{
            padding: '6px 12px', borderRadius: 999,
            background: '#fff', color: '#06231a',
            fontSize: 14, fontWeight: 800, whiteSpace: 'nowrap',
          }}>Ouvrir</span>
        </div>
      </div>

      {/* Controls */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 'calc(env(safe-area-inset-bottom,0px) + 90px)', zIndex: 4,
        padding: '0 22px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10,
      }}>
        <CallBtn
          icon={ctx.isMuted ? KI.muteOff : KI.mute}
          label={ctx.isMuted ? 'Muet ✓' : 'Muet'}
          active={ctx.isMuted} color={EYESPAY.rose}
          onClick={ctx.toggleMute}
        />
        <CallBtn icon={KI.speaker} label="Haut-parleur" active color={accent} />
        <CallBtn icon={KI.add} label="Ajouter" sub="3-way" />
        <CallBtn icon={KI.camOn} label="Vidéo" sub="Passer en vidéo" />
      </div>

      {/* End call */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 'calc(env(safe-area-inset-bottom,0px) + 20px)', zIndex: 4,
        display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16,
      }}>
        <CallBtn icon={KI.msg} />
        <CallBtn
          icon={<div style={{ transform: 'rotate(135deg)' }}>{KI.call}</div>}
          big danger bg="linear-gradient(135deg, #f43f5e, #be123c)"
          onClick={handleEnd}
        />
        <CallBtn icon={KI.flip} />
      </div>
    </div>
  );
}

// ╔══════════════════════════════════════════════════════════════╗
// ║  VIDEO CALL                                                  ║
// ╚══════════════════════════════════════════════════════════════╝
export function ActionVideoCall({ accent = EYESPAY.greenBright, contact, onBack }) {
  const ctx = useCallContext()
  const ct  = contact || { n: 'Contact' }

  React.useEffect(() => {
    if (ctx.callState === 'idle' && ct.contactId) {
      ctx.startCall(ct.contactId, 'video', ct.n)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleEnd = () => { ctx.endCall(); onBack?.() }

  return (
    <div style={{
      width: '100%', height: '100%', position: 'relative', overflow: 'hidden',
      background: '#050a08',
    }}>
      {/* Remote video (full screen) */}
      {ctx.remoteStream ? (
        <VideoEl stream={ctx.remoteStream} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        <div style={{
          position: 'absolute', inset: 0,
          background: `radial-gradient(80% 60% at 50% 30%, oklch(0.45 0.18 200) 0%, oklch(0.18 0.08 240) 70%, #050a08 100%)`,
        }}>
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.06, pointerEvents: 'none',
            backgroundImage: 'repeating-linear-gradient(0deg, rgba(255,255,255,0.5) 0 1px, transparent 1px 3px)',
          }} />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(70% 50% at 50% 50%, transparent 0%, rgba(0,0,0,0.65) 100%)',
          }} />
          <div style={{ position: 'absolute', top: '32%', left: '50%', transform: 'translate(-50%, -50%)' }}>
            <Avatar name={ct.n} size={150} ring="rgba(255,255,255,0.10)" />
          </div>
        </div>
      )}

      {/* Self PiP top-right */}
      <div style={{
        position: 'absolute', top: 'calc(env(safe-area-inset-top,44px) + 60px)', right: 16, zIndex: 6,
        width: 110, height: 150, borderRadius: 18,
        background: `linear-gradient(160deg, oklch(0.42 0.18 320), oklch(0.20 0.12 280))`,
        border: '1.5px solid rgba(255,255,255,0.20)',
        overflow: 'hidden',
        boxShadow: '0 10px 24px rgba(0,0,0,0.45)',
      }}>
        {ctx.localStream && !ctx.isCamOff ? (
          <VideoEl stream={ctx.localStream} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <div style={{
            position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Avatar name="Moi" size={70} ring="transparent" />
          </div>
        )}
        <div style={{
          position: 'absolute', bottom: 6, left: 6,
          padding: '2px 7px', borderRadius: 999,
          background: 'rgba(0,0,0,0.55)', color: '#fff',
          fontSize: 9, fontWeight: 700,
          display: 'inline-flex', alignItems: 'center', gap: 4,
        }}>
          <span style={{ width: 4, height: 4, borderRadius: '50%', background: accent }} />
          Toi
        </div>
      </div>

      {/* Top bar */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, zIndex: 5,
        padding: 'calc(env(safe-area-inset-top,44px) + 10px) 18px 0',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{
          padding: '6px 12px 6px 6px', borderRadius: 999,
          background: 'rgba(0,0,0,0.45)', border: '1px solid rgba(255,255,255,0.10)',
          backdropFilter: 'blur(16px)',
          display: 'inline-flex', alignItems: 'center', gap: 8,
        }}>
          <Avatar name={ct.n} size={26} ring="transparent" />
          <div>
            <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', lineHeight: 1.1 }}>{ct.n}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: accent, boxShadow: `0 0 6px ${accent}` }} />
              <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.75)', fontWeight: 600 }}>
                {statusLabel(ctx.callState, ctx.duration)} · HD
              </span>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'rgba(0,0,0,0.45)', border: '1px solid rgba(255,255,255,0.10)',
            backdropFilter: 'blur(16px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
          }}>{KI.fullscreen}</div>
          <div onClick={onBack} style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'rgba(0,0,0,0.45)', border: '1px solid rgba(255,255,255,0.10)',
            backdropFilter: 'blur(16px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', cursor: 'pointer',
          }}>
            <Icon d="M6 6 18 18M18 6 6 18" size={14} />
          </div>
        </div>
      </div>

      {/* In-call money strip */}
      <div style={{
        position: 'absolute', left: 16, right: 16, bottom: 'calc(env(safe-area-inset-bottom,0px) + 110px)', zIndex: 5,
        padding: '8px 12px', borderRadius: 18,
        background: 'rgba(15, 26, 20, 0.65)',
        backdropFilter: 'blur(20px) saturate(160%)',
        border: `1px solid ${accent}33`,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{
          width: 30, height: 30, borderRadius: 10,
          background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
          color: '#06231a',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>{I.send}</div>
        <div style={{ flex: 1, fontSize: 14, color: '#fff', fontWeight: 700 }}>
          Payer pendant l'appel — {ct.n.split(' ')[0]}
        </div>
        <span style={{
          padding: '5px 10px', borderRadius: 999,
          background: '#fff', color: '#06231a',
          fontSize: 10, fontWeight: 800, whiteSpace: 'nowrap',
        }}>Envoyer</span>
      </div>

      {/* Controls */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 'calc(env(safe-area-inset-bottom,0px) + 20px)', zIndex: 5,
        display: 'flex', justifyContent: 'space-around', alignItems: 'center',
        padding: '0 18px',
      }}>
        <CallBtn
          icon={ctx.isMuted ? KI.muteOff : KI.mute}
          active={ctx.isMuted} color={EYESPAY.rose}
          onClick={ctx.toggleMute}
        />
        <CallBtn
          icon={ctx.isCamOff ? KI.camOff : KI.camOn}
          active={!ctx.isCamOff} color={accent}
          onClick={ctx.toggleCam}
        />
        <CallBtn icon={KI.flip} />
        <CallBtn icon={KI.speaker} />
        <CallBtn
          icon={<div style={{ transform: 'rotate(135deg)' }}>{KI.call}</div>}
          danger bg="linear-gradient(135deg, #f43f5e, #be123c)"
          onClick={handleEnd}
        />
      </div>
    </div>
  );
}

export default ActionVoiceCall;
