import React from 'react'
import { EYESPAY, Icon, I, Avatar } from '../../shared/index.jsx'
import { api, getSession } from '../../services/api.js'

const G = EYESPAY.greenBright

// ── Primitives ────────────────────────────────────────────────

function Label({ children }) {
  return (
    <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 8 }}>
      {children}
    </div>
  )
}

function FieldBox({ label, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <Label>{label}</Label>}
      <div style={{ padding: '12px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
        {children}
      </div>
    </div>
  )
}

function Seg({ options, value, onChange }) {
  return (
    <div style={{ display: 'flex', padding: 4, borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', marginBottom: 14 }}>
      {options.map(o => (
        <div key={o.id} onClick={() => onChange(o.id)} style={{
          flex: 1, padding: '9px 4px', borderRadius: 10,
          background: value === o.id ? `linear-gradient(135deg, ${G}, ${EYESPAY.greenMid})` : 'transparent',
          color: value === o.id ? '#06231a' : EYESPAY.textSoft,
          textAlign: 'center', cursor: 'pointer',
          fontSize: 14, fontWeight: 800, whiteSpace: 'nowrap',
          transition: 'all 0.18s',
          boxShadow: value === o.id ? `0 4px 10px ${G}44` : 'none',
        }}>{o.l}</div>
      ))}
    </div>
  )
}

function Toggle({ icon, label, sub, value, onChange }) {
  return (
    <div onClick={() => onChange(!value)} style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '13px 14px', borderRadius: 14,
      background: value ? `${G}10` : 'rgba(255,255,255,0.04)',
      border: value ? `1px solid ${G}40` : '1px solid rgba(255,255,255,0.06)',
      marginBottom: 8, cursor: 'pointer', transition: 'all 0.18s',
    }}>
      <div style={{
        width: 32, height: 32, borderRadius: 10,
        background: value ? `${G}26` : 'rgba(255,255,255,0.06)',
        color: value ? G : EYESPAY.textSoft,
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        transition: 'all 0.18s',
      }}>{icon}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{label}</div>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{sub}</div>
      </div>
      <div style={{ width: 38, height: 22, borderRadius: 999, position: 'relative', background: value ? G : 'rgba(255,255,255,0.10)', transition: 'background 0.2s', flexShrink: 0 }}>
        <div style={{ position: 'absolute', top: 2, left: value ? 18 : 2, width: 18, height: 18, borderRadius: '50%', background: '#fff', transition: 'left 0.2s', boxShadow: '0 2px 4px rgba(0,0,0,0.25)' }} />
      </div>
    </div>
  )
}

function StepHeader({ step, total, title, subtitle, onBack }) {
  return (
    <div style={{ position: 'sticky', top: 0, zIndex: 6, background: 'rgba(4,8,6,0.96)', backdropFilter: 'blur(20px) saturate(160%)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ padding: 'calc(env(safe-area-inset-top,44px) + 10px) 14px 12px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div onClick={onBack} style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', cursor: 'pointer', flexShrink: 0,
        }}>{I.back}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            Étape {step} sur {total}
          </div>
          <div style={{ fontSize: 15, fontWeight: 800, color: '#fff' }}>{title}</div>
          {subtitle && <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{subtitle}</div>}
        </div>
        <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
          {Array.from({ length: total }, (_, i) => (
            <div key={i} style={{
              width: i + 1 === step ? 18 : 6, height: 6, borderRadius: 999,
              background: i + 1 <= step ? G : 'rgba(255,255,255,0.15)',
              transition: 'all 0.3s',
            }} />
          ))}
        </div>
      </div>
      <div style={{ height: 2, background: 'rgba(255,255,255,0.06)' }}>
        <div style={{
          width: `${(step / total) * 100}%`, height: '100%',
          background: `linear-gradient(90deg, ${G}, ${EYESPAY.greenLime})`,
          boxShadow: `0 0 6px ${G}66`,
          transition: 'width 0.4s cubic-bezier(0.34,1.56,0.64,1)',
        }} />
      </div>
    </div>
  )
}

function NextBtn({ onPress, label = 'Continuer →', disabled = false, secondary, onSecondary }) {
  return (
    <div style={{ padding: '16px 16px 30px', display: 'flex', gap: 8 }}>
      {secondary && (
        <div onClick={onSecondary} style={{
          flex: 1, padding: '14px 0', borderRadius: 999,
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
          textAlign: 'center', fontSize: 14, fontWeight: 700, color: '#fff', cursor: 'pointer',
        }}>{secondary}</div>
      )}
      <div onClick={disabled ? undefined : onPress} style={{
        flex: secondary ? 1.5 : 1, padding: '14px 0', borderRadius: 999,
        background: disabled ? 'rgba(255,255,255,0.08)' : `linear-gradient(135deg, ${G}, ${EYESPAY.greenMid})`,
        boxShadow: disabled ? 'none' : `0 10px 24px ${G}44, inset 0 1px 0 rgba(255,255,255,0.3)`,
        textAlign: 'center', fontSize: 14, fontWeight: 800,
        color: disabled ? EYESPAY.textDim : '#06231a',
        letterSpacing: 0.3, cursor: disabled ? 'default' : 'pointer',
        transition: 'all 0.2s',
      }}>{label}</div>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════
// STEP 1 · Identité
// ══════════════════════════════════════════════════════════════
const EMOJIS = ['👨‍👩‍👧‍👦','💼','🏘️','🎓','🚗','✈️','🎉','🌟','💪','🤝','🏦','🛒','📱','🎯','🌍','💡']
const TYPES = [
  { id: 'famille',  l: 'Famille',  icon: '👨‍👩‍👧‍👦' },
  { id: 'bureau',   l: 'Bureau',   icon: '💼' },
  { id: 'amis',     l: 'Amis',     icon: '🤝' },
  { id: 'quartier', l: 'Quartier', icon: '🏘️' },
  { id: 'voyage',   l: 'Voyage',   icon: '✈️' },
  { id: 'epargne',  l: 'Épargne',  icon: '🏦' },
]

function Step1({ d, u, onNext, onBack }) {
  const canNext = d.name.trim().length >= 2
  const typeLabel = TYPES.find(t => t.id === d.type)?.l || 'Tontine'

  return (
    <div style={{ background: EYESPAY.bgDeep, minHeight: '100%', color: '#fff' }}>
      <StepHeader step={1} total={5} title="Identité" subtitle="Donne un nom et un thème à ta tontine" onBack={onBack} />
      <div style={{ padding: '20px 16px 0' }}>

        {/* Live preview card */}
        <div style={{
          marginBottom: 20, padding: 16, borderRadius: 22,
          background: `linear-gradient(135deg, ${G}18, rgba(74,222,128,0.03))`,
          border: `1px solid ${G}35`,
          display: 'flex', alignItems: 'center', gap: 14,
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', top: -40, right: -40, width: 130, height: 130, borderRadius: '50%', background: `radial-gradient(circle, ${G}22 0%, transparent 70%)` }} />
          <div style={{
            width: 64, height: 64, borderRadius: 20,
            background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 34, lineHeight: 1, flexShrink: 0,
            boxShadow: '0 8px 20px rgba(0,0,0,0.30)',
          }}>{d.emoji}</div>
          <div style={{ flex: 1, minWidth: 0, position: 'relative' }}>
            <div style={{ fontSize: 10, color: G, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.6 }}>Aperçu</div>
            <div style={{ fontSize: 19, fontWeight: 800, color: '#fff', letterSpacing: -0.5, marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {d.name || 'Sans nom'}
            </div>
            <div style={{ fontSize: 14, color: EYESPAY.textMuted, marginTop: 2 }}>{typeLabel} · nouvelle</div>
          </div>
        </div>

        <FieldBox label="Nom de la tontine">
          <input
            value={d.name}
            onChange={e => u({ name: e.target.value })}
            placeholder="Ex. Famille Koné, Bureau, Voyage Dakar…"
            maxLength={40}
            style={{ width: '100%', background: 'transparent', border: 0, outline: 'none', color: '#fff', fontSize: 14, fontWeight: 600, fontFamily: 'Inter' }}
          />
        </FieldBox>

        {/* Emoji grid */}
        <div style={{ marginBottom: 14 }}>
          <Label>Symbole</Label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 8 }}>
            {EMOJIS.map(e => (
              <div key={e} onClick={() => u({ emoji: e })} style={{
                aspectRatio: '1', borderRadius: 12,
                background: d.emoji === e ? `${G}22` : 'rgba(255,255,255,0.04)',
                border: d.emoji === e ? `1.5px solid ${G}` : '1px solid rgba(255,255,255,0.07)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20, cursor: 'pointer',
                boxShadow: d.emoji === e ? `0 4px 12px ${G}33` : 'none',
                transition: 'all 0.15s',
              }}>{e}</div>
            ))}
          </div>
        </div>

        {/* Type chips */}
        <div style={{ marginBottom: 14 }}>
          <Label>Type de tontine</Label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {TYPES.map(t => (
              <div key={t.id} onClick={() => u({ type: t.id })} style={{
                padding: '8px 14px', borderRadius: 999,
                background: d.type === t.id ? `${G}22` : 'rgba(255,255,255,0.04)',
                border: d.type === t.id ? `1.5px solid ${G}` : '1px solid rgba(255,255,255,0.08)',
                color: d.type === t.id ? '#fff' : EYESPAY.textSoft,
                fontSize: 14, fontWeight: 700, cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 6,
                transition: 'all 0.15s',
                boxShadow: d.type === t.id ? `0 4px 10px ${G}22` : 'none',
              }}>
                <span>{t.icon}</span><span>{t.l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <NextBtn onPress={onNext} label="Continuer →" disabled={!canNext} />
    </div>
  )
}

// ══════════════════════════════════════════════════════════════
// STEP 2 · Cotisation
// ══════════════════════════════════════════════════════════════
const QUICK = [5000, 10000, 25000, 50000, 100000, 200000]
const FREQS = [{ id: 'weekly', l: 'Hebdo' }, { id: 'biweekly', l: '2 sem.' }, { id: 'monthly', l: 'Mensuel' }]
const FREQ_LABEL = { weekly: 'semaine', biweekly: '2 semaines', monthly: 'mois' }
const FREQ_SHORT = { weekly: 'sem.', biweekly: 'quin.', monthly: 'mois' }

function Step2({ d, u, onNext, onBack }) {
  const num = parseInt(d.cotis) || 0
  const pot = num * d.size

  return (
    <div style={{ background: EYESPAY.bgDeep, minHeight: '100%', color: '#fff' }}>
      <StepHeader step={2} total={5} title="Cotisation" subtitle="Montant, fréquence et nombre de membres" onBack={onBack} />
      <div style={{ padding: '20px 16px 0' }}>

        {/* Big amount */}
        <div style={{
          padding: '22px 18px 18px', borderRadius: 22, marginBottom: 14,
          background: 'rgba(255,255,255,0.04)', border: `1px solid ${G}33`,
          textAlign: 'center',
        }}>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            Montant par membre · par {FREQ_LABEL[d.freq]}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 10 }}>
            <input
              type="number"
              value={d.cotis}
              onChange={e => u({ cotis: e.target.value })}
              style={{
                background: 'transparent', border: 0, outline: 'none',
                color: '#fff', fontSize: 42, fontWeight: 800, fontFamily: 'Inter',
                letterSpacing: -1.5, textAlign: 'center',
                width: `${Math.max(3, String(num).length + 1)}ch`,
              }}
            />
            <span style={{ fontSize: 15, color: EYESPAY.textSoft, fontWeight: 700 }}>XOF</span>
          </div>
        </div>

        {/* Quick chips */}
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', marginLeft: -16, marginRight: -16, paddingLeft: 16, paddingRight: 16, marginBottom: 16 }}>
          {QUICK.map(q => (
            <div key={q} onClick={() => u({ cotis: String(q) })} style={{
              flexShrink: 0, padding: '7px 13px', borderRadius: 999,
              background: num === q ? `${G}22` : 'rgba(255,255,255,0.04)',
              border: num === q ? `1.5px solid ${G}66` : '1px solid rgba(255,255,255,0.08)',
              color: num === q ? '#fff' : EYESPAY.textSoft,
              fontSize: 14, fontWeight: 700, whiteSpace: 'nowrap', cursor: 'pointer',
              transition: 'all 0.15s',
            }}>{q >= 1000 ? `${q / 1000}k` : q} XOF</div>
          ))}
        </div>

        <Label>Fréquence</Label>
        <Seg options={FREQS} value={d.freq} onChange={v => u({ freq: v })} />

        <Label>Nombre de membres</Label>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 16,
          padding: '14px 18px', borderRadius: 16, marginBottom: 16,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
        }}>
          <div onClick={() => u({ size: Math.max(3, d.size - 1) })} style={{
            width: 40, height: 40, borderRadius: '50%',
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer', flexShrink: 0,
          }}><Icon d="M5 12h14" size={14} stroke={2.5} /></div>
          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ fontSize: 30, fontWeight: 800, color: '#fff', letterSpacing: -0.5, lineHeight: 1 }}>{d.size}</div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 3 }}>membres</div>
          </div>
          <div onClick={() => u({ size: Math.min(50, d.size + 1) })} style={{
            width: 40, height: 40, borderRadius: '50%',
            background: G, color: '#06231a',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0,
            boxShadow: `0 4px 12px ${G}44`,
          }}><Icon d="M12 5v14M5 12h14" size={14} stroke={2.5} /></div>
        </div>

        {/* Pot recap row */}
        <div style={{
          padding: '14px 16px', borderRadius: 16,
          background: `${G}10`, border: `1px solid ${G}33`,
          display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
        }}>
          {[
            { l: 'Cagnotte / cycle', v: `${pot.toLocaleString('fr-FR').replace(/ /g, ' ')} XOF`, c: '#fff' },
            { l: 'Durée totale',     v: `${d.size} ${FREQ_SHORT[d.freq]}`, c: G },
            { l: 'Tu recevras',      v: `${pot.toLocaleString('fr-FR').replace(/ /g, ' ')} XOF`, c: G },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: 'center', padding: '4px 8px', borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.08)' : 'none' }}>
              <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.4 }}>{s.l}</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: s.c, marginTop: 3, whiteSpace: 'nowrap' }}>{s.v}</div>
            </div>
          ))}
        </div>
      </div>
      <NextBtn onPress={onNext} label="Continuer →" disabled={num < 500} />
    </div>
  )
}

