import React from 'react'
import { useNavigate } from 'react-router-dom'
import { EYESPAY, Icon, I } from '../../../shared/index.jsx'
import { api, getSession } from '../../../services/api.js'
import logoWave from '../../../assets/logo-wave.png'
import logoOrange from '../../../assets/logo-orange.png'

// ── Barre de progression en haut ─────────────────────────────
function FlowTopBar({ title, step, total, onBack, right }) {
  return (
    <div style={{ padding: 'calc(env(safe-area-inset-top,44px) + 14px) 16px 0', position: 'relative', zIndex: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div
          onClick={onBack}
          style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', cursor: 'pointer', flexShrink: 0,
            WebkitTapHighlightColor: 'transparent',
          }}
        >
          <Icon d="M15 18l-6-6 6-6" size={18} stroke={2} />
        </div>
        <div style={{ flex: 1, textAlign: 'center' }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', letterSpacing: -0.3 }}>{title}</div>
          {step && (
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, marginTop: 1, letterSpacing: 0.5 }}>
              ÉTAPE {step}/{total}
            </div>
          )}
        </div>
        {right || <div style={{ width: 36 }} />}
      </div>
      {step && (
        <div style={{ marginTop: 14, display: 'flex', gap: 4 }}>
          {Array.from({ length: total }, (_, i) => (
            <div key={i} style={{
              flex: 1, height: 3, borderRadius: 999,
              background: i < step ? EYESPAY.greenBright : 'rgba(255,255,255,0.10)',
              boxShadow: i < step ? `0 0 6px ${EYESPAY.greenBright}88` : 'none',
              transition: 'background 0.3s',
            }} />
          ))}
        </div>
      )}
    </div>
  )
}

// ── Étape 1 · Choix de la source ─────────────────────────────
function Step1({ accent, selected, onSelect, onNext, onClose }) {
  const sources = [
    { key: 'eyespay', name: 'Eyespay → Eyespay', sub: 'Reçu d\'un proche · instantané', chip: 'E', bg: accent, fg: '#06231a', disabled: true },
    { key: 'orange', name: 'Orange Money', sub: 'Mobile money', logo: logoOrange, bg: '#ff7a00', fg: '#fff' },
    { key: 'wave', name: 'Wave', sub: 'Mobile money', logo: logoWave, bg: '#1ec3ff', fg: '#001624' },
    { key: 'card', name: 'Carte bancaire', sub: 'Indisponible pour le moment', chip: '◈', bg: '#1e2230', fg: '#fff', disabled: true },
    { key: 'agent', name: 'Agent partenaire', sub: 'Indisponible pour le moment', chip: '◉', bg: '#a78bfa', fg: '#1a0d3a', disabled: true },
  ]

  const sel = sources.find(s => s.key === selected) || sources[1]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <FlowTopBar title="Recharger" step={1} total={3} onBack={onClose} />

      <div style={{ padding: '24px 18px 0' }}>
        <div style={{ fontSize: 11, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8 }}>
          D'où vient l'argent ?
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: -0.5, marginTop: 4, lineHeight: 1.2 }}>
          Choisis ta source de dépôt
        </div>
      </div>

      <div style={{ padding: '20px 16px 0', display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        {sources.map((s) => (
          <div
            key={s.key}
            onClick={() => !s.disabled && onSelect(s.key)}
            style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 13px', borderRadius: 16,
              background: selected === s.key ? `${accent}10` : 'rgba(255,255,255,0.04)',
              border: selected === s.key ? `1.5px solid ${accent}` : '1px solid rgba(255,255,255,0.06)',
              boxShadow: selected === s.key ? `0 10px 24px ${accent}22` : 'none',
              opacity: s.disabled ? 0.45 : 1,
              cursor: s.disabled ? 'default' : 'pointer',
              WebkitTapHighlightColor: 'transparent',
              transition: 'border-color 0.2s, background 0.2s',
            }}
          >
            <div style={{
              width: 44, height: 44, borderRadius: 13, background: s.logo ? 'transparent' : s.bg, color: s.fg,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, fontWeight: 800, fontFamily: 'JetBrains Mono, monospace',
              flexShrink: 0, filter: s.disabled ? 'grayscale(0.5)' : 'none',
              overflow: 'hidden',
            }}>
              {s.logo
                ? <img src={s.logo} alt={s.name} style={{ width: 44, height: 44, borderRadius: 13, objectFit: 'cover' }} />
                : s.chip}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>{s.name}</div>
              <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 2 }}>{s.sub}</div>
            </div>
            {selected === s.key && (
              <div style={{
                width: 22, height: 22, borderRadius: '50%', background: accent,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <Icon d="M5 12l4 4 10-10" size={12} stroke={3.4} style={{ color: '#06231a' }} />
              </div>
            )}
          </div>
        ))}
      </div>

      <div style={{ padding: '18px 16px', paddingBottom: 'max(30px, calc(env(safe-area-inset-bottom, 0px) + 20px))' }}>
        <div
          onClick={onNext}
          style={{
            padding: '15px 16px', borderRadius: 16,
            background: accent, color: '#06231a', fontWeight: 800, fontSize: 14,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            boxShadow: `0 16px 32px ${accent}55`,
            cursor: 'pointer', WebkitTapHighlightColor: 'transparent',
          }}
        >
          Continuer avec {sel.name.split(' ').slice(0, 2).join(' ')}
          <Icon d="m9 6 6 6-6 6" size={15} stroke={2.6} />
        </div>
      </div>
    </div>
  )
}

