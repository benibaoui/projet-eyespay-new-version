import React from 'react'
import { useNavigate } from 'react-router-dom'
import { EYESPAY, Icon, I } from '../../shared/index.jsx'

// Actions secondaires du menu Plus
const PLUS_ACTIONS = [
  {
    l: 'Demander',
    sub: 'Réclame un paiement',
    ic: <Icon d="M17 7 7 17M15 17H7v-8" size={18} />,
    tint: '#fff',
    to: '/receive',
  },
  {
    l: 'Cagnotte',
    sub: 'À plusieurs',
    ic: '🎁',
    tint: EYESPAY.yellow,
    to: '/tontine',
  },
  {
    l: 'Coffre',
    sub: 'Bloquer pour soi',
    ic: <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" size={18} />,
    tint: EYESPAY.blue,
    to: null,
  },
  {
    l: 'QR fixe',
    sub: 'Code de boutique',
    ic: <Icon d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z" size={18} />,
    tint: '#a78bfa',
    to: '/qr',
  },
  {
    l: 'Lien',
    sub: 'Partage un montant',
    ic: <Icon d="m10 13 4 4M14 11l-4-4M9.5 8.5 6 12a3 3 0 0 0 4.2 4.2L13 14M14.5 15.5 18 12a3 3 0 0 0-4.2-4.2L11 10" size={18} />,
    tint: EYESPAY.greenLime,
    to: null,
  },
  {
    l: 'Facturer',
    sub: 'Émettre une facture',
    ic: <Icon d="M4 4h16v16l-3-2-3 2-3-2-3 2-3-2-1 2z" size={18} />,
    tint: EYESPAY.rose,
    to: null,
  },
]

