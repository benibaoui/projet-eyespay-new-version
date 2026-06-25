import React from 'react'
import { EYESPAY, Icon, I } from '../../../shared/index.jsx'

// ─── Données ──────────────────────────────────────────────────
const OBJ_TEMPLATES = [
  { key: 'voyage',  emoji: '✈️', name: 'Voyage',  hue: 18,  suggest: 'Voyage à Dakar',     targetSuggest: 290000 },
  { key: 'maison',  emoji: '🏠', name: 'Maison',  hue: 195, suggest: 'Caution maison',      targetSuggest: 600000 },
  { key: 'voiture', emoji: '🚗', name: 'Voiture', hue: 230, suggest: 'Voiture neuve',       targetSuggest: 1500000 },
  { key: 'tech',    emoji: '💻', name: 'Tech',    hue: 270, suggest: 'MacBook Air',          targetSuggest: 850000 },
  { key: 'etudes',  emoji: '🎓', name: 'Études',  hue: 45,  suggest: 'Inscription école',   targetSuggest: 350000 },
  { key: 'cadeau',  emoji: '🎁', name: 'Cadeau',  hue: 340, suggest: 'Mariage soeur',       targetSuggest: 200000 },
]

function templateOf(key) { return OBJ_TEMPLATES.find(t => t.key === key) || OBJ_TEMPLATES[0] }

function fmt(n) {
  return n.toLocaleString('fr-FR')
}

const EMOJIS_BY_TEMPLATE = {
  voyage:  ['✈️', '🏖️', '🌴', '🗺️', '🎒', '📷', '🏝️', '🚂'],
  maison:  ['🏠', '🏡', '🏗️', '🔑', '🛋️', '🪟', '🚪', '🏘️'],
  voiture: ['🚗', '🏎️', '🚙', '⛽', '🔧', '🚘', '🛻', '🏁'],
  tech:    ['💻', '📱', '🖥️', '⌨️', '🖱️', '🎮', '📸', '🎧'],
  etudes:  ['🎓', '📚', '✏️', '🏫', '📝', '🎒', '🔬', '📐'],
  cadeau:  ['🎁', '💝', '💍', '🎊', '🎂', '🌸', '🎀', '💐'],
}

