import React from 'react'
import { EYESPAY, Icon, I } from '../../shared/index.jsx'
import { api, getSession, saveProfileCache } from '../../services/api.js'

export const UI_MODE_KEY = 'eyespay_ui_mode'
export const UI_CHOSEN_KEY = 'eyespay_ui_chosen'

// ── Mini preview cards ─────────────────────────────────────────
function DetailedPreview({ accent }) {
  return (
    <div style={{
      width: '100%', borderRadius: 12, padding: 10,
      background: 'rgba(0,0,0,0.30)',
      border: '1px solid rgba(255,255,255,0.08)',
      display: 'flex', flexDirection: 'column', gap: 5,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>125K</div>
        <svg width="40" height="14" viewBox="0 0 40 14">
          <path d="M0 10 Q 10 4 20 8 T 40 2" fill="none" stroke={accent} strokeWidth="1.4" />
        </svg>
      </div>
      <div style={{ display: 'flex', gap: 3 }}>
        {[0, 1, 2, 3, 4].map(i => (
          <div key={i} style={{
            flex: 1, height: 12, borderRadius: 4, background: 'rgba(255,255,255,0.10)',
          }} />
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 3 }}>
        <div style={{ height: 22, borderRadius: 5, background: `${accent}22` }} />
        <div style={{ height: 22, borderRadius: 5, background: 'rgba(250,204,21,0.18)' }} />
      </div>
    </div>
  )
}

function SimplePreview({ accent }) {
  return (
    <div style={{
      width: '100%', borderRadius: 12, padding: 10,
      background: 'rgba(0,0,0,0.30)',
      border: '1px solid rgba(255,255,255,0.08)',
      display: 'flex', flexDirection: 'column', gap: 8,
    }}>
      <div style={{ fontSize: 20, fontWeight: 900, color: '#fff', letterSpacing: -0.6, textAlign: 'center' }}>
        125 000
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 4 }}>
        {[accent, EYESPAY.yellow, EYESPAY.rose].map((c, i) => (
          <div key={i} style={{
            height: 22, borderRadius: 7, background: `${c}33`, border: `1px solid ${c}66`,
          }} />
        ))}
      </div>
    </div>
  )
}

// ── Card de choix ──────────────────────────────────────────────
function ChoiceCard({ id, selected, tone, label, subtitle, recommended, preview, onSelect }) {
  const isSelected = selected === id
  return (
    <div onClick={() => onSelect(id)} style={{
      flex: 1, padding: 14, borderRadius: 22,
      position: 'relative', overflow: 'hidden', cursor: 'pointer',
      background: isSelected
        ? `linear-gradient(155deg, ${tone}22 0%, rgba(255,255,255,0.03) 100%)`
        : 'rgba(255,255,255,0.04)',
      border: isSelected ? `1.5px solid ${tone}` : '1px solid rgba(255,255,255,0.08)',
      boxShadow: isSelected ? `0 12px 28px ${tone}33, 0 0 0 4px ${tone}1a` : 'none',
      transition: 'all 0.18s',
      WebkitTapHighlightColor: 'transparent',
    }}>
      {isSelected && (
        <div style={{
          position: 'absolute', top: 10, right: 10,
          width: 22, height: 22, borderRadius: '50%',
          background: tone, color: '#06231a',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 4px 10px ${tone}66`,
        }}>
          <Icon d="M5 12l4 4 10-10" size={11} stroke={3} />
        </div>
      )}
      {recommended && !isSelected && (
        <div style={{
          position: 'absolute', top: 12, right: 12,
          padding: '3px 8px', borderRadius: 999,
          background: EYESPAY.yellow, color: '#3a2308',
          fontSize: 8, fontWeight: 900, letterSpacing: 0.4, textTransform: 'uppercase',
        }}>Conseillé</div>
      )}

      {preview}

      <div style={{ marginTop: 14, fontSize: 16, fontWeight: 800, color: '#fff', letterSpacing: -0.3 }}>
        {label}
      </div>
      <div style={{ marginTop: 2, fontSize: 11, color: EYESPAY.textSoft }}>
        {subtitle}
      </div>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════
// PAGE PRINCIPALE
// ══════════════════════════════════════════════════════════════
export default function InterfaceChoice({ onDone }) {
  const accent = EYESPAY.greenBright
  const [selected, setSelected] = React.useState('detailed')
  const [loading, setLoading] = React.useState(false)

  const handleConfirm = async () => {
    setLoading(true)
    // 1. Sauvegarder localement d'abord (réponse instantanée)
    localStorage.setItem(UI_MODE_KEY, selected)
    localStorage.setItem(UI_CHOSEN_KEY, '1')

    // 2. Persister dans le backend en arrière-plan
    const { userId } = getSession()
    if (userId) {
      api.saveUserProfile(userId, { ui_mode: selected, ui_chosen: true }).then(profile => {
        if (profile) saveProfileCache(profile)
      }).catch(() => { /* silencieux — localStorage est la source de vérité de secours */ })
    }

    // 3. Déclencher la transition (le splash sera allumé par App.handleChoiceDone)
    setTimeout(onDone, 300)
  }

  const features = {
    detailed: ['Graphiques & sparklines', 'Insights & tendances', 'Tontines actives', 'Boutiques proches', 'Activité amis'],
    simple:   ['Solde en grand', 'Actions rapides', 'Dernières transactions', 'Interface épurée'],
  }

  return (
    <div style={{
      minHeight: '100%', background: '#020b05',
      display: 'flex', flexDirection: 'column',
      fontFamily: 'Inter, system-ui, sans-serif',
      color: '#fff', overflowX: 'hidden',
    }}>
      {/* Orbs de fond */}
      <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0 }}>
        <div style={{
          position: 'absolute', top: -120, left: -80, width: 420, height: 420, borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}22 0%, transparent 70%)`,
        }} />
        <div style={{
          position: 'absolute', bottom: -60, right: -100, width: 340, height: 340, borderRadius: '50%',
          background: `radial-gradient(circle, ${EYESPAY.greenLime}18 0%, transparent 70%)`,
        }} />
      </div>

      <div style={{
        position: 'relative', zIndex: 1, flex: 1,
        display: 'flex', flexDirection: 'column',
        padding: 'calc(env(safe-area-inset-top, 44px) + 28px) 20px calc(32px + env(safe-area-inset-bottom, 0px))',
      }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '5px 14px', borderRadius: 999, marginBottom: 16,
            background: `${accent}18`, border: `1px solid ${accent}40`,
            fontSize: 11, fontWeight: 800, color: accent,
            textTransform: 'uppercase', letterSpacing: 0.8,
          }}>
            Ton espace EyesPay
          </div>
          <div style={{ fontSize: 26, fontWeight: 900, letterSpacing: -0.8, lineHeight: 1.1 }}>
            Choisis<br />ton interface
          </div>
          <p style={{
            marginTop: 10, fontSize: 13, color: EYESPAY.textSoft,
            lineHeight: 1.55, maxWidth: 300, margin: '10px auto 0',
          }}>
            Tu pourras changer à tout moment dans les paramètres.
          </p>
        </div>

        {/* Cards */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
          <ChoiceCard
            id="detailed"
            selected={selected}
            tone={accent}
            label="Détaillé"
            subtitle="Graphiques, insights & plus"
            recommended
            preview={<DetailedPreview accent={accent} />}
            onSelect={setSelected}
          />
          <ChoiceCard
            id="simple"
            selected={selected}
            tone={EYESPAY.blue}
            label="Simple"
            subtitle="Épuré, essentiel"
            preview={<SimplePreview accent={EYESPAY.blue} />}
            onSelect={setSelected}
          />
        </div>

        {/* Features de l'option sélectionnée */}
        <div style={{
          padding: '14px 16px', borderRadius: 18,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
          marginBottom: 24,
        }}>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
            Inclus dans le mode {selected === 'detailed' ? 'Détaillé' : 'Simple'}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {features[selected].map((f, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{
                  width: 18, height: 18, borderRadius: '50%',
                  background: selected === 'detailed' ? `${accent}26` : `${EYESPAY.blue}26`,
                  color: selected === 'detailed' ? accent : EYESPAY.blue,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <Icon d="M5 12l4 4 10-10" size={10} stroke={2.5} />
                </div>
                <span style={{ fontSize: 13, color: EYESPAY.textSoft, fontWeight: 600 }}>{f}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 'auto' }}>
          <button onClick={handleConfirm} disabled={loading} style={{
            width: '100%', height: 56, borderRadius: 18, border: 'none',
            background: loading
              ? 'rgba(255,255,255,0.08)'
              : `linear-gradient(135deg, ${accent} 0%, ${EYESPAY.greenLime} 100%)`,
            color: loading ? 'rgba(255,255,255,0.3)' : '#041a0d',
            fontSize: 16, fontWeight: 800, cursor: loading ? 'wait' : 'pointer',
            boxShadow: loading ? 'none' : `0 8px 28px ${accent}44`,
            transition: 'all 0.2s',
            WebkitTapHighlightColor: 'transparent',
          }}>
            {loading ? 'Enregistrement...' : `Continuer avec le mode ${selected === 'detailed' ? 'Détaillé' : 'Simple'}`}
          </button>
        </div>
      </div>
    </div>
  )
}