// ── PlusOverlay — overlay fullscreen qui émerge du bouton Plus ─
export default function PlusOverlay({ accent = EYESPAY.greenBright, open, onClose }) {
  const navigate = useNavigate()
  const [mounted, setMounted] = React.useState(false)

  // Lance l'animation d'entrée dès l'ouverture
  React.useEffect(() => {
    if (open) {
      requestAnimationFrame(() => setMounted(true))
    } else {
      setMounted(false)
    }
  }, [open])

  // Ferme sur tap backdrop
  if (!open && !mounted) return null

  const sheetVisible = open && mounted

  function handleAction(a) {
    onClose()
    if (a.to) {
      setTimeout(() => navigate(a.to), 180)
    }
  }

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 8000,
        pointerEvents: open ? 'auto' : 'none',
      }}
    >
      {/* Backdrop flou */}
      <div
        onClick={onClose}
        style={{
          position: 'absolute', inset: 0,
          background: `rgba(4,9,7,${sheetVisible ? 0.72 : 0})`,
          backdropFilter: sheetVisible ? 'blur(10px)' : 'none',
          WebkitBackdropFilter: sheetVisible ? 'blur(10px)' : 'none',
          transition: 'background 0.32s, backdrop-filter 0.32s',
        }}
      />

      {/* Glow violet autour du bouton Plus (bas droit) */}
      <div style={{
        position: 'absolute',
        right: '10%', bottom: 80,
        width: sheetVisible ? 220 : 0,
        height: sheetVisible ? 220 : 0,
        borderRadius: '50%',
        background: 'radial-gradient(circle, #a78bfa55, transparent 70%)',
        filter: 'blur(28px)',
        pointerEvents: 'none',
        transition: 'width 0.35s, height 0.35s',
        transform: 'translate(50%, 50%)',
      }} />

      {/* Sheet principale — emerge depuis bottom-right (le bouton Plus) */}
      <div style={{
        position: 'absolute',
        left: 16, right: 16,
        bottom: 'calc(80px + env(safe-area-inset-bottom, 0px))',
        padding: 18, borderRadius: 28,
        background: 'rgba(10, 26, 19, 0.92)',
        backdropFilter: 'blur(28px) saturate(160%)',
        WebkitBackdropFilter: 'blur(28px) saturate(160%)',
        border: '1px solid rgba(255,255,255,0.10)',
        boxShadow: '0 -22px 60px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.08)',
        transformOrigin: '85% 100%',
        transform: sheetVisible ? 'scale(1) translateY(0)' : 'scale(0.6) translateY(40px)',
        opacity: sheetVisible ? 1 : 0,
        transition: 'transform 0.35s cubic-bezier(.2,.85,.25,1.05), opacity 0.25s',
        pointerEvents: sheetVisible ? 'auto' : 'none',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7 }}>
            Plus d'actions
          </div>
          <button
            onClick={onClose}
            style={{ fontSize: 11, color: '#a78bfa', fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}
          >
            Fermer ✕
          </button>
        </div>

        {/* Grille 3×2 */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {PLUS_ACTIONS.map((a, i) => (
            <div
              key={i}
              onClick={() => handleAction(a)}
              style={{
                padding: '14px 8px 10px', borderRadius: 18,
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                cursor: 'pointer', WebkitTapHighlightColor: 'transparent',
                animation: sheetVisible ? `plusPop 0.32s cubic-bezier(.2,.85,.25,1.05) backwards` : 'none',
                animationDelay: `${i * 0.05}s`,
              }}
            >
              <div style={{
                width: 38, height: 38, borderRadius: 12,
                background: `${a.tint}22`, color: a.tint,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16, boxShadow: `0 0 14px ${a.tint}33`,
              }}>
                {typeof a.ic === 'string' ? a.ic : a.ic}
              </div>
              <span style={{ fontSize: 11.5, fontWeight: 800, color: '#fff', textAlign: 'center' }}>{a.l}</span>
              <span style={{ fontSize: 9.5, color: EYESPAY.textMuted, textAlign: 'center', lineHeight: 1.25, maxWidth: 88 }}>{a.sub}</span>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes plusPop {
          0%   { transform: scale(0.6) translateY(20px); opacity: 0 }
          100% { transform: scale(1)   translateY(0);    opacity: 1 }
        }
        @keyframes plusPing {
          0%   { transform: scale(0.6); opacity: 0.9 }
          100% { transform: scale(1.6); opacity: 0 }
        }
      `}</style>
    </div>
  )
}

// ── PlusButton — bouton dans le dock avec état open/tap ────────
export function PlusButton({ accent = EYESPAY.greenBright, open, onToggle }) {
  const PURPLE = '#a78bfa'
  const [pressed, setPressed] = React.useState(false)

  function handlePointerDown() {
    setPressed(true)
  }
  function handlePointerUp() {
    setPressed(false)
    onToggle()
  }

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      {/* Ping idle — anneau qui pulse quand fermé */}
      {!open && (
        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 38, height: 38, borderRadius: '50%',
          border: `1.5px solid ${PURPLE}`,
          animation: 'plusPing 1.8s ease-out infinite',
          pointerEvents: 'none',
        }} />
      )}

      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={() => setPressed(false)}
        style={{
          padding: '12px 4px 10px', borderRadius: 18, width: '100%',
          background: open ? PURPLE : 'rgba(255,255,255,0.045)',
          border: open ? `1px solid ${PURPLE}` : '1px solid rgba(255,255,255,0.08)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
          cursor: 'pointer', WebkitTapHighlightColor: 'transparent',
          transition: 'all 0.2s',
          transform: pressed ? 'scale(0.88)' : 'scale(1)',
          boxShadow: open ? `0 0 24px ${PURPLE}88` : 'none',
        }}
      >
        <div style={{
          width: 34, height: 34, borderRadius: 11,
          background: open ? '#06231a' : `${PURPLE}1f`,
          color: PURPLE,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 0 14px ${PURPLE}33`,
          transition: 'transform 0.2s, background 0.2s',
          transform: `rotate(${open ? 45 : 0}deg)`,
        }}>
          <Icon d="M12 5v14M5 12h14" size={18} stroke={2} />
        </div>
        <span style={{ fontSize: 10, fontWeight: 700, color: open ? '#06231a' : 'rgba(255,255,255,0.82)' }}>Plus</span>
      </div>
    </div>
  )
}