// ══════════════════════════════════════════════════════════════
// STEP 3 · Planification
// ══════════════════════════════════════════════════════════════
const MO = ['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc']
const MO_LONG = ['jan.','fév.','mars','avr.','mai','juin','juil.','août','sep.','oct.','nov.','déc.']
const PAY_DAYS = [1, 5, 10, 15, 20, 25, 28]

function Step3({ d, u, onNext, onBack }) {
  const now = new Date()
  const months = Array.from({ length: 12 }, (_, i) => {
    const total = now.getMonth() + i
    return { m: total % 12, y: now.getFullYear() + Math.floor(total / 12) }
  })
  const selM = d.startMonth ?? now.getMonth()
  const selY = d.startYear  ?? now.getFullYear()

  const cycles = Array.from({ length: Math.min(3, d.size) }, (_, i) => {
    const daysOffset = d.freq === 'weekly' ? i * 7 : d.freq === 'biweekly' ? i * 14 : i * 30
    const dt = new Date(selY, selM, (d.payDay || 1) + daysOffset)
    return dt.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
  })

  return (
    <div style={{ background: EYESPAY.bgDeep, minHeight: '100%', color: '#fff' }}>
      <StepHeader step={3} total={5} title="Planification" subtitle="Date de départ et jour de versement" onBack={onBack} />
      <div style={{ padding: '20px 16px 0' }}>

        {/* Month picker */}
        <div style={{ marginBottom: 18 }}>
          <Label>Mois de départ</Label>
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto', marginLeft: -16, marginRight: -16, paddingLeft: 16, paddingRight: 16, paddingBottom: 4 }}>
            {months.map(({ m, y }) => {
              const isSel = m === selM && y === selY
              return (
                <div key={`${y}-${m}`} onClick={() => u({ startMonth: m, startYear: y })} style={{
                  flexShrink: 0, padding: '10px 16px', borderRadius: 14,
                  background: isSel ? `linear-gradient(135deg, ${G}, ${EYESPAY.greenMid})` : 'rgba(255,255,255,0.04)',
                  border: isSel ? 'none' : '1px solid rgba(255,255,255,0.07)',
                  color: isSel ? '#06231a' : EYESPAY.textSoft,
                  cursor: 'pointer', textAlign: 'center',
                  boxShadow: isSel ? `0 6px 16px ${G}44` : 'none',
                  transition: 'all 0.15s',
                }}>
                  <div style={{ fontSize: 14, fontWeight: 800 }}>{MO[m]}</div>
                  <div style={{ fontSize: 9, fontWeight: 700, marginTop: 2, opacity: isSel ? 0.7 : 0.5 }}>{y}</div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Pay day */}
        <div style={{ marginBottom: 18 }}>
          <Label>Jour de versement</Label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {PAY_DAYS.map(day => (
              <div key={day} onClick={() => u({ payDay: day })} style={{
                width: 48, height: 48, borderRadius: 14,
                background: d.payDay === day ? `${G}22` : 'rgba(255,255,255,0.04)',
                border: d.payDay === day ? `1.5px solid ${G}` : '1px solid rgba(255,255,255,0.08)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: d.payDay === day ? '#fff' : EYESPAY.textSoft,
                fontSize: 14, fontWeight: 800, cursor: 'pointer',
                boxShadow: d.payDay === day ? `0 4px 10px ${G}33` : 'none',
                transition: 'all 0.15s',
              }}>{day}</div>
            ))}
            <div onClick={() => u({ payDay: 30 })} style={{
              padding: '0 14px', height: 48, borderRadius: 14,
              background: d.payDay === 30 ? `${G}22` : 'rgba(255,255,255,0.04)',
              border: d.payDay === 30 ? `1.5px solid ${G}` : '1px solid rgba(255,255,255,0.08)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: d.payDay === 30 ? '#fff' : EYESPAY.textSoft,
              fontSize: 14, fontWeight: 700, cursor: 'pointer', transition: 'all 0.15s',
            }}>Dernier jour</div>
          </div>
        </div>

        {/* Cycle preview */}
        <div style={{ marginBottom: 14 }}>
          <Label>Aperçu des premiers cycles</Label>
          <div style={{ borderRadius: 16, overflow: 'hidden', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
            {cycles.map((date, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 14px',
                borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.04)',
              }}>
                <div style={{
                  width: 30, height: 30, borderRadius: 10,
                  background: i === 0 ? G : 'rgba(255,255,255,0.06)',
                  color: i === 0 ? '#06231a' : EYESPAY.textSoft,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 14, fontWeight: 800, flexShrink: 0,
                }}>{i + 1}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Cycle {i + 1} · Versement</div>
                  <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{date}</div>
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: i === 0 ? G : EYESPAY.textSoft, whiteSpace: 'nowrap' }}>
                  {(parseInt(d.cotis) || 0).toLocaleString('fr-FR').replace(/ /g, ' ')} XOF
                </div>
              </div>
            ))}
            <div style={{ padding: '10px 14px', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.04)', fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600 }}>
              + {d.size - cycles.length} cycles suivants
            </div>
          </div>
        </div>
      </div>
      <NextBtn onPress={onNext} label="Continuer →" />
    </div>
  )
}

// ══════════════════════════════════════════════════════════════
// STEP 4 · Membres
// ══════════════════════════════════════════════════════════════
const SUGGESTIONS = [
  { n: 'Awa Bamba',       sub: 'Eyespay · 6 paiements partagés' },
  { n: "Yao N'Guessan",   sub: 'Eyespay · +221 05 12 34 56' },
  { n: 'Fatou Diallo',    sub: 'Eyespay · Tontine famille' },
  { n: 'Bilal Coulibaly', sub: '+221 07 99 88 77 66' },
  { n: 'Mariam Koné',     sub: 'Eyespay · +221 01 02 03 04' },
]

function Step4({ d, u, onNext, onBack }) {
  const [query, setQuery] = React.useState('')
  const invited = d.members || []
  const remaining = d.size - 1 - invited.length

  const add = (name) => {
    if (!invited.includes(name) && invited.length < d.size - 1)
      u({ members: [...invited, name] })
  }
  const remove = (name) => u({ members: invited.filter(m => m !== name) })

  const filtered = SUGGESTIONS.filter(s =>
    !invited.includes(s.n) && (!query || s.n.toLowerCase().includes(query.toLowerCase()))
  )

  return (
    <div style={{ background: EYESPAY.bgDeep, minHeight: '100%', color: '#fff' }}>
      <StepHeader step={4} total={5} title="Membres" subtitle={`Invite ${d.size - 1} personne${d.size > 2 ? 's' : ''} (toi inclus·e)`} onBack={onBack} />
      <div style={{ padding: '20px 16px 0' }}>

        {/* Search */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '11px 14px', borderRadius: 14, marginBottom: 14,
          background: 'rgba(255,255,255,0.04)', border: `1px solid ${G}33`,
        }}>
          <span style={{ color: G }}>{I.search}</span>
          <input value={query} onChange={e => setQuery(e.target.value)}
            placeholder="Nom, téléphone, contact Eyespay…"
            style={{ flex: 1, background: 'transparent', border: 0, outline: 'none', color: '#fff', fontSize: 14, fontFamily: 'Inter' }} />
          <div style={{
            width: 30, height: 30, borderRadius: 10, background: `${G}1f`, color: G,
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, cursor: 'pointer',
          }}>{I.qr}</div>
        </div>

        {/* Selected chips */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <Label>Sélectionnés</Label>
            <span style={{ fontSize: 14, color: invited.length >= d.size - 1 ? G : EYESPAY.textSoft, fontWeight: 700 }}>
              {invited.length + 1} / {d.size}
            </span>
          </div>
          <div style={{
            display: 'flex', gap: 8, flexWrap: 'wrap',
            padding: '12px 14px', borderRadius: 16,
            background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
          }}>
            {/* Self */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 10px 5px 4px', borderRadius: 999, background: `${G}26`, border: `1px solid ${G}55` }}>
              <Avatar name="Toi" size={26} ring={EYESPAY.bgDeep} />
              <span style={{ fontSize: 14, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap' }}>Toi</span>
              <span style={{ padding: '1px 5px', borderRadius: 999, background: G, color: '#06231a', fontSize: 8, fontWeight: 800 }}>ADMIN</span>
            </div>
            {/* Invited */}
            {invited.map(n => (
              <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '5px 8px 5px 4px', borderRadius: 999, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}>
                <Avatar name={n} size={26} ring={EYESPAY.bgDeep} />
                <span style={{ fontSize: 14, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap' }}>{n.split(' ')[0]}</span>
                <div onClick={() => remove(n)} style={{ width: 18, height: 18, borderRadius: '50%', background: 'rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: EYESPAY.textSoft, cursor: 'pointer' }}>
                  <Icon d="M6 6 18 18M18 6 6 18" size={9} />
                </div>
              </div>
            ))}
            {/* Empty slots */}
            {remaining > 0 && Array.from({ length: Math.min(remaining, 4) }, (_, i) => (
              <div key={i} style={{ width: 54, height: 36, borderRadius: 999, background: 'rgba(255,255,255,0.02)', border: '1.5px dashed rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: EYESPAY.textDim, fontSize: 16 }}>?</div>
            ))}
            {remaining > 4 && (
              <div style={{ height: 36, padding: '0 12px', borderRadius: 999, background: 'rgba(255,255,255,0.02)', border: '1.5px dashed rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', color: EYESPAY.textDim, fontSize: 10, fontWeight: 700, whiteSpace: 'nowrap' }}>
                +{remaining - 4} places
              </div>
            )}
          </div>
        </div>

        {/* Share link */}
        <div style={{
          padding: '12px 14px', borderRadius: 14, marginBottom: 14,
          background: `${G}0d`, border: `1px solid ${G}30`,
          display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer',
        }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: `${G}22`, color: G, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Icon d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" size={15} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Partager le lien d'invitation</div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>eyespay.app/invite/XXXX</div>
          </div>
          <span style={{ color: G }}>{I.chev}</span>
        </div>

        {/* Suggestions */}
        {filtered.length > 0 && (
          <div>
            <Label>Contacts suggérés</Label>
            <div style={{ borderRadius: 16, overflow: 'hidden', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
              {filtered.map((c, i) => (
                <div key={c.n} style={{
                  display: 'flex', alignItems: 'center', gap: 12,
                  padding: '11px 14px',
                  borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.04)',
                  opacity: invited.length >= d.size - 1 ? 0.4 : 1,
                }}>
                  <Avatar name={c.n} size={34} ring={EYESPAY.bgDeep} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.n}</div>
                    <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.sub}</div>
                  </div>
                  <div onClick={() => add(c.n)} style={{
                    width: 30, height: 30, borderRadius: '50%',
                    background: `${G}1a`, border: `1px solid ${G}55`, color: G,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, cursor: 'pointer',
                  }}><Icon d="M12 5v14M5 12h14" size={12} stroke={2.5} /></div>
                </div>
              ))}
            </div>
          </div>
        )}
        <div style={{ height: 16 }} />
      </div>
      <NextBtn onPress={onNext} label="Continuer →" secondary="Passer" onSecondary={onNext} />
    </div>
  )
}

// ══════════════════════════════════════════════════════════════
// STEP 5 · Règles
// ══════════════════════════════════════════════════════════════
function Step5({ d, u, onNext, onBack }) {
  return (
    <div style={{ background: EYESPAY.bgDeep, minHeight: '100%', color: '#fff' }}>
      <StepHeader step={5} total={5} title="Règles" subtitle="Sécurité, pénalités, automatismes" onBack={onBack} />
      <div style={{ padding: '20px 16px 0' }}>

        <Toggle
          icon={<Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z" size={14} />}
          label="Séquestre Eyespay"
          sub="Les fonds sont bloqués jusqu'au versement garanti"
          value={d.escrow} onChange={v => u({ escrow: v })}
        />
        <Toggle
          icon={<Icon d="M3 12h4l3-9 4 18 3-9h4" size={14} />}
          label="Prélèvement automatique"
          sub="Débite la cotisation à la date prévue automatiquement"
          value={d.autoDebit} onChange={v => u({ autoDebit: v })}
        />

        {/* Late penalty */}
        <div style={{ marginBottom: 14 }}>
          <Label>En cas de retard de paiement</Label>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {[
              { id: 'warning',   l: 'Avertissement', sub: 'Notification push + rappel SMS' },
              { id: 'penalty',   l: 'Pénalité 5%',   sub: 'Montant ajouté au pot collectif' },
              { id: 'exclusion', l: 'Exclusion',      sub: 'Après 2 retards consécutifs' },
            ].map(o => (
              <div key={o.id} onClick={() => u({ late: o.id })} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 14px', borderRadius: 14,
                background: d.late === o.id ? `${G}10` : 'rgba(255,255,255,0.04)',
                border: d.late === o.id ? `1px solid ${G}55` : '1px solid rgba(255,255,255,0.06)',
                cursor: 'pointer', transition: 'all 0.15s',
              }}>
                <div style={{
                  width: 20, height: 20, borderRadius: '50%',
                  background: d.late === o.id ? G : 'transparent',
                  border: d.late === o.id ? 'none' : '1.5px solid rgba(255,255,255,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#06231a', flexShrink: 0, transition: 'all 0.15s',
                }}>
                  {d.late === o.id && <Icon d="m5 12 5 5 9-12" size={10} stroke={3} />}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{o.l}</div>
                  <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{o.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Grace period */}
        <div style={{ marginBottom: 14 }}>
          <Label>Délai de grâce</Label>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '12px 14px', borderRadius: 14,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
          }}>
            <div onClick={() => u({ grace: Math.max(0, (d.grace ?? 2) - 1) })} style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
            }}><Icon d="M5 12h14" size={13} stroke={2.5} /></div>
            <div style={{ flex: 1, textAlign: 'center' }}>
              <span style={{ fontSize: 24, fontWeight: 800, color: '#fff' }}>{d.grace ?? 2}</span>
              <span style={{ fontSize: 14, color: EYESPAY.textMuted, marginLeft: 6 }}>jour{(d.grace ?? 2) !== 1 ? 's' : ''}</span>
            </div>
            <div onClick={() => u({ grace: Math.min(7, (d.grace ?? 2) + 1) })} style={{
              width: 36, height: 36, borderRadius: '50%',
              background: G, color: '#06231a',
              display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
              boxShadow: `0 4px 10px ${G}44`,
            }}><Icon d="M12 5v14M5 12h14" size={13} stroke={2.5} /></div>
          </div>
        </div>

        {/* Convention */}
        <div style={{
          padding: '13px 14px', borderRadius: 14, marginBottom: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer',
        }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: `${G}1f`, color: G, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Icon d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M9 13h6M9 17h4" size={14} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Convention de tontine</div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>Document légal signé par chaque membre</div>
          </div>
          <span style={{ color: EYESPAY.textDim }}>{I.chev}</span>
        </div>
      </div>
      <NextBtn onPress={onNext} label="Voir le récapitulatif →" />
    </div>
  )
}

// ══════════════════════════════════════════════════════════════
// RÉCAP
// ══════════════════════════════════════════════════════════════
function Recap({ d, onBack, onCreate, creating = false, error = null }) {
  const num = parseInt(d.cotis) || 0
  const pot = num * d.size
  const freqLabel = FREQ_LABEL[d.freq] || 'mois'
  const mLabel = d.startMonth != null ? `${MO_LONG[d.startMonth]} ${d.startYear}` : 'à définir'
  const lateLabel = { warning: 'Avertissement', penalty: 'Pénalité 5%', exclusion: 'Exclusion' }[d.late] || 'Avertissement'

  return (
    <div style={{ background: EYESPAY.bgDeep, minHeight: '100%', color: '#fff' }}>
      <div style={{
        position: 'sticky', top: 0, zIndex: 6,
        background: 'rgba(4,8,6,0.96)', backdropFilter: 'blur(20px) saturate(160%)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        padding: 'calc(env(safe-area-inset-top,44px) + 10px) 14px 12px',
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div onClick={onBack} style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer',
        }}>{I.back}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>Récapitulatif</div>
          <div style={{ fontSize: 15, fontWeight: 800, color: '#fff' }}>Vérification finale</div>
        </div>
        <div style={{ padding: '5px 11px', borderRadius: 999, background: `${G}1a`, color: G, fontSize: 10, fontWeight: 800 }}>Brouillon</div>
      </div>

      <div style={{ padding: '20px 16px 0' }}>
        {/* Main card */}
        <div style={{
          padding: '20px 18px', borderRadius: 24, marginBottom: 16,
          background: `linear-gradient(135deg, ${G}18, rgba(74,222,128,0.03))`,
          border: `1px solid ${G}40`,
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', top: -50, right: -50, width: 160, height: 160, borderRadius: '50%', background: `radial-gradient(circle, ${G}30 0%, transparent 70%)` }} />
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
            <div style={{
              width: 58, height: 58, borderRadius: 18,
              background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, lineHeight: 1, flexShrink: 0,
            }}>{d.emoji}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 10, color: G, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.6 }}>Nouvelle tontine</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: '#fff', letterSpacing: -0.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{d.name || 'Sans nom'}</div>
            </div>
          </div>
          <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {[
              { l: 'Cotisation',   v: `${num.toLocaleString('fr-FR').replace(/ /g, ' ')} XOF / ${freqLabel}` },
              { l: 'Pot / cycle', v: `${pot.toLocaleString('fr-FR').replace(/ /g, ' ')} XOF`, c: G },
              { l: 'Membres',     v: `${d.size} personnes` },
              { l: 'Démarrage',   v: mLabel },
            ].map((s, i) => (
              <div key={i} style={{ padding: '10px 12px', borderRadius: 12, background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.4 }}>{s.l}</div>
                <div style={{ fontSize: 14, fontWeight: 800, color: s.c || '#fff', marginTop: 3 }}>{s.v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Members */}
        {(d.members?.length > 0) && (
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <Label>Membres invités</Label>
              <span style={{ fontSize: 14, color: EYESPAY.textSoft, fontWeight: 600 }}>{d.members.length + 1} / {d.size}</span>
            </div>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <Avatar name="Toi" size={36} ring={EYESPAY.bgDeep} />
              {d.members.slice(0, 5).map(n => <Avatar key={n} name={n} size={36} ring={EYESPAY.bgDeep} />)}
              {d.size - d.members.length - 1 > 0 && (
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.06)', border: '1.5px dashed rgba(255,255,255,0.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: EYESPAY.textDim, fontSize: 10, fontWeight: 700,
                }}>+{d.size - d.members.length - 1}</div>
              )}
            </div>
          </div>
        )}

        {/* Rules summary */}
        <div style={{ borderRadius: 16, overflow: 'hidden', marginBottom: 16, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
          {[
            { l: 'Séquestre Eyespay',  v: d.escrow   ? 'Activé' : 'Désactivé',  c: d.escrow   ? G : EYESPAY.textSoft },
            { l: 'Prélèvement auto',   v: d.autoDebit ? 'Activé' : 'Désactivé', c: d.autoDebit ? G : EYESPAY.textSoft },
            { l: 'Retard',             v: lateLabel },
            { l: 'Délai de grâce',     v: `${d.grace ?? 2} jour${(d.grace ?? 2) !== 1 ? 's' : ''}` },
          ].map((r, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '11px 14px', borderTop: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.04)',
            }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: EYESPAY.textSoft }}>{r.l}</span>
              <span style={{ fontSize: 14, fontWeight: 700, color: r.c || '#fff' }}>{r.v}</span>
            </div>
          ))}
        </div>
      </div>

      {error && (
        <div style={{
          margin: '0 16px 10px', padding: '11px 14px', borderRadius: 14,
          background: 'rgba(251,113,133,0.10)', border: '1px solid rgba(251,113,133,0.30)',
          fontSize: 12, fontWeight: 600, color: EYESPAY.rose, textAlign: 'center',
        }}>{error}</div>
      )}
      <div style={{ padding: '0 16px 30px', display: 'flex', gap: 8 }}>
        <div onClick={creating ? undefined : onBack} style={{
          flex: 1, padding: '14px 0', borderRadius: 999,
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
          textAlign: 'center', fontSize: 14, fontWeight: 700, color: '#fff',
          cursor: creating ? 'default' : 'pointer', opacity: creating ? 0.5 : 1,
        }}>Modifier</div>
        <div onClick={creating ? undefined : onCreate} style={{
          flex: 2, padding: '14px 0', borderRadius: 999,
          background: `linear-gradient(135deg, ${G}, ${EYESPAY.greenMid})`,
          boxShadow: `0 10px 28px ${G}55, inset 0 1px 0 rgba(255,255,255,0.3)`,
          textAlign: 'center', fontSize: 14, fontWeight: 800, color: '#06231a',
          letterSpacing: 0.3, cursor: creating ? 'default' : 'pointer', opacity: creating ? 0.7 : 1,
        }}>{creating ? 'Création…' : 'Créer la tontine'}</div>
      </div>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════
// SUCCESS
// ══════════════════════════════════════════════════════════════
function Success({ d, onClose }) {
  const num = parseInt(d.cotis) || 0
  const pot = num * d.size

  const dots = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * 360
    const x = 50 + Math.cos(angle * Math.PI / 180) * 38
    const y = 32 + Math.sin(angle * Math.PI / 180) * 22
    return { x, y, color: [G, EYESPAY.greenLime, EYESPAY.yellow, '#fff'][i % 4] }
  })

  return (
    <div style={{
      background: EYESPAY.bgDeep, minHeight: '100%', color: '#fff',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      textAlign: 'center',
      padding: 'calc(env(safe-area-inset-top,44px) + 20px) 24px calc(env(safe-area-inset-bottom,0px) + 40px)',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', top: '22%', left: '50%', transform: 'translateX(-50%)', width: 320, height: 320, borderRadius: '50%', background: `radial-gradient(circle, ${G}28 0%, transparent 70%)`, filter: 'blur(24px)' }} />
      {dots.map((dot, i) => (
        <div key={i} style={{ position: 'absolute', left: `${dot.x}%`, top: `${dot.y}%`, width: 8, height: 8, borderRadius: '50%', background: dot.color, opacity: 0.55 }} />
      ))}

      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{
          width: 100, height: 100, borderRadius: 30,
          background: `linear-gradient(135deg, ${G}30, rgba(74,222,128,0.05))`,
          border: `2px solid ${G}60`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 52, lineHeight: 1, marginBottom: 22,
          boxShadow: `0 0 60px ${G}40, 0 20px 40px rgba(0,0,0,0.30)`,
        }}>{d.emoji}</div>

        <div style={{ fontSize: 10, color: G, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>
          Tontine créée avec succès
        </div>
        <div style={{ fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: -0.5, marginBottom: 6 }}>
          {d.name || 'Ma tontine'}
        </div>
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, marginBottom: 32, maxWidth: 260, lineHeight: 1.5 }}>
          Cagnotte de <strong style={{ color: '#fff' }}>{pot.toLocaleString('fr-FR').replace(/ /g, ' ')} XOF</strong> par cycle · {d.size} membres
        </div>

        {/* Share */}
        <div style={{
          padding: '12px 16px', borderRadius: 16, marginBottom: 12,
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', gap: 10,
          width: '100%', maxWidth: 320, cursor: 'pointer',
        }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: `${G}22`, color: G, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <Icon d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" size={15} />
          </div>
          <div style={{ flex: 1, textAlign: 'left', minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Inviter les membres</div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted }}>eyespay.app/invite/XXXX</div>
          </div>
          <span style={{ color: G }}>{I.chev}</span>
        </div>

        <div onClick={onClose} style={{
          width: '100%', maxWidth: 320, padding: '14px 0', borderRadius: 999,
          background: `linear-gradient(135deg, ${G}, ${EYESPAY.greenMid})`,
          boxShadow: `0 10px 28px ${G}55`,
          textAlign: 'center', fontSize: 14, fontWeight: 800, color: '#06231a', cursor: 'pointer',
        }}>Voir ma tontine</div>
      </div>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════
// MAIN EXPORT
// ══════════════════════════════════════════════════════════════
const INITIAL = {
  name: '', emoji: '👨‍👩‍👧‍👦', type: 'famille',
  cotis: 25000, freq: 'monthly', size: 8,
  startMonth: null, startYear: null, payDay: 1,
  members: [],
  escrow: true, autoDebit: false, late: 'warning', grace: 2,
}

const STEP_MAP = { 1: Step1, 2: Step2, 3: Step3, 4: Step4, 5: Step5 }

// Calcule la date d'échéance à partir des choix de planification (étape 3)
function computeDateEcheance(d) {
  const now = new Date()
  const startMonth = d.startMonth ?? now.getMonth()
  const startYear  = d.startYear  ?? now.getFullYear()
  const payDay     = d.payDay || 1
  const start = new Date(startYear, startMonth, payDay)
  // Durée totale = un tour complet : un versement par membre selon la fréquence
  const perCycleDays = d.freq === 'weekly' ? 7 : d.freq === 'biweekly' ? 14 : 30
  const end = new Date(start)
  end.setDate(start.getDate() + perCycleDays * d.size)
  return end.toISOString()
}

export default function NewTontineV3Plus({ onBack }) {
  const [step, setStep] = React.useState(1)
  const [d, setD] = React.useState(INITIAL)
  const [creating, setCreating] = React.useState(false)
  const [error, setError] = React.useState(null)
  const u = patch => setD(prev => ({ ...prev, ...patch }))

  const next = () => setStep(s => s + 1)
  const back = () => step <= 1 ? onBack?.() : setStep(s => s - 1)

  // Création réelle côté backend, puis écran de succès
  async function handleCreate() {
    if (creating) return
    setCreating(true)
    setError(null)
    try {
      const montantCible = (parseInt(d.cotis) || 0) * d.size
      const reunion = await api.createTontine({
        nom: d.name.trim(),
        montantCible,
        dateEcheance: computeDateEcheance(d),
      })

      // Invite les membres sélectionnés (best-effort : on n'échoue pas la création pour ça)
      const ids = (d.members || []).map(m => m?.id).filter(Boolean)
      for (const membreId of ids) {
        try { await api.inviterMembreTontine(reunion.id, membreId) } catch { /* ignore */ }
      }

      setStep(7)
    } catch (e) {
      setError(e?.message || 'La création a échoué. Réessaie.')
    } finally {
      setCreating(false)
    }
  }

  if (step === 7) return <Success d={d} onClose={onBack} />
  if (step === 6) return <Recap d={d} onBack={() => setStep(5)} onCreate={handleCreate} creating={creating} error={error} />

  const StepComp = STEP_MAP[step]
  return <StepComp d={d} u={u} onNext={next} onBack={back} />
}