// ─── Cover thématique ─────────────────────────────────────────
function ObjCover({ templateKey, height = 220, dim = 0 }) {
  const t = templateOf(templateKey)
  const hue = t.hue
  const sunId = `sun-${hue}-${templateKey}`
  return (
    <div style={{ position: 'absolute', inset: 0, height, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(165deg, oklch(0.62 0.18 ${hue}) 0%, oklch(0.32 0.16 ${hue + 22}) 100%)` }} />
      <svg width="100%" height={height} viewBox={`0 0 390 ${height}`} preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id={sunId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.7" />
            <stop offset="60%" stopColor="#fff" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="290" cy="60" r="80" fill={`url(#${sunId})`} />
        {[0.45, 0.55, 0.66, 0.78].map((p, i) => (
          <path key={i} d={`M0 ${height * p} Q 195 ${height * (p - 0.02)} 390 ${height * p}`} fill="none" stroke="#fff" strokeWidth="0.6" opacity={0.12} />
        ))}
        {templateKey === 'voyage' && (
          <g opacity="0.8">
            <path d="M50 220 Q 52 170 56 130 Q 30 130 16 145 Q 36 135 48 145 Q 26 110 20 90 Q 38 105 50 130 Q 50 95 65 80 Q 60 110 55 130 Q 78 115 95 100 Q 80 125 65 140 Q 90 150 110 160 Q 80 150 60 150" fill="#000" opacity="0.55" />
            <path d="M50 220 Q 55 180 58 140" stroke="#000" strokeWidth="3" fill="none" opacity="0.7" />
          </g>
        )}
        {templateKey === 'maison' && (
          <g opacity="0.6">
            <path d={`M 80 ${height - 30} L 80 ${height - 110} L 160 ${height - 160} L 240 ${height - 110} L 240 ${height - 30} Z`} fill="#000" opacity="0.55" />
            <rect x="120" y={height - 80} width="30" height="50" fill="#000" opacity="0.7" />
            <rect x="180" y={height - 95} width="20" height="20" fill="#000" opacity="0.4" />
          </g>
        )}
        {templateKey === 'voiture' && (
          <g opacity="0.55">
            <rect x="40" y={height - 80} width="280" height="30" rx="14" fill="#000" opacity="0.6" />
            <path d={`M 70 ${height - 80} Q 130 ${height - 120} 200 ${height - 120} L 250 ${height - 80} Z`} fill="#000" opacity="0.6" />
            <circle cx="100" cy={height - 50} r="20" fill="#000" opacity="0.8" />
            <circle cx="280" cy={height - 50} r="20" fill="#000" opacity="0.8" />
          </g>
        )}
        {templateKey === 'tech' && (
          <g opacity="0.45">
            {[0, 1, 2, 3, 4].map(i => (
              <g key={i}>
                <line x1={50 + i * 70} y1="60" x2={50 + i * 70} y2={height - 40} stroke="#fff" strokeWidth="0.6" />
                <circle cx={50 + i * 70} cy={80 + i * 25} r="3" fill="#fff" />
              </g>
            ))}
            <rect x="120" y={height - 100} width="150" height="80" rx="6" fill="#000" opacity="0.6" />
            <rect x="125" y={height - 95} width="140" height="60" rx="3" fill="#fff" opacity="0.1" />
          </g>
        )}
        {templateKey === 'etudes' && (
          <g opacity="0.55">
            <path d={`M 80 ${height - 60} L 200 ${height - 100} L 320 ${height - 60} L 200 ${height - 30} Z`} fill="#000" opacity="0.6" />
            <line x1="200" y1={height - 100} x2="200" y2={height - 30} stroke="#000" strokeWidth="1.5" opacity="0.5" />
            <circle cx="200" cy={height - 100} r="8" fill="#000" opacity="0.7" />
          </g>
        )}
        {templateKey === 'cadeau' && (
          <g opacity="0.55">
            <rect x="140" y={height - 100} width="120" height="80" rx="6" fill="#000" opacity="0.6" />
            <rect x="190" y={height - 100} width="20" height="80" fill="#000" opacity="0.8" />
            <rect x="140" y={height - 65} width="120" height="6" fill="#000" opacity="0.8" />
          </g>
        )}
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 80, background: `linear-gradient(0deg, ${EYESPAY.bgDeep}, transparent)` }} />
      {dim > 0 && <div style={{ position: 'absolute', inset: 0, background: `rgba(0,0,0,${dim})` }} />}
    </div>
  )
}

// ─── Top bar ──────────────────────────────────────────────────
function TopBar({ step, total, onBack, title, accent }) {
  return (
    <div style={{ padding: 'calc(env(safe-area-inset-top, 14px) + 14px) 16px 0', position: 'relative', zIndex: 10, background: EYESPAY.bgDeep }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <button
          onClick={onBack}
          style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0, cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}
        >
          {step === 1 ? <Icon d="M18 6 6 18M6 6l12 12" size={16} stroke={2.4} /> : I.back}
        </button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, letterSpacing: 0.5, textTransform: 'uppercase' }}>Nouvel objectif</div>
          <div style={{ fontSize: 13, fontWeight: 800, color: '#fff', marginTop: 1 }}>{title}</div>
        </div>
        <span style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, fontFamily: 'JetBrains Mono, monospace' }}>{step}/{total}</span>
      </div>
      <div style={{ marginTop: 12, display: 'flex', gap: 4 }}>
        {Array.from({ length: total }, (_, i) => (
          <div key={i} style={{ flex: 1, height: 3, borderRadius: 999, background: i < step ? accent : 'rgba(255,255,255,0.10)', boxShadow: i < step ? `0 0 6px ${accent}88` : 'none', transition: 'background 0.3s' }} />
        ))}
      </div>
    </div>
  )
}