// ── Étape 2 · Saisie du montant ───────────────────────────────
const PRESETS = [5000, 10000, 25000, 50000]
const KEYPAD  = ['1','2','3','4','5','6','7','8','9','.','0','⌫']

function Step2({ accent, amount, source, onAmount, onNext, onBack }) {
  const num = parseInt(amount) || 0
  const hasBonus = num >= 2000

  const handleKey = (k) => {
    if (k === '⌫') {
      onAmount(prev => prev.length > 1 ? prev.slice(0, -1) : '0')
    } else if (k === '.') {
      // pas de décimales pour XOF
    } else {
      onAmount(prev => prev === '0' ? k : (prev.length < 8 ? prev + k : prev))
    }
  }

  const sourceChip = source === 'orange'
    ? { label: 'Orange Money', logo: logoOrange, bg: '#ff7a00' }
    : { label: 'Wave', logo: logoWave, bg: '#1ec3ff' }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <FlowTopBar title="Recharger" step={2} total={3} onBack={onBack} />

      {/* Source pill */}
      <div style={{ padding: '18px 16px 0', display: 'flex', justifyContent: 'center' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '6px 12px 6px 6px', borderRadius: 999,
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
        }}>
          <img src={sourceChip.logo} alt={sourceChip.label} style={{ width: 24, height: 24, borderRadius: 7, objectFit: 'cover', flexShrink: 0 }} />
          <span style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{sourceChip.label}</span>
          <Icon d="m6 9 6 6 6-6" size={14} stroke={2.2} style={{ color: EYESPAY.textMuted }} />
        </div>
      </div>

      {/* Montant */}
      <div style={{ padding: '30px 22px 0', textAlign: 'center', position: 'relative' }}>
        <div style={{
          position: 'absolute', top: -40, left: '50%', transform: 'translateX(-50%)',
          width: 280, height: 280, borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}26 0%, transparent 70%)`,
          filter: 'blur(20px)', pointerEvents: 'none',
        }} />
        <div style={{ fontSize: 11, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, position: 'relative' }}>
          Combien ?
        </div>
        <div style={{ marginTop: 8, display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 8, position: 'relative' }}>
          <span style={{
            fontFamily: 'JetBrains Mono, monospace', fontSize: 54, fontWeight: 800,
            color: '#fff', letterSpacing: -2.2, lineHeight: 0.95,
          }}>
            {num.toLocaleString('fr-FR')}
          </span>
          <span style={{ fontSize: 18, fontWeight: 700, color: EYESPAY.textSoft }}>F</span>
        </div>
        {hasBonus && (
          <div style={{
            marginTop: 14, display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '6px 12px', borderRadius: 999,
            background: `${EYESPAY.yellow}1f`, border: `1px solid ${EYESPAY.yellow}55`,
            fontSize: 11, fontWeight: 800, color: EYESPAY.yellow, position: 'relative',
          }}>
            🎁 Bonus +5 000 débloqué
          </div>
        )}
      </div>

      {/* Presets */}
      <div style={{ padding: '20px 18px 0', display: 'flex', gap: 7, justifyContent: 'center', flexWrap: 'wrap' }}>
        {PRESETS.map(v => (
          <span
            key={v}
            onClick={() => onAmount(String(v))}
            style={{
              padding: '7px 13px', borderRadius: 999, fontSize: 12, fontWeight: 800,
              background: v === num ? '#fff' : 'rgba(255,255,255,0.05)',
              color: v === num ? '#06231a' : '#fff',
              border: v === num ? 'none' : '1px solid rgba(255,255,255,0.10)',
              cursor: 'pointer', WebkitTapHighlightColor: 'transparent',
            }}
          >
            {v.toLocaleString('fr-FR')} F
          </span>
        ))}
      </div>

      {/* Clavier */}
      <div style={{ padding: '20px 28px 0', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {KEYPAD.map((k, i) => (
          <div
            key={i}
            onClick={() => handleKey(k)}
            style={{
              aspectRatio: '1.6 / 1', display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 22, fontWeight: 700, color: '#fff', fontFamily: 'JetBrains Mono, monospace',
              borderRadius: 16,
              background: k === '⌫' ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.06)',
              cursor: 'pointer', WebkitTapHighlightColor: 'transparent',
            }}
          >
            {k === '⌫'
              ? <Icon d="M21 19H8l-5-7 5-7h13zM12 9l6 6M18 9l-6 6" size={20} stroke={2} />
              : k}
          </div>
        ))}
      </div>

      <div style={{ padding: '18px 16px', paddingBottom: 'max(30px, calc(env(safe-area-inset-bottom, 0px) + 20px))', marginTop: 'auto' }}>
        <div
          onClick={num > 0 ? onNext : undefined}
          style={{
            padding: '15px 16px', borderRadius: 16,
            background: num > 0 ? accent : 'rgba(255,255,255,0.10)',
            color: num > 0 ? '#06231a' : EYESPAY.textMuted,
            fontWeight: 800, fontSize: 14,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            boxShadow: num > 0 ? `0 16px 32px ${accent}55` : 'none',
            cursor: num > 0 ? 'pointer' : 'default',
            WebkitTapHighlightColor: 'transparent',
            transition: 'background 0.2s',
          }}
        >
          Continuer <Icon d="m9 6 6 6-6 6" size={15} stroke={2.6} />
        </div>
      </div>
    </div>
  )
}

// ── Étape 3 · Récap & confirmation ───────────────────────────
function Step3({ accent, amount, source, onConfirm, loading, onBack }) {
  const num = parseInt(amount) || 0
  const hasBonus = num >= 2000

  const sourceInfo = source === 'orange'
    ? { label: 'Orange Money', logo: logoOrange, bg: '#ff7a00', fg: '#fff' }
    : { label: 'Wave', logo: logoWave, bg: '#1ec3ff', fg: '#001624' }

  const [slid, setSlid] = React.useState(false)
  const trackRef = React.useRef(null)
  const isDragging = React.useRef(false)
  const startX = React.useRef(0)
  const [handleX, setHandleX] = React.useState(0)
  const TRACK_H = 60

  const handlePointerDown = (e) => {
    if (loading) return
    isDragging.current = true
    startX.current = e.clientX || e.touches?.[0]?.clientX || 0
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }

  const handlePointerMove = (e) => {
    if (!isDragging.current || loading || slid) return
    const track = trackRef.current
    if (!track) return
    const trackW = track.offsetWidth
    const handleW = TRACK_H - 8
    const maxX = trackW - handleW - 8
    const dx = (e.clientX || e.touches?.[0]?.clientX || 0) - startX.current
    const x = Math.max(0, Math.min(dx, maxX))
    setHandleX(x)
    if (x >= maxX * 0.85) {
      isDragging.current = false
      setHandleX(maxX)
      setSlid(true)
      setTimeout(onConfirm, 400)
    }
  }

  const handlePointerUp = () => {
    if (slid) return
    isDragging.current = false
    setHandleX(0)
  }

  React.useEffect(() => {
    if (!slid) setHandleX(0)
  }, [slid])

  const track = trackRef.current
  const maxX = track ? track.offsetWidth - (TRACK_H - 8) - 8 : 0
  const progress = maxX > 0 ? handleX / maxX : 0

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <FlowTopBar title="Confirmation" step={3} total={3} onBack={onBack} />

      <div style={{ padding: '24px 18px 0', flex: 1, overflowY: 'auto' }}>
        {/* Receipt card */}
        <div style={{
          padding: 20, borderRadius: 24,
          background: 'linear-gradient(155deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%)',
          border: '1px solid rgba(255,255,255,0.10)',
          boxShadow: '0 24px 50px rgba(0,0,0,0.40)',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', top: -50, right: -50, width: 200, height: 200, borderRadius: '50%',
            background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`, filter: 'blur(20px)',
          }} />

          {/* De → vers */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ textAlign: 'center', flex: 1 }}>
              <img src={sourceInfo.logo} alt={sourceInfo.label} style={{ width: 44, height: 44, borderRadius: 13, objectFit: 'cover', display: 'block', margin: '0 auto' }} />
              <div style={{ fontSize: 11, fontWeight: 700, color: '#fff', marginTop: 6 }}>{sourceInfo.label}</div>
              <div style={{ fontSize: 9, color: EYESPAY.textMuted, marginTop: 1 }}>Source</div>
            </div>
            <div style={{ flex: 0.6, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
              {[0, 1, 2].map(i => (
                <span key={i} style={{ width: 3, height: 3, borderRadius: '50%', background: accent, opacity: 0.4 + i * 0.2 }} />
              ))}
              <Icon d="m9 6 6 6-6 6" size={14} style={{ color: accent }} />
            </div>
            <div style={{ textAlign: 'center', flex: 1 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 13,
                background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
                color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto', fontWeight: 800, fontSize: 18,
              }}>
                E
              </div>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#fff', marginTop: 6 }}>Eyespay</div>
              <div style={{ fontSize: 9, color: EYESPAY.textMuted, marginTop: 1 }}>Portefeuille</div>
            </div>
          </div>

          <div style={{ position: 'relative', borderTop: '1px dashed rgba(255,255,255,0.10)', margin: '20px 0' }} />

          {/* Montant */}
          <div style={{ position: 'relative', textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, letterSpacing: 0.6, textTransform: 'uppercase' }}>
              Montant déposé
            </div>
            <div style={{ marginTop: 4, display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 6 }}>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 44, fontWeight: 800, color: '#fff', letterSpacing: -1.5 }}>
                {num.toLocaleString('fr-FR')}
              </span>
              <span style={{ fontSize: 16, fontWeight: 700, color: EYESPAY.textSoft }}>F</span>
            </div>
          </div>

          {/* Détail */}
          <div style={{ position: 'relative', marginTop: 16, display: 'flex', flexDirection: 'column', gap: 7, fontSize: 12.5 }}>
            {hasBonus && (
              <div style={{ display: 'flex', justifyContent: 'space-between', color: EYESPAY.textMuted }}>
                <span>🎁 Bonus de bienvenue</span>
                <span style={{ color: EYESPAY.yellow, fontWeight: 800, fontFamily: 'JetBrains Mono, monospace' }}>+ 5 000 F</span>
              </div>
            )}
            <div style={{ height: 1, background: 'rgba(255,255,255,0.06)', margin: '4px 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#fff', fontWeight: 800, fontSize: 13.5 }}>Crédité dans ton portefeuille</span>
              <span style={{ color: accent, fontFamily: 'JetBrains Mono, monospace', fontWeight: 800, fontSize: 17 }}>
                {(num + (hasBonus ? 5000 : 0)).toLocaleString('fr-FR')} F
              </span>
            </div>
          </div>
        </div>

        {/* Ligne de confiance */}
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, fontSize: 11, color: EYESPAY.textMuted }}>
          <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" size={13} style={{ color: accent }} />
          Transaction chiffrée · annulable 24h
        </div>
      </div>

      {/* Slide to confirm */}
      <div style={{ padding: '24px 16px', paddingBottom: 'max(30px, calc(env(safe-area-inset-bottom, 0px) + 20px))' }}>
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onTouchStart={e => handlePointerDown(e.touches[0])}
          onTouchMove={e => handlePointerMove(e.touches[0])}
          onTouchEnd={handlePointerUp}
          style={{
            position: 'relative', width: '100%', height: TRACK_H,
            borderRadius: TRACK_H / 2,
            background: 'rgba(255,255,255,0.05)',
            border: `1px solid rgba(255,255,255,0.10)`,
            overflow: 'hidden',
            boxShadow: slid ? `0 16px 32px ${accent}55` : '0 12px 28px rgba(0,0,0,0.40)',
            cursor: slid || loading ? 'default' : 'grab',
            userSelect: 'none', WebkitUserSelect: 'none',
            touchAction: 'none',
          }}
        >
          {/* Remplissage progressif */}
          <div style={{
            position: 'absolute', top: 0, left: 0, bottom: 0,
            width: slid ? '100%' : `${progress * 100}%`,
            background: `linear-gradient(90deg, ${accent}, ${EYESPAY.greenMid})`,
            transition: slid ? 'width 0.3s ease' : 'none',
          }} />

          {/* Label centre */}
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 13, fontWeight: 800, letterSpacing: 0.6, textTransform: 'uppercase',
            color: slid ? '#06231a' : '#fff',
            opacity: slid ? 1 : 0.7,
            transition: 'color 0.3s, opacity 0.3s',
            paddingLeft: TRACK_H,
            pointerEvents: 'none',
          }}>
            {loading ? 'Traitement…' : slid ? 'Confirmé ✓' : 'Glisser pour confirmer'}
          </div>

          {/* Flèches animées */}
          {!slid && !loading && (
            <div style={{
              position: 'absolute', top: 0, bottom: 0, left: TRACK_H + 10,
              display: 'flex', alignItems: 'center', gap: 4,
              pointerEvents: 'none',
            }}>
              <style>{`@keyframes shimmerA { 0%,100%{transform:translateX(0);opacity:0.9} 50%{transform:translateX(10px);opacity:0.3} }`}</style>
              {[0, 1, 2].map(i => (
                <Icon key={i} d="m9 6 6 6-6 6" size={14} stroke={2.4}
                  style={{ color: '#fff', opacity: 0.25 + i * 0.18, animation: 'shimmerA 1.8s ease-in-out infinite' }} />
              ))}
            </div>
          )}

          {/* Handle */}
          <div style={{
            position: 'absolute', top: 4, bottom: 4,
            left: slid ? `calc(100% - ${TRACK_H - 4}px)` : `${handleX + 4}px`,
            width: TRACK_H - 8, borderRadius: '50%',
            background: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 6px 18px rgba(0,0,0,0.40), inset 0 1px 0 rgba(255,255,255,0.6)',
            transition: slid ? 'left 0.3s ease' : 'none',
            pointerEvents: 'none',
          }}>
            {slid
              ? <Icon d="M5 12l4 4 10-10" size={22} stroke={3.2} style={{ color: '#06231a' }} />
              : <Icon d="m9 6 6 6-6 6" size={22} stroke={2.8} style={{ color: '#06231a' }} />}
          </div>
        </div>
        <div style={{ marginTop: 12, textAlign: 'center', fontSize: 11, color: EYESPAY.textMuted }}>
          {slid ? 'Confirmation en cours…' : 'Glisse le bouton pour confirmer le dépôt'}
        </div>
      </div>
    </div>
  )
}