// ─── ÉTAPE 1 — Choix du template ─────────────────────────────
function Step1Templates({ accent, selected, onSelect, onContinue, onBack }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: EYESPAY.bgDeep }}>
      <TopBar step={1} total={5} onBack={onBack} title="Quel objectif ?" accent={accent} />

      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 100 }}>
        <div style={{ padding: '20px 16px 0' }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#fff', letterSpacing: -0.6, lineHeight: 1.2 }}>
            Pour quoi tu veux <span style={{ color: accent }}>épargner</span> ?
          </div>
          <div style={{ marginTop: 6, fontSize: 12.5, color: EYESPAY.textSoft, lineHeight: 1.5 }}>
            Choisis une catégorie ou crée la tienne. Tu pourras tout changer après.
          </div>
        </div>

        {/* Gallery 2 colonnes */}
        <div style={{ padding: '20px 16px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {OBJ_TEMPLATES.map(t => {
            const isSel = t.key === selected
            return (
              <div
                key={t.key}
                onClick={() => onSelect(t.key)}
                style={{
                  height: 150, borderRadius: 22, overflow: 'hidden', position: 'relative',
                  border: isSel ? `2px solid ${accent}` : '1px solid rgba(255,255,255,0.08)',
                  boxShadow: isSel ? `0 14px 30px ${accent}33, 0 0 0 4px ${accent}1a` : 'none',
                  transition: 'all 0.18s', cursor: 'pointer', WebkitTapHighlightColor: 'transparent',
                }}
              >
                <ObjCover templateKey={t.key} height={150} />
                <div style={{ position: 'absolute', inset: 0, padding: 12, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ width: 38, height: 38, borderRadius: 12, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{t.emoji}</div>
                    {isSel && (
                      <div style={{ width: 22, height: 22, borderRadius: '50%', background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 4px 10px ${accent}88` }}>
                        <Icon d="M5 12l4 4 10-10" size={11} stroke={3} />
                      </div>
                    )}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', textShadow: '0 1px 4px rgba(0,0,0,0.4)' }}>{t.name}</div>
                    <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.78)', marginTop: 1, textShadow: '0 1px 3px rgba(0,0,0,0.4)' }}>{t.suggest}</div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Objectif personnalisé */}
        <div style={{ padding: '10px 16px 0' }}>
          <div style={{ padding: '14px 16px', borderRadius: 18, background: 'rgba(255,255,255,0.04)', border: '1.5px dashed rgba(255,255,255,0.20)', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(255,255,255,0.08)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{I.plus}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Objectif personnalisé</div>
              <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, marginTop: 1 }}>Définis tout depuis zéro</div>
            </div>
            <Icon d="m9 6 6 6-6 6" size={15} style={{ color: EYESPAY.textDim }} />
          </div>
        </div>
      </div>

      {/* CTA fixe */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 16px calc(20px + env(safe-area-inset-bottom, 0px))', background: `linear-gradient(0deg, ${EYESPAY.bgDeep} 60%, transparent)` }}>
        <button
          onClick={onContinue}
          style={{ width: '100%', padding: '14px 16px', borderRadius: 16, background: accent, color: '#06231a', fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: `0 16px 32px ${accent}55`, border: 'none', cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}
        >
          Continuer avec « {templateOf(selected).name} » <Icon d="m9 6 6 6-6 6" size={15} stroke={2.6} />
        </button>
      </div>
    </div>
  )
}

// ─── ÉTAPE 2 — Personnaliser ──────────────────────────────────
function Step2Customize({ accent, templateKey, name, emoji, onNameChange, onEmojiChange, onContinue, onBack }) {
  const t = templateOf(templateKey)
  const emojis = EMOJIS_BY_TEMPLATE[templateKey] || EMOJIS_BY_TEMPLATE.voyage
  const inputRef = React.useRef(null)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: EYESPAY.bgDeep }}>
      <TopBar step={2} total={5} onBack={onBack} title="Personnaliser" accent={accent} />

      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 100 }}>
        {/* Aperçu live */}
        <div style={{ padding: '16px 16px 0' }}>
          <div style={{ height: 160, borderRadius: 22, overflow: 'hidden', position: 'relative', border: `1px solid ${accent}55`, boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
            <ObjCover templateKey={templateKey} height={160} dim={0.05} />
            <div style={{ position: 'absolute', inset: 0, padding: 16, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
              <div style={{ display: 'inline-flex', alignSelf: 'flex-start', width: 44, height: 44, borderRadius: 14, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{emoji}</div>
              <div style={{ marginTop: 10, fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: -0.5, textShadow: '0 2px 8px rgba(0,0,0,0.5)', minHeight: 30 }}>{name || t.suggest}</div>
            </div>
          </div>
        </div>

        {/* Nom */}
        <div style={{ padding: '20px 16px 0' }}>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 7 }}>Nom de l'objectif</div>
          <div
            style={{ padding: '14px 16px', borderRadius: 14, background: 'rgba(255,255,255,0.05)', border: `1.5px solid ${accent}88`, boxShadow: `0 0 0 4px ${accent}1a`, display: 'flex', alignItems: 'center', gap: 8, cursor: 'text' }}
            onClick={() => inputRef.current?.focus()}
          >
            <input
              ref={inputRef}
              value={name}
              onChange={e => onNameChange(e.target.value.slice(0, 40))}
              placeholder={t.suggest}
              maxLength={40}
              style={{ flex: 1, fontSize: 15, fontWeight: 700, color: '#fff', background: 'transparent', border: 'none', outline: 'none', caretColor: accent }}
            />
            <span style={{ fontSize: 10, color: EYESPAY.textMuted, fontFamily: 'JetBrains Mono, monospace', flexShrink: 0 }}>{name.length}/40</span>
          </div>
        </div>

        {/* Icône */}
        <div style={{ padding: '18px 16px 0' }}>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 9 }}>Icône</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 6 }}>
            {emojis.map(e => (
              <div
                key={e}
                onClick={() => onEmojiChange(e)}
                style={{ aspectRatio: '1 / 1', borderRadius: 12, background: e === emoji ? accent : 'rgba(255,255,255,0.05)', border: e === emoji ? 'none' : '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, boxShadow: e === emoji ? `0 6px 14px ${accent}55` : 'none', cursor: 'pointer', WebkitTapHighlightColor: 'transparent', transition: 'all 0.15s' }}
              >
                {e}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 16px calc(20px + env(safe-area-inset-bottom, 0px))', background: `linear-gradient(0deg, ${EYESPAY.bgDeep} 60%, transparent)` }}>
        <button
          onClick={onContinue}
          style={{ width: '100%', padding: '14px 16px', borderRadius: 16, background: accent, color: '#06231a', fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: `0 16px 32px ${accent}55`, border: 'none', cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}
        >
          Continuer <Icon d="m9 6 6 6-6 6" size={15} stroke={2.6} />
        </button>
      </div>
    </div>
  )
}

// ─── ÉTAPE 3 — Montant cible ──────────────────────────────────
const PRESETS_AMOUNT = [100000, 250000, 500000, 1000000]
const KEYPAD = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '000', '0', '⌫']

function Step3Amount({ accent, templateKey, name, amount, onAmountChange, onContinue, onBack }) {
  const t = templateOf(templateKey)

  function pressKey(k) {
    if (k === '⌫') {
      onAmountChange(a => {
        const s = String(a)
        const next = s.length <= 1 ? '0' : s.slice(0, -1)
        return parseInt(next, 10) || 0
      })
    } else if (k === '000') {
      onAmountChange(a => {
        const n = parseInt(String(a) + '000', 10)
        return n > 9999999 ? a : n
      })
    } else {
      onAmountChange(a => {
        const s = a === 0 ? k : String(a) + k
        const n = parseInt(s, 10)
        return n > 9999999 ? a : n
      })
    }
  }

  const weekly = amount > 0 ? Math.round(amount / 52) : 0
  const eur = amount > 0 ? Math.round(amount / 655.957) : 0

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: EYESPAY.bgDeep }}>
      <TopBar step={3} total={5} onBack={onBack} title="Combien ?" accent={accent} />

      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 20 }}>
        {/* Mini chip */}
        <div style={{ padding: '14px 16px 0', display: 'flex', justifyContent: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 12px 5px 5px', borderRadius: 999, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)' }}>
            <div style={{ width: 24, height: 24, borderRadius: 7, background: `linear-gradient(135deg, oklch(0.65 0.18 ${t.hue}), oklch(0.35 0.16 ${t.hue + 22}))`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>{t.emoji}</div>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{name || t.suggest}</span>
          </div>
        </div>

        {/* Gros montant */}
        <div style={{ padding: '28px 22px 0', textAlign: 'center', position: 'relative' }}>
          <div style={{ position: 'absolute', top: -40, left: '50%', transform: 'translateX(-50%)', width: 320, height: 320, borderRadius: '50%', background: `radial-gradient(circle, ${accent}26 0%, transparent 70%)`, filter: 'blur(30px)', pointerEvents: 'none' }} />
          <div style={{ position: 'relative', fontSize: 11, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}>Combien tu vises ?</div>
          <div style={{ marginTop: 10, display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 8, position: 'relative' }}>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 52, fontWeight: 800, color: '#fff', letterSpacing: -2.4, lineHeight: 0.9 }}>
              {amount > 0 ? fmt(amount) : '0'}
            </span>
            <span style={{ fontSize: 18, fontWeight: 700, color: EYESPAY.textSoft }}>F</span>
          </div>
          {amount > 0 && (
            <div style={{ marginTop: 12, fontSize: 11.5, color: EYESPAY.textSoft, position: 'relative' }}>
              ≈ <b style={{ color: '#fff' }}>{eur} €</b> · soit <b style={{ color: '#fff' }}>{fmt(weekly)} F / mois</b> sur 12 mois
            </div>
          )}
        </div>

        {/* Presets */}
        <div style={{ padding: '20px 14px 0', display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
          {PRESETS_AMOUNT.map(v => (
            <span
              key={v}
              onClick={() => onAmountChange(v)}
              style={{ padding: '7px 12px', borderRadius: 999, fontSize: 11.5, fontWeight: 800, background: v === amount ? '#fff' : 'rgba(255,255,255,0.05)', color: v === amount ? '#06231a' : '#fff', border: v === amount ? 'none' : '1px solid rgba(255,255,255,0.10)', cursor: 'pointer', WebkitTapHighlightColor: 'transparent', transition: 'all 0.15s' }}
            >
              {v >= 1000000 ? '1M F' : `${v / 1000}k F`}
            </span>
          ))}
        </div>

        {/* Clavier */}
        <div style={{ padding: '20px 24px 0', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {KEYPAD.map((k, i) => (
            <button
              key={i}
              onPointerDown={e => { e.preventDefault(); pressKey(k) }}
              style={{ aspectRatio: '1.8 / 1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: k === '⌫' ? 18 : 22, fontWeight: 700, color: '#fff', fontFamily: 'JetBrains Mono, monospace', borderRadius: 16, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.06)', cursor: 'pointer', WebkitTapHighlightColor: 'transparent', transition: 'background 0.1s', userSelect: 'none' }}
            >
              {k === '⌫' ? <Icon d="M21 19H8l-5-7 5-7h13zM12 9l6 6M18 9l-6 6" size={20} stroke={2} /> : k}
            </button>
          ))}
        </div>

        <div style={{ padding: '16px 16px 26px' }}>
          <button
            onClick={onContinue}
            disabled={amount < 1000}
            style={{ width: '100%', padding: '14px', borderRadius: 16, background: amount >= 1000 ? accent : 'rgba(255,255,255,0.08)', color: amount >= 1000 ? '#06231a' : EYESPAY.textMuted, fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: amount >= 1000 ? `0 16px 32px ${accent}55` : 'none', border: 'none', cursor: amount >= 1000 ? 'pointer' : 'default', WebkitTapHighlightColor: 'transparent', transition: 'all 0.2s' }}
          >
            Continuer <Icon d="m9 6 6 6-6 6" size={15} stroke={2.6} />
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── ÉTAPE 4 — Date limite ────────────────────────────────────
const DURATION_PRESETS = [
  { label: '3 mois',  weeks: 13 },
  { label: '6 mois',  weeks: 26 },
  { label: '1 an',    weeks: 52 },
  { label: '2 ans',   weeks: 104 },
]

function Step4Deadline({ accent, amount, durationWeeks, onDurationChange, onContinue, onBack }) {
  const weeklyRate = durationWeeks > 0 ? Math.round(amount / durationWeeks) : 0
  const targetDate = React.useMemo(() => {
    const d = new Date()
    d.setDate(d.getDate() + durationWeeks * 7)
    return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
  }, [durationWeeks])

  const calDays = React.useMemo(() => {
    const targetD = new Date()
    targetD.setDate(targetD.getDate() + durationWeeks * 7)
    const year = targetD.getFullYear()
    const month = targetD.getMonth()
    const firstDow = new Date(year, month, 1).getDay()
    const offset = (firstDow + 6) % 7 // lundi=0
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const monthName = targetD.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })
    return { offset, daysInMonth, selectedDay: targetD.getDate(), monthName }
  }, [durationWeeks])

  const gridCells = Array.from({ length: 35 }, (_, i) => {
    const d = i - calDays.offset + 1
    return d > 0 && d <= calDays.daysInMonth ? d : null
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: EYESPAY.bgDeep }}>
      <TopBar step={4} total={5} onBack={onBack} title="Quand ?" accent={accent} />

      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 100 }}>
        <div style={{ padding: '16px 16px 0', textAlign: 'center' }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#fff', letterSpacing: -0.6, lineHeight: 1.2 }}>
            Tu veux y arriver <span style={{ color: accent }}>quand</span> ?
          </div>
          <div style={{ marginTop: 6, fontSize: 12.5, color: EYESPAY.textSoft }}>On calcule le rythme d'épargne idéal pour toi.</div>
        </div>

        {/* Carte projection */}
        <div style={{ padding: '20px 16px 0' }}>
          <div style={{ padding: 18, borderRadius: 22, background: `linear-gradient(155deg, ${accent}22, rgba(255,255,255,0.03))`, border: `1px solid ${accent}55`, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -40, right: -40, width: 180, height: 180, borderRadius: '50%', background: `radial-gradient(circle, ${accent}44 0%, transparent 70%)`, filter: 'blur(15px)', pointerEvents: 'none' }} />
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontSize: 10, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7 }}>Date d'arrivée</div>
                <div style={{ marginTop: 4, fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: -0.6 }}>{targetDate}</div>
                <div style={{ marginTop: 4, fontSize: 11.5, color: EYESPAY.textSoft }}>Dans <b style={{ color: accent }}>{durationWeeks} semaines</b></div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.5 }}>Pour y arriver</div>
                <div style={{ marginTop: 2, fontFamily: 'JetBrains Mono, monospace', fontSize: 16, fontWeight: 800, color: '#fff' }}>{fmt(weeklyRate)} F</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>par semaine</div>
              </div>
            </div>
          </div>
        </div>

        {/* Presets durée */}
        <div style={{ padding: '18px 16px 0', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 7 }}>
          {DURATION_PRESETS.map(p => {
            const isSel = p.weeks === durationWeeks
            return (
              <div
                key={p.weeks}
                onClick={() => onDurationChange(p.weeks)}
                style={{ padding: '11px 6px', borderRadius: 14, background: isSel ? '#fff' : 'rgba(255,255,255,0.04)', color: isSel ? '#06231a' : '#fff', border: isSel ? 'none' : '1px solid rgba(255,255,255,0.08)', textAlign: 'center', boxShadow: isSel ? '0 8px 18px rgba(255,255,255,0.18)' : 'none', cursor: 'pointer', WebkitTapHighlightColor: 'transparent', transition: 'all 0.15s' }}
              >
                <div style={{ fontSize: 12.5, fontWeight: 800 }}>{p.label}</div>
                <div style={{ fontSize: 9.5, marginTop: 2, opacity: 0.65, fontWeight: 700 }}>~{fmt(Math.round(amount / p.weeks))} F/sem</div>
              </div>
            )
          })}
        </div>

        {/* Mini calendrier */}
        <div style={{ padding: '18px 16px 0' }}>
          <div style={{ padding: 14, borderRadius: 18, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <Icon d="m15 18-6-6 6-6" size={16} style={{ color: EYESPAY.textSoft }} />
              <div style={{ fontSize: 13, fontWeight: 800, color: '#fff', textTransform: 'capitalize' }}>{calDays.monthName}</div>
              <Icon d="m9 18 6-6-6-6" size={16} style={{ color: EYESPAY.textSoft }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 4 }}>
              {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
                <div key={i} style={{ fontSize: 9, fontWeight: 700, color: EYESPAY.textMuted, textAlign: 'center', padding: 4 }}>{d}</div>
              ))}
              {gridCells.map((d, i) => {
                const isSel = d === calDays.selectedDay
                return (
                  <div key={i} style={{ aspectRatio: '1 / 1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: isSel ? 800 : 600, color: isSel ? '#06231a' : (d ? '#fff' : EYESPAY.textDim), background: isSel ? accent : 'transparent', borderRadius: '50%', boxShadow: isSel ? `0 4px 10px ${accent}66` : 'none' }}>
                    {d || ''}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 16px calc(20px + env(safe-area-inset-bottom, 0px))', background: `linear-gradient(0deg, ${EYESPAY.bgDeep} 60%, transparent)` }}>
        <button
          onClick={onContinue}
          style={{ width: '100%', padding: '14px', borderRadius: 16, background: accent, color: '#06231a', fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: `0 16px 32px ${accent}55`, border: 'none', cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}
        >
          Continuer <Icon d="m9 6 6 6-6 6" size={15} stroke={2.6} />
        </button>
      </div>
    </div>
  )
}

// ─── ÉTAPE 5 — Plan d'épargne ─────────────────────────────────
const FREQ_OPTIONS = [
  { key: 'weekly',  label: 'Chaque semaine' },
  { key: 'monthly', label: 'Chaque mois' },
  { key: 'manual',  label: 'Manuel' },
]

function Step5Plan({ accent, amount, durationWeeks, frequency, onFrequencyChange, sourcePocket, onSourcePocketChange, sourceRoundup, onSourceRoundupChange, locked, onLockedChange, onContinue, onBack }) {
  const weeklyRate = durationWeeks > 0 ? Math.round(amount / durationWeeks) : 0
  const monthlyRate = durationWeeks > 0 ? Math.round(amount / (durationWeeks / 4.33)) : 0

  const freqLabel = { weekly: `${fmt(weeklyRate)} F`, monthly: `${fmt(monthlyRate)} F`, manual: 'Quand tu veux' }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: EYESPAY.bgDeep }}>
      <TopBar step={5} total={5} onBack={onBack} title="Plan d'épargne" accent={accent} />

      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 100 }}>
        <div style={{ padding: '16px 16px 0', textAlign: 'center' }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#fff', letterSpacing: -0.6, lineHeight: 1.2 }}>
            Comment tu veux <span style={{ color: accent }}>épargner</span> ?
          </div>
        </div>

        {/* Fréquence */}
        <div style={{ padding: '20px 16px 0' }}>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 9 }}>Versement auto</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 7 }}>
            {FREQ_OPTIONS.map(f => {
              const isSel = f.key === frequency
              return (
                <div
                  key={f.key}
                  onClick={() => onFrequencyChange(f.key)}
                  style={{ padding: '12px 6px', borderRadius: 14, background: isSel ? `${accent}1a` : 'rgba(255,255,255,0.04)', border: isSel ? `1.5px solid ${accent}` : '1px solid rgba(255,255,255,0.06)', textAlign: 'center', boxShadow: isSel ? `0 0 0 4px ${accent}1a` : 'none', cursor: 'pointer', WebkitTapHighlightColor: 'transparent', transition: 'all 0.15s' }}
                >
                  <div style={{ fontSize: 11.5, fontWeight: 800, color: isSel ? accent : '#fff' }}>{f.label}</div>
                  <div style={{ fontSize: 13, fontWeight: 800, color: '#fff', marginTop: 4, fontFamily: 'JetBrains Mono, monospace' }}>{freqLabel[f.key]}</div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Sources */}
        <div style={{ padding: '20px 16px 0' }}>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 9 }}>Source des versements</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {/* Portefeuille */}
            <div style={{ padding: '12px 13px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: `${accent}1f`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon d="M2 7h20v13H2zM2 7l4-4h12l4 4M8 13h2" size={18} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Portefeuille Eyespay</div>
                <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, marginTop: 1 }}>Depuis ton solde disponible</div>
              </div>
              <div
                onClick={() => onSourcePocketChange(!sourcePocket)}
                style={{ width: 46, height: 28, borderRadius: 999, background: sourcePocket ? accent : 'rgba(255,255,255,0.10)', position: 'relative', transition: 'background 0.2s', flexShrink: 0, cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}
              >
                <div style={{ position: 'absolute', top: 2, left: sourcePocket ? 20 : 2, width: 24, height: 24, borderRadius: '50%', background: '#fff', boxShadow: '0 2px 6px rgba(0,0,0,0.3)', transition: 'left 0.2s' }} />
              </div>
            </div>
            {/* Round-up */}
            <div style={{ padding: '12px 13px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: `${EYESPAY.yellow}1f`, color: EYESPAY.yellow, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{I.zap}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Round-up (arrondi)</div>
                <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, marginTop: 1 }}>Arrondit chaque dépense</div>
              </div>
              <div
                onClick={() => onSourceRoundupChange(!sourceRoundup)}
                style={{ width: 46, height: 28, borderRadius: 999, background: sourceRoundup ? accent : 'rgba(255,255,255,0.10)', position: 'relative', transition: 'background 0.2s', flexShrink: 0, cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}
              >
                <div style={{ position: 'absolute', top: 2, left: sourceRoundup ? 20 : 2, width: 24, height: 24, borderRadius: '50%', background: '#fff', boxShadow: '0 2px 6px rgba(0,0,0,0.3)', transition: 'left 0.2s' }} />
              </div>
            </div>
          </div>
        </div>

        {/* Coffre verrouillé */}
        <div style={{ padding: '20px 16px 0' }}>
          <div
            onClick={() => onLockedChange(!locked)}
            style={{ padding: '14px', borderRadius: 16, background: locked ? `linear-gradient(135deg, ${accent}1a, rgba(255,255,255,0.02))` : 'rgba(255,255,255,0.03)', border: locked ? `1px solid ${accent}33` : '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', WebkitTapHighlightColor: 'transparent', transition: 'all 0.2s' }}
          >
            <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" size={22} style={{ color: locked ? accent : EYESPAY.textMuted, flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Coffre verrouillé</div>
              <div style={{ fontSize: 10.5, color: EYESPAY.textSoft, marginTop: 1, lineHeight: 1.4 }}>L'argent reste bloqué jusqu'à la date d'objectif (déblocage anticipé 24h).</div>
            </div>
            <div style={{ width: 46, height: 28, borderRadius: 999, background: locked ? accent : 'rgba(255,255,255,0.10)', position: 'relative', transition: 'background 0.2s', flexShrink: 0 }}>
              <div style={{ position: 'absolute', top: 2, left: locked ? 20 : 2, width: 24, height: 24, borderRadius: '50%', background: '#fff', boxShadow: '0 2px 6px rgba(0,0,0,0.3)', transition: 'left 0.2s' }} />
            </div>
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 16px calc(20px + env(safe-area-inset-bottom, 0px))', background: `linear-gradient(0deg, ${EYESPAY.bgDeep} 60%, transparent)` }}>
        <button
          onClick={onContinue}
          style={{ width: '100%', padding: '14px', borderRadius: 16, background: accent, color: '#06231a', fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: `0 16px 32px ${accent}55`, border: 'none', cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}
        >
          Lancer mon objectif <Icon d="m9 6 6 6-6 6" size={15} stroke={2.6} />
        </button>
      </div>
    </div>
  )
}

// ─── ÉTAPE 6 — Succès ────────────────────────────────────────
function Step6Success({ accent, templateKey, name, amount, durationWeeks, frequency, locked, onDone }) {
  const t = templateOf(templateKey)
  const weeklyRate = Math.round(amount / durationWeeks)
  const monthlyRate = Math.round(amount / (durationWeeks / 4.33))
  const targetDate = React.useMemo(() => {
    const d = new Date()
    d.setDate(d.getDate() + durationWeeks * 7)
    return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
  }, [durationWeeks])

  const freqLabel = { weekly: `${fmt(weeklyRate)} F / sem.`, monthly: `${fmt(monthlyRate)} F / mois`, manual: 'Quand tu veux' }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: EYESPAY.bgDeep }}>
      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 110 }}>
        {/* Cover + check */}
        <div style={{ position: 'relative', height: 380 }}>
          <ObjCover templateKey={templateKey} height={380} dim={0.1} />

          {/* Confettis */}
          <svg width="100%" height="380" viewBox="0 0 390 380" style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}>
            {[...Array(28)].map((_, i) => {
              const x = (i * 53 + 17) % 380
              const y = 30 + ((i * 91) % 360)
              const c = ['#fff', accent, EYESPAY.yellow, '#ff9b87', '#a78bfa'][i % 5]
              const r = i % 5 === 0 ? 4 : 2
              return <circle key={i} cx={x} cy={y} r={r} fill={c} opacity={0.7 + (i % 3) * 0.1} />
            })}
          </svg>

          {/* Big check badge */}
          <div style={{ position: 'absolute', left: '50%', top: 90, transform: 'translateX(-50%)' }}>
            <div style={{ width: 96, height: 96, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 22px 60px ${accent}88` }}>
              <Icon d="M5 12l4 4 10-10" size={48} stroke={3.2} style={{ color: accent }} />
            </div>
          </div>

          <div style={{ position: 'absolute', left: 22, right: 22, bottom: 28, textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.9)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>C'est parti</div>
            <div style={{ marginTop: 6, fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: -0.6, lineHeight: 1.1, textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>{name || t.suggest} est lancé 🎉</div>
          </div>
        </div>

        {/* Récap */}
        <div style={{ padding: '20px 16px 0' }}>
          <div style={{ padding: 14, borderRadius: 18, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
            {[
              { l: 'Objectif', v: `${fmt(amount)} F`, mono: true },
              { l: 'Date d\'arrivée', v: targetDate, mono: false },
              { l: 'Versement auto', v: freqLabel[frequency], mono: true },
              { l: 'Sources', v: 'Portefeuille + Round-up', mono: false },
              { l: 'Coffre verrouillé', v: locked ? '✓ Activé' : '✗ Désactivé', tint: locked ? accent : EYESPAY.textMuted },
            ].map((r, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderTop: i > 0 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
                <span style={{ fontSize: 12, color: EYESPAY.textMuted, fontWeight: 600 }}>{r.l}</span>
                <span style={{ fontSize: 13, color: r.tint || '#fff', fontWeight: 800, fontFamily: r.mono ? 'JetBrains Mono, monospace' : 'inherit' }}>{r.v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Premiers pas */}
        <div style={{ padding: '14px 16px 0' }}>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 8 }}>Premiers pas</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            {[
              { ic: I.plus, l: 'Faire le 1er versement', s: 'Démarrer fort · facultatif', tint: accent },
              { ic: I.users, l: 'Inviter un proche', s: 'Pour épargner ensemble', tint: EYESPAY.yellow },
            ].map((a, i) => (
              <div key={i} style={{ padding: '11px 13px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 11, cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}>
                <div style={{ width: 36, height: 36, borderRadius: 11, background: `${a.tint}1f`, color: a.tint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{a.ic}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 800, color: '#fff' }}>{a.l}</div>
                  <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{a.s}</div>
                </div>
                <Icon d="m9 6 6 6-6 6" size={14} style={{ color: EYESPAY.textDim }} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 16px calc(20px + env(safe-area-inset-bottom, 0px))', background: `linear-gradient(0deg, ${EYESPAY.bgDeep} 60%, transparent)` }}>
        <button
          onClick={onDone}
          style={{ width: '100%', padding: '14px', borderRadius: 16, background: '#fff', color: '#06231a', fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: '0 16px 32px rgba(255,255,255,0.2)', border: 'none', cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}
        >
          Voir mon objectif <Icon d="m9 6 6 6-6 6" size={15} stroke={2.6} />
        </button>
      </div>
    </div>
  )
}

// ─── Composant principal ObjectifFlow ─────────────────────────
export default function ObjectifFlow({ accent = EYESPAY.greenBright, onClose, onDone }) {
  const [step, setStep] = React.useState(1)

  // Données du flow
  const [templateKey, setTemplateKey] = React.useState('voyage')
  const [name, setName] = React.useState('')
  const [emoji, setEmoji] = React.useState('✈️')
  const [amount, setAmount] = React.useState(0)
  const [durationWeeks, setDurationWeeks] = React.useState(52)
  const [frequency, setFrequency] = React.useState('weekly')
  const [sourcePocket, setSourcePocket] = React.useState(true)
  const [sourceRoundup, setSourceRoundup] = React.useState(true)
  const [locked, setLocked] = React.useState(true)

  // Quand on change de template, on remet emoji et name par défaut
  function selectTemplate(key) {
    const t = templateOf(key)
    setTemplateKey(key)
    const emojis = EMOJIS_BY_TEMPLATE[key] || []
    setEmoji(emojis[0] || t.emoji)
    setName('')
    setAmount(t.targetSuggest)
  }

  function goBack() {
    if (step === 1) { onClose?.(); return }
    setStep(s => s - 1)
  }

  const defaultEmoji = EMOJIS_BY_TEMPLATE[templateKey]?.[0] || templateOf(templateKey).emoji

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9100,
      background: EYESPAY.bgDeep,
      display: 'flex', flexDirection: 'column',
      overscrollBehavior: 'contain',
      touchAction: 'pan-y',
    }}>
      {step === 1 && (
        <Step1Templates
          accent={accent}
          selected={templateKey}
          onSelect={selectTemplate}
          onContinue={() => setStep(2)}
          onBack={goBack}
        />
      )}
      {step === 2 && (
        <Step2Customize
          accent={accent}
          templateKey={templateKey}
          name={name}
          emoji={emoji || defaultEmoji}
          onNameChange={setName}
          onEmojiChange={setEmoji}
          onContinue={() => setStep(3)}
          onBack={goBack}
        />
      )}
      {step === 3 && (
        <Step3Amount
          accent={accent}
          templateKey={templateKey}
          name={name}
          amount={amount}
          onAmountChange={setAmount}
          onContinue={() => setStep(4)}
          onBack={goBack}
        />
      )}
      {step === 4 && (
        <Step4Deadline
          accent={accent}
          amount={amount}
          durationWeeks={durationWeeks}
          onDurationChange={setDurationWeeks}
          onContinue={() => setStep(5)}
          onBack={goBack}
        />
      )}
      {step === 5 && (
        <Step5Plan
          accent={accent}
          amount={amount}
          durationWeeks={durationWeeks}
          frequency={frequency}
          onFrequencyChange={setFrequency}
          sourcePocket={sourcePocket}
          onSourcePocketChange={setSourcePocket}
          sourceRoundup={sourceRoundup}
          onSourceRoundupChange={setSourceRoundup}
          locked={locked}
          onLockedChange={setLocked}
          onContinue={() => setStep(6)}
          onBack={goBack}
        />
      )}
      {step === 6 && (
        <Step6Success
          accent={accent}
          templateKey={templateKey}
          name={name}
          amount={amount}
          durationWeeks={durationWeeks}
          frequency={frequency}
          locked={locked}
          onDone={() => { onDone?.(); onClose?.() }}
        />
      )}
    </div>
  )
}