// ── Étape 4 · Traitement ─────────────────────────────────────
function Step4({ accent }) {
  const steps = [
    { l: 'Vérification de la source',   done: true  },
    { l: 'Crédit du portefeuille',      done: true  },
    { l: 'Calcul du bonus',             loading: true },
  ]
  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <FlowTopBar title="Traitement" />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 22px', textAlign: 'center', position: 'relative' }}>
        <div style={{
          position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)',
          width: 360, height: 360, borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`,
          filter: 'blur(40px)', pointerEvents: 'none',
        }} />

        {/* Loader circulaire */}
        <div style={{ position: 'relative', width: 140, height: 140, margin: '0 auto' }}>
          <style>{`@keyframes rotateRing { to { transform: rotate(360deg) } }`}</style>
          <svg width="140" height="140" viewBox="0 0 140 140" style={{ position: 'absolute', inset: 0 }}>
            <circle cx="70" cy="70" r="62" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3" />
            <circle cx="70" cy="70" r="62" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 62 * 0.68} ${2 * Math.PI * 62}`}
              transform="rotate(-90 70 70)"
              style={{ filter: `drop-shadow(0 0 8px ${accent}88)`, animation: 'rotateRing 1.4s linear infinite' }}
            />
          </svg>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6zM9 12l2 2 4-4" size={50} stroke={1.8} style={{ color: accent }} />
          </div>
        </div>

        <div style={{ marginTop: 28, fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: -0.5 }}>
          Dépôt en cours…
        </div>
        <div style={{ marginTop: 6, fontSize: 12, color: EYESPAY.textSoft, lineHeight: 1.5, maxWidth: 280 }}>
          On vérifie ton paiement. Cela prend quelques secondes.
        </div>

        {/* Sous-étapes */}
        <div style={{ marginTop: 28, padding: '12px 16px', borderRadius: 16, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', gap: 8, width: '100%', maxWidth: 320 }}>
          {steps.map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
                background: s.done ? accent : (s.loading ? 'rgba(255,255,255,0.06)' : 'transparent'),
                border: s.loading ? `2px solid ${accent}` : 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {s.done && <Icon d="M5 12l4 4 10-10" size={10} stroke={3.4} style={{ color: '#06231a' }} />}
                {s.loading && <div style={{ width: 6, height: 6, borderRadius: '50%', background: accent }} />}
              </div>
              <span style={{
                fontSize: 12.5,
                color: s.done ? 'rgba(255,255,255,0.55)' : '#fff',
                fontWeight: s.loading ? 800 : 600,
                textDecoration: s.done ? 'line-through' : 'none',
              }}>
                {s.l}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Étape 5 · Succès ─────────────────────────────────────────
function Step5({ accent, amount, onDone, storedName }) {
  const num = parseInt(amount) || 0
  const hasBonus = num >= 2000
  const navigate = useNavigate()

  const confettis = Array.from({ length: 24 }, (_, i) => ({
    x: (i * 53 + 17) % 380,
    y: 60 + ((i * 91) % 380),
    c: [accent, EYESPAY.yellow, EYESPAY.rose, '#a78bfa'][i % 4],
    r: i % 5 === 0 ? 4 : 2,
    op: 0.5 + (i % 3) * 0.2,
  }))

  const handleDashboard = () => {
    onDone()
    navigate('/')
  }

  return (
    <div style={{ flex: 1, overflowY: 'auto' }}>
      <div style={{ padding: '54px 16px 0', position: 'relative', minHeight: '100%' }}>
        {/* Fond lumineux */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 480,
          background: `radial-gradient(circle at 50% 30%, ${accent}33 0%, transparent 60%)`,
          filter: 'blur(20px)', pointerEvents: 'none',
        }} />
        <svg width="100%" height="500" viewBox="0 0 390 500"
          style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none', opacity: 0.6 }}>
          {confettis.map((c, i) => (
            <circle key={i} cx={c.x} cy={c.y} r={c.r} fill={c.c} opacity={c.op} />
          ))}
        </svg>

        {/* Check central */}
        <div style={{ position: 'relative', textAlign: 'center' }}>
          <div style={{
            width: 110, height: 110, borderRadius: '50%', margin: '0 auto',
            background: `radial-gradient(circle, ${accent}, ${EYESPAY.greenMid})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 22px 60px ${accent}88, inset 0 1px 0 rgba(255,255,255,0.4)`,
          }}>
            <Icon d="M5 12l4 4 10-10" size={56} stroke={3.2} style={{ color: '#06231a' }} />
          </div>

          <div style={{ marginTop: 26, fontSize: 28, fontWeight: 800, color: '#fff', letterSpacing: -0.8 }}>
            Top, {storedName} 🎉
          </div>
          <div style={{ marginTop: 6, fontSize: 13, color: EYESPAY.textSoft, lineHeight: 1.5, maxWidth: 280, margin: '6px auto 0' }}>
            Ton portefeuille est activé.{hasBonus ? ' Le bonus de bienvenue a été crédité.' : ''}
          </div>
        </div>

        {/* Carte nouveau solde */}
        <div style={{
          position: 'relative', marginTop: 32, padding: 20, borderRadius: 24,
          background: 'linear-gradient(155deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))',
          border: `1px solid ${accent}55`, boxShadow: '0 24px 50px rgba(0,0,0,0.40)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7 }}>
                Crédité sur ton portefeuille
              </div>
              <div style={{ marginTop: 4, display: 'flex', alignItems: 'baseline', gap: 6 }}>
                <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 38, fontWeight: 800, color: '#fff', letterSpacing: -1.2 }}>
                  {(num + (hasBonus ? 5000 : 0)).toLocaleString('fr-FR')}
                </span>
                <span style={{ fontSize: 14, color: EYESPAY.textSoft, fontWeight: 700 }}>F</span>
              </div>
            </div>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 11px',
              borderRadius: 999, background: `${accent}26`, border: `1px solid ${accent}55`,
              fontSize: 11, fontWeight: 800, color: accent,
            }}>
              ↗ Actif
            </div>
          </div>
          {hasBonus && (
            <div style={{
              marginTop: 14, padding: '11px 13px', borderRadius: 12,
              background: `${EYESPAY.yellow}1f`, border: `1px solid ${EYESPAY.yellow}55`,
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <span style={{ fontSize: 18 }}>🎁</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>Bonus de bienvenue débloqué</div>
                <div style={{ fontSize: 10, color: EYESPAY.yellowSoft, marginTop: 1 }}>Inclus dans le solde · non retirable 30j</div>
              </div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, fontWeight: 800, color: EYESPAY.yellow }}>+5k</div>
            </div>
          )}
        </div>

        {/* Prochaines actions */}
        <div style={{ position: 'relative', marginTop: 22, fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 10 }}>
          Et maintenant ?
        </div>
        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            { ic: I.send, l: 'Envoie à un proche', s: 'Gratuit · instantané', tint: accent, to: '/send' },
            { ic: I.users, l: 'Rejoins une tontine', s: '+2 000 XOF de bonus', tint: EYESPAY.yellow, to: '/tontine' },
          ].map((a, i) => (
            <div
              key={i}
              onClick={() => { onDone(); navigate(a.to) }}
              style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '11px 13px',
                borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
                cursor: 'pointer', WebkitTapHighlightColor: 'transparent',
              }}
            >
              <div style={{ width: 36, height: 36, borderRadius: 11, background: `${a.tint}1f`, color: a.tint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {a.ic}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>{a.l}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{a.s}</div>
              </div>
              <Icon d="m9 6 6 6-6 6" size={16} style={{ color: EYESPAY.textDim }} />
            </div>
          ))}
        </div>

        <div style={{ position: 'relative', marginTop: 24, paddingBottom: 'max(40px, calc(env(safe-area-inset-bottom, 0px) + 30px))' }}>
          <div
            onClick={handleDashboard}
            style={{
              padding: '14px', borderRadius: 16, background: '#fff', color: '#06231a',
              textAlign: 'center', fontWeight: 800, fontSize: 14,
              boxShadow: '0 16px 32px rgba(255,255,255,0.18)', cursor: 'pointer',
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            Voir mon dashboard
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Composant principal ───────────────────────────────────────
export default function DepositFlow({
  accent = EYESPAY.greenBright,
  onClose,
  onDepotDone,
  initialStep   = 1,
  initialAmount = '10000',
  initialSource = 'orange',
}) {
  const [step,    setStep]   = React.useState(initialStep)
  const [source,  setSource] = React.useState(initialSource)
  const [amount,  setAmount] = React.useState(initialAmount)
  const [loading, setLoading] = React.useState(false)
  const [error,   setError]  = React.useState('')

  const storedUser = React.useMemo(() => {
    try { return JSON.parse(localStorage.getItem('eyespay_user') ?? '{}') } catch { return {} }
  }, [])
  const firstName = storedUser.firstName || 'toi'

  const methodMap = { orange: 'ORANGE_MONEY', wave: 'WAVE' }

  const handleConfirm = async () => {
    setLoading(true)
    setError('')
    const num = parseInt(amount) || 0

    try {
      const { walletId } = getSession()
      if (!walletId) throw new Error('Session expirée')

      setStep(4) // écran de traitement

      const res = await api.initierDepot(walletId, num, methodMap[source] || 'ORANGE_MONEY')

      // Sauvegarder pour vérification au retour
      localStorage.setItem('eyespay_pending_depot', JSON.stringify({
        orderId: res.orderId,
        amount: num,
        method: methodMap[source],
      }))

      // Redirection vers NabooPay
      window.location.href = res.checkout_url
    } catch (e) {
      setError(e.message || 'Erreur lors du dépôt')
      setLoading(false)
      setStep(3)
    }
  }

  const handleDone = () => {
    onDepotDone?.()
    onClose?.()
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9000,
      background: EYESPAY.bgDeep,
      fontFamily: 'Inter, system-ui, sans-serif',
      color: '#fff',
      display: 'flex', flexDirection: 'column',
      overflowX: 'hidden',
    }}>
      {/* Orbe de fond */}
      <div style={{
        position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)',
        width: 500, height: 500, borderRadius: '50%',
        background: `radial-gradient(circle, ${accent}18 0%, transparent 70%)`,
        filter: 'blur(40px)', pointerEvents: 'none',
      }} />

      {step === 1 && (
        <Step1
          accent={accent}
          selected={source}
          onSelect={setSource}
          onNext={() => setStep(2)}
          onClose={onClose}
        />
      )}
      {step === 2 && (
        <Step2
          accent={accent}
          amount={amount}
          source={source}
          onAmount={setAmount}
          onNext={() => setStep(3)}
          onBack={() => setStep(1)}
        />
      )}
      {step === 3 && (
        <Step3
          accent={accent}
          amount={amount}
          source={source}
          onConfirm={handleConfirm}
          loading={loading}
          onBack={() => setStep(2)}
        />
      )}
      {step === 4 && (
        <Step4 accent={accent} />
      )}
      {step === 5 && (
        <Step5
          accent={accent}
          amount={amount}
          storedName={firstName}
          onDone={handleDone}
        />
      )}

      {error && (
        <div style={{
          position: 'absolute', bottom: 'max(20px, env(safe-area-inset-bottom, 20px))',
          left: 16, right: 16, zIndex: 100,
          padding: '12px 16px', borderRadius: 14,
          background: 'rgba(251,113,133,0.14)', border: '1px solid rgba(251,113,133,0.30)',
          fontSize: 13, color: EYESPAY.rose, fontWeight: 700, textAlign: 'center',
        }}>
          {error}
        </div>
      )}
    </div>
  )
}
