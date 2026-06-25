import React from 'react'
import { useNavigate } from 'react-router-dom'
import { EYESPAY, Icon, I, Avatar, HeroTopo } from '../../../shared/index.jsx'
import DepositFlow from './DepositFlow.jsx'
import ObjectifFlow from './ObjectifFlow.jsx'
import SearchOverlay from '../SearchOverlay.jsx'

// ── Illustrations ─────────────────────────────────────────────
function IllusWallet({ accent }) {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="6" y="16" width="52" height="38" rx="9" fill={`${accent}26`} stroke={accent} strokeWidth="1.5" />
      <path d="M6 28 Q 32 16 58 28" stroke={accent} strokeWidth="1.5" fill="none" opacity="0.35" />
      <circle cx="46" cy="36" r="5" fill={accent} />
      <rect x="14" y="10" width="32" height="10" rx="4" fill="#fff" opacity="0.85" />
    </svg>
  )
}
function IllusUsers({ accent }) {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <circle cx="22" cy="24" r="9" fill={`${accent}33`} stroke={accent} strokeWidth="1.5" />
      <circle cx="42" cy="24" r="9" fill={`${accent}1a`} stroke={accent} strokeWidth="1.5" />
      <circle cx="32" cy="38" r="11" fill={accent} />
      <path d="M14 56c2-8 8-12 18-12s16 4 18 12" stroke={accent} strokeWidth="1.5" fill="none" />
      <path d="M28 38l3 3 5-5" stroke="#06231a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function IllusGift({ accent }) {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
      <rect x="8" y="24" width="48" height="32" rx="5" fill={`${accent}40`} stroke={accent} strokeWidth="1.5" />
      <rect x="28" y="24" width="8" height="32" fill={accent} />
      <path d="M8 32h48" stroke={accent} strokeWidth="1.5" opacity="0.5" />
      <path d="M32 24c-6-10-18-4-12 4 4 5 12 0 12 0zM32 24c6-10 18-4 12 4-4 5-12 0-12 0z" fill={`${accent}30`} stroke={accent} strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}

// ── Barre actions rapides (new user) ─────────────────────────
function NewUserQuickActions({ accent, plusOpen, onPlusToggle }) {
  const navigate = useNavigate()
  const ACTIONS = [
    { l: 'Envoyer',  ic: <Icon d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z" size={18} />, to: '/send' },
    { l: 'Recevoir', ic: <Icon d="M12 2v14M5 9l7 7 7-7"                  size={18} />, to: '/receive' },
    { l: 'Payer',    ic: <Icon d="M4 4h16v6H4zM4 14h16v6H4z M9 7h1M9 17h1" size={18} />, to: '/pay' },
  ]
  return (
    <div style={{
      position: 'relative',
      padding: '14px 16px 0',
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 8,
    }}>
      {ACTIONS.map((a, i) => (
        <div
          key={i}
          onClick={() => navigate(a.to)}
          style={{
            padding: '12px 4px 10px', borderRadius: 18,
            background: 'rgba(255,255,255,0.045)',
            border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
            cursor: 'pointer', WebkitTapHighlightColor: 'transparent',
          }}
        >
          <div style={{
            width: 34, height: 34, borderRadius: 11,
            background: `${accent}1f`, color: accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            {a.ic}
          </div>
          <span style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.82)' }}>{a.l}</span>
        </div>
      ))}
      <PlusButton accent={accent} open={plusOpen} onToggle={onPlusToggle} />
    </div>
  )
}

// ── Hero nouveau utilisateur ──────────────────────────────────
function HeroNewUser({ accent, onOpenDeposit, onOpenSearch }) {
  const navigate = useNavigate()
  const storedUser = React.useMemo(() => {
    try { return JSON.parse(localStorage.getItem('eyespay_user') ?? '{}') } catch { return {} }
  }, [])
  const firstName = storedUser.firstName || 'toi'
  const fullName  = storedUser.fullName || [storedUser.firstName, storedUser.lastName].filter(Boolean).join(' ') || 'Mon Compte'
  const picture   = storedUser.picture ?? null

  const now = new Date()
  const dateStr = now.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) + ' · ' +
    now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })

  return (
    <div style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 360,
        background: `linear-gradient(180deg, ${EYESPAY.greenMid} 0%, #0d4a2e 100%)`,
        overflow: 'hidden',
      }}>
        <HeroTopo accent={accent} style="topo" />
        <svg width="100%" height="50" viewBox="0 0 390 50" preserveAspectRatio="none"
          style={{ position: 'absolute', bottom: -1, left: 0 }}>
          <path d="M0 50 Q 195 0 390 50 L 390 50 L 0 50 Z" fill={EYESPAY.bgDeep} />
        </svg>
      </div>

      {/* Top bar */}
      <div style={{
        position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: 'calc(env(safe-area-inset-top,44px) + 14px) 22px 0',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '5px 12px 5px 5px', borderRadius: 999,
          background: 'rgba(0,0,0,0.32)', border: '1px solid rgba(255,255,255,0.15)',
        }}>
          {picture
            ? <img src={picture} alt={firstName} style={{ width: 26, height: 26, borderRadius: '50%', objectFit: 'cover' }} />
            : <Avatar name={fullName} size={26} ring="transparent" />}
          <span style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>{firstName}</span>
          <span style={{ color: 'rgba(255,255,255,0.6)' }}>{I.chevD}</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div onClick={onOpenSearch} style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}>{I.search}</div>
          <div onClick={() => navigate('/notifications')} style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', color: '#fff', cursor: 'pointer' }}>
            {I.bell}
            <span style={{ position: 'absolute', top: 8, right: 9, width: 6, height: 6, borderRadius: '50%', background: EYESPAY.yellow, boxShadow: '0 0 6px rgba(250,204,21,0.8)' }} />
          </div>
        </div>
      </div>

      {/* Greeting */}
      <div style={{ position: 'relative', padding: '26px 22px 0', color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 999, background: 'rgba(0,0,0,0.32)', border: '1px solid rgba(255,255,255,0.15)', fontSize: 10, fontWeight: 800, letterSpacing: 0.6, textTransform: 'uppercase', color: '#fff' }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: EYESPAY.greenLime, boxShadow: `0 0 6px ${EYESPAY.greenLime}` }} />
            Compte créé
          </div>
          <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.55)' }}>{dateStr}</div>
        </div>
        <div style={{ marginTop: 12, fontSize: 30, fontWeight: 800, letterSpacing: -1, lineHeight: 1.05 }}>
          Akwaba, {firstName} <span style={{ display: 'inline-block', transform: 'translateY(-2px)' }}>👋</span>
        </div>
        <div style={{ marginTop: 4, fontSize: 13, color: 'rgba(255,255,255,0.72)', maxWidth: 280, lineHeight: 1.4 }}>
          Ton portefeuille est prêt à être activé.
        </div>
      </div>

      {/* Wallet card avec bonus */}
      <div style={{ position: 'relative', padding: '18px 16px 0' }}>
        <div style={{ padding: 18, borderRadius: 24, background: 'linear-gradient(155deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 100%)', border: '1px solid rgba(255,255,255,0.14)', backdropFilter: 'blur(20px) saturate(140%)', boxShadow: '0 24px 50px rgba(0,0,0,0.40), inset 0 1px 0 rgba(255,255,255,0.18)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -40, right: -40, width: 180, height: 180, borderRadius: '50%', background: `radial-gradient(circle, ${accent}55 0%, transparent 70%)`, filter: 'blur(8px)', pointerEvents: 'none' }} />
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 26, height: 26, borderRadius: 8, background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{I.sparkle}</div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#fff', letterSpacing: -0.2 }}>Mon portefeuille</div>
                <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.55)', fontWeight: 600, marginTop: 1 }}>EYP · •••• 0058</div>
              </div>
            </div>
            <div style={{ padding: '4px 9px', borderRadius: 999, background: 'rgba(250,204,21,0.16)', border: '1px solid rgba(250,204,21,0.35)', fontSize: 9, fontWeight: 800, color: EYESPAY.yellowSoft, letterSpacing: 0.4, textTransform: 'uppercase' }}>À activer</div>
          </div>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>Solde</span>
            <span style={{ fontSize: 16, fontWeight: 800, color: 'rgba(255,255,255,0.55)', letterSpacing: -0.3 }}>0 XOF</span>
          </div>
          <div onClick={onOpenDeposit} style={{ position: 'relative', marginTop: 12, padding: '14px 14px', borderRadius: 16, background: `linear-gradient(135deg, ${accent}1f 0%, ${accent}05 100%)`, border: `1px solid ${accent}55`, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}>
            <div style={{ width: 42, height: 42, borderRadius: 13, background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 22 }}>🎁</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 10, fontWeight: 800, color: accent, textTransform: 'uppercase', letterSpacing: 0.8 }}>Bonus de bienvenue</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 1 }}>
                <span style={{ fontSize: 26, fontWeight: 800, color: '#fff', letterSpacing: -0.8, lineHeight: 1 }}>+ 5 000</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.55)' }}>XOF</span>
              </div>
            </div>
            <div style={{ padding: '8px 12px', borderRadius: 999, background: '#fff', color: '#06231a', fontSize: 11, fontWeight: 800, whiteSpace: 'nowrap', boxShadow: `0 8px 18px ${accent}55`, display: 'flex', alignItems: 'center', gap: 4 }}>
              Activer {I.chev}
            </div>
          </div>
          <div style={{ marginTop: 10, fontSize: 10, color: 'rgba(255,255,255,0.50)', display: 'flex', alignItems: 'center', gap: 6, position: 'relative' }}>
            <Icon d="M12 8v4l3 2M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" size={11} />
            Crédité automatiquement à ton 1er dépôt de 2 000+ XOF
          </div>
        </div>
      </div>
      <div style={{ height: 26 }} />
    </div>
  )
}

// ── Modal confirmation skip ───────────────────────────────────
function SkipModal({ step, accent, onCancel, onConfirm }) {
  const isKyc = step?.label?.includes('identité')
  return (
    <div
      onClick={onCancel}
      style={{
        position: 'fixed', inset: 0, zIndex: 9999,
        background: 'rgba(0,0,0,0.72)', backdropFilter: 'blur(6px)',
        display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
        padding: '0 0 env(safe-area-inset-bottom, 20px)',
        WebkitTapHighlightColor: 'transparent',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: 480,
          background: '#0e2a1c',
          border: '1px solid rgba(255,255,255,0.10)',
          borderRadius: '28px 28px 20px 20px',
          padding: '6px 0 8px',
          boxShadow: '0 -24px 60px rgba(0,0,0,0.55)',
        }}
      >
        {/* Drag handle */}
        <div style={{ width: 36, height: 4, borderRadius: 99, background: 'rgba(255,255,255,0.18)', margin: '10px auto 20px' }} />

        {/* Icône */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
          <div style={{
            width: 60, height: 60, borderRadius: 20,
            background: 'rgba(250,204,21,0.12)',
            border: '1.5px solid rgba(250,204,21,0.28)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 28,
          }}>⏭️</div>
        </div>

        {/* Texte */}
        <div style={{ padding: '0 24px', textAlign: 'center' }}>
          <div style={{ fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: -0.4, lineHeight: 1.2 }}>
            Passer cette étape ?
          </div>
          <div style={{ marginTop: 10, fontSize: 13, color: EYESPAY.textSoft, lineHeight: 1.55 }}>
            {isKyc
              ? 'Sans vérification d\'identité, certaines fonctionnalités (envoi, retrait) restent bloquées. Tu pourras le faire plus tard depuis ton profil.'
              : 'Tu pourras rejoindre ou créer une tontine à tout moment depuis l\'onglet Tontines.'}
          </div>
          <div style={{
            marginTop: 14, padding: '10px 14px', borderRadius: 14,
            background: 'rgba(250,204,21,0.08)', border: '1px solid rgba(250,204,21,0.20)',
            fontSize: 11, color: EYESPAY.yellowSoft, fontWeight: 600, lineHeight: 1.4,
          }}>
            {isKyc
              ? '⚠️  Sans vérification, ton compte est plafonné à 200 000 000 XOF.'
              : '💡  Les tontines EyesPay sont gratuites et sans engagement.'}
          </div>
        </div>

        {/* Boutons */}
        <div style={{ padding: '20px 16px 10px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div
            onClick={onConfirm}
            style={{
              padding: '15px 20px', borderRadius: 16,
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.10)',
              color: 'rgba(255,255,255,0.55)', fontSize: 15, fontWeight: 800,
              textAlign: 'center', cursor: 'pointer',
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            Oui, passer cette étape
          </div>
          <div
            onClick={onCancel}
            style={{
              padding: '14px 20px', borderRadius: 16,
              background: `linear-gradient(135deg, ${accent}, #0d4a2e)`,
              color: '#06231a', fontSize: 14, fontWeight: 800,
              textAlign: 'center', cursor: 'pointer',
              boxShadow: `0 8px 24px ${accent}50`,
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            Annuler
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Checklist d'activation ────────────────────────────────────
function OnboardChecklist({ accent, onboarding, onKycSkip, onTontineSkip, onOpenDeposit }) {
  const navigate = useNavigate()
  const [skipTarget, setSkipTarget] = React.useState(null)

  const steps = [
    {
      done:    true,
      label:   'Compte créé',
      sub:     'Bienvenue dans EyesPay',
      ic:      I.user,
      to:      null,
      canSkip: false,
    },
    {
      done:    onboarding?.kycDone || onboarding?.kycSkipped,
      skipped: onboarding?.kycSkipped && !onboarding?.kycDone,
      label:   'Vérifier mon identité',
      sub:     "Photo + pièce d'identité · 2 min",
      ic:      I.scan,
      to:      '/profile',
      primary: !onboarding?.kycDone && !onboarding?.kycSkipped,
      canSkip: !onboarding?.kycDone && !onboarding?.kycSkipped,
      onSkip:  onKycSkip,
    },
    {
      done:    onboarding?.hasDeposit,
      label:   'Activer mon portefeuille',
      sub:     'Effectuer mon 1er dépôt',
      ic:      I.plus,
      onTap:   onOpenDeposit,
      canSkip: false,
    },
    {
      done:    onboarding?.hasTontine || onboarding?.tontineSkipped,
      skipped: onboarding?.tontineSkipped && !onboarding?.hasTontine,
      label:   'Rejoindre une tontine',
      sub:     'Épargne collective avec tes proches',
      ic:      I.users,
      to:      '/tontine',
      canSkip: !onboarding?.hasTontine && !onboarding?.tontineSkipped,
      onSkip:  onTontineSkip,
    },
  ]

  const completed = steps.filter(s => s.done).length
  const total     = steps.length
  const pct       = completed / total

  function handleSkipConfirm() {
    skipTarget?.onSkip?.()
    setSkipTarget(null)
  }

  return (
    <>
      {skipTarget && (
        <SkipModal
          step={skipTarget}
          accent={accent}
          onCancel={() => setSkipTarget(null)}
          onConfirm={handleSkipConfirm}
        />
      )}
      <div style={{ padding: '8px 16px 0' }}>
        <div style={{ padding: 16, borderRadius: 22, background: 'linear-gradient(160deg, rgba(74,222,128,0.10), rgba(255,255,255,0.03))', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 18px 40px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
            <div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>Mise en route</div>
              <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginTop: 2 }}>Activer mon compte</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <svg width="34" height="34" viewBox="0 0 34 34">
                <circle cx="17" cy="17" r="14" fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="3" />
                <circle cx="17" cy="17" r="14" fill="none" stroke={accent} strokeWidth="3"
                  strokeDasharray={`${2 * Math.PI * 14 * pct} ${2 * Math.PI * 14}`}
                  strokeLinecap="round" transform="rotate(-90 17 17)" />
              </svg>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>{completed}/{total}</div>
                <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700 }}>étapes</div>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {steps.map((s, i) => (
              <div key={i} style={{ borderRadius: 14, background: s.primary ? `linear-gradient(135deg, ${accent}1f, ${accent}08)` : 'rgba(255,255,255,0.03)', border: s.primary ? `1px solid ${accent}55` : '1px solid rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                <div
                  onClick={() => {
                    if (s.done) return
                    if (s.onTap) { s.onTap(); return }
                    if (s.to) navigate(s.to)
                  }}
                  style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 12px', cursor: !s.done ? 'pointer' : 'default', WebkitTapHighlightColor: 'transparent' }}
                >
                  <div style={{ width: 26, height: 26, borderRadius: '50%', background: s.done ? (s.skipped ? 'rgba(255,255,255,0.12)' : accent) : 'rgba(255,255,255,0.05)', border: s.done ? 'none' : '1.5px dashed rgba(255,255,255,0.30)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {s.done && !s.skipped && <Icon d="M5 12l4 4 10-10" size={14} stroke={3} color="#06231a" />}
                    {s.skipped && <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', fontWeight: 800 }}>—</span>}
                    {!s.done && <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', fontWeight: 800 }}>{i + 1}</span>}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: s.done ? 'rgba(255,255,255,0.45)' : '#fff', textDecoration: s.done ? 'line-through' : 'none' }}>{s.label}</div>
                    <div style={{ fontSize: 10, color: s.skipped ? EYESPAY.yellowSoft : EYESPAY.textMuted, marginTop: 1 }}>
                      {s.skipped ? 'Passé — peut être fait plus tard' : s.sub}
                    </div>
                  </div>
                  {!s.done && (
                    <div style={{ width: 28, height: 28, borderRadius: '50%', background: s.primary ? accent : 'rgba(255,255,255,0.08)', color: s.primary ? '#06231a' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: s.primary ? `0 6px 16px ${accent}55` : 'none' }}>
                      {I.chev}
                    </div>
                  )}
                </div>
                {s.canSkip && (
                  <div
                    onClick={(e) => { e.stopPropagation(); setSkipTarget(s) }}
                    style={{
                      padding: '8px 12px 10px',
                      borderTop: '1px solid rgba(255,255,255,0.06)',
                      display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 6,
                      cursor: 'pointer', WebkitTapHighlightColor: 'transparent',
                    }}
                  >
                    <span style={{ fontSize: 11, fontWeight: 700, color: EYESPAY.yellowSoft }}>Passer cette étape</span>
                    <span style={{ fontSize: 13, color: EYESPAY.yellowSoft, lineHeight: 1 }}>→</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

// ── Premiers pas CTAs ─────────────────────────────────────────
function FirstStepCTAs({ accent, onOpenDeposit, onOpenObjectif }) {
  const navigate = useNavigate()
  return (
    <div style={{ marginTop: 16, padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <div onClick={onOpenDeposit} className="clickable-action" style={{ padding: 14, borderRadius: 20, background: `linear-gradient(150deg, ${accent}, ${EYESPAY.greenMid})`, color: '#06231a', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 168, position: 'relative', overflow: 'hidden', boxShadow: `0 18px 40px ${accent}40, inset 0 1px 0 rgba(255,255,255,0.30)`, WebkitTapHighlightColor: 'transparent' }}>
          <div style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.18)' }} />
          <IllusWallet accent="#06231a" />
          <div style={{ position: 'relative' }}>
            <div style={{ fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.6, opacity: 0.65 }}>Étape 1</div>
            <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: -0.3, marginTop: 2, lineHeight: 1.2 }}>Activer mon portefeuille</div>
            <div style={{ marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 10px', borderRadius: 999, background: '#06231a', color: accent, fontSize: 11, fontWeight: 800 }}>Commencer {I.chev}</div>
          </div>
        </div>
        <div onClick={() => navigate('/tontine')} className="clickable-action" style={{ padding: 14, borderRadius: 20, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 168, position: 'relative', overflow: 'hidden', WebkitTapHighlightColor: 'transparent' }}>
          <div style={{ position: 'absolute', top: -30, right: -30, width: 110, height: 110, borderRadius: '50%', background: `radial-gradient(circle, ${EYESPAY.yellow}33 0%, transparent 70%)` }} />
          <IllusUsers accent={EYESPAY.yellow} />
          <div style={{ position: 'relative' }}>
            <div style={{ fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.6, color: EYESPAY.yellowSoft }}>Alternative</div>
            <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: -0.3, marginTop: 2, lineHeight: 1.2, color: '#fff' }}>Rejoindre une tontine</div>
            <div style={{ marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 10px', borderRadius: 999, background: 'rgba(255,255,255,0.10)', color: '#fff', fontSize: 11, fontWeight: 800 }}>Découvrir {I.chev}</div>
          </div>
        </div>
      </div>
      {/* Carte Objectif d'épargne */}
      <div
        onClick={onOpenObjectif}
        className="clickable-action"
        style={{ padding: '14px 16px', borderRadius: 20, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', gap: 14, position: 'relative', overflow: 'hidden', WebkitTapHighlightColor: 'transparent' }}
      >
        <div style={{ position: 'absolute', top: -30, right: -10, width: 130, height: 130, borderRadius: '50%', background: `radial-gradient(circle, ${EYESPAY.blue}22 0%, transparent 70%)` }} />
        <div style={{ width: 50, height: 50, borderRadius: 16, background: `${EYESPAY.blue}1f`, color: EYESPAY.blue, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon d="M12 2 15.09 8.26 22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" size={22} stroke={1.8} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 10, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.6, color: EYESPAY.blue }}>Nouveau</div>
          <div style={{ fontSize: 15, fontWeight: 800, letterSpacing: -0.3, marginTop: 1, color: '#fff' }}>Créer un objectif d'épargne</div>
          <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, marginTop: 2 }}>Voyage, maison, tech… Épargne avec un plan.</div>
        </div>
        <Icon d="m9 6 6 6-6 6" size={16} style={{ color: EYESPAY.textDim, flexShrink: 0 }} />
      </div>
    </div>
  )
}

// ── Comment ça marche ─────────────────────────────────────────
function HowItWorks({ accent }) {
  const steps = [
    { n: '01', title: 'Recharge ton portefeuille', sub: "Mobile money, carte ou agent partenaire — en moins d'une minute.", ic: I.plus, tint: accent },
    { n: '02', title: 'Envoie & paie', sub: 'Aux proches, aux boutiques. Avec QR, NFC ou numéro EyesPay.', ic: I.send, tint: EYESPAY.blue },
    { n: '03', title: 'Épargne en tontine', sub: "Rejoins ou crée un cercle. L'argent t'attend, pas l'inverse.", ic: I.users, tint: EYESPAY.yellow },
  ]
  return (
    <div style={{ marginTop: 24 }}>
      <div style={{ padding: '0 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>Découvrir</div>
          <div style={{ fontSize: 16, fontWeight: 800, marginTop: 2, color: '#fff' }}>Comment ça marche</div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '0 16px 4px', scrollbarWidth: 'none', scrollSnapType: 'x mandatory' }}>
        {steps.map((s, i) => (
          <div key={i} style={{ flexShrink: 0, width: 220, padding: 16, borderRadius: 20, background: `linear-gradient(170deg, ${s.tint}1a, rgba(255,255,255,0.02))`, border: `1px solid ${s.tint}33`, scrollSnapAlign: 'start', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: '50%', background: `radial-gradient(circle, ${s.tint}44 0%, transparent 70%)` }} />
            <div style={{ position: 'relative' }}>
              <div style={{ fontSize: 28, fontWeight: 800, color: s.tint, letterSpacing: -1.5, lineHeight: 1, opacity: 0.7 }}>{s.n}</div>
              <div style={{ marginTop: 12, width: 36, height: 36, borderRadius: 11, background: `${s.tint}26`, color: s.tint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.ic}</div>
              <div style={{ marginTop: 12, fontSize: 14, fontWeight: 800, color: '#fff', letterSpacing: -0.2, lineHeight: 1.25 }}>{s.title}</div>
              <div style={{ marginTop: 6, fontSize: 11, color: EYESPAY.textSoft, lineHeight: 1.45 }}>{s.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Tontines à découvrir ──────────────────────────────────────
function DiscoverTontines({ accent }) {
  const navigate = useNavigate()
  const tontines = [
    { name: 'Bureau Treichville', members: 8,  slots: 2, amt: '25 000', period: '/ mois', hue: 145, vibe: 'Professionnel' },
    { name: 'Quartier Cocody',    members: 12, slots: 5, amt: '10 000', period: '/ sem.',  hue: 30,  vibe: 'Voisins' },
    { name: 'Étudiants UFHB',    members: 6,  slots: 4, amt: '5 000',  period: '/ sem.',  hue: 220, vibe: 'Campus' },
  ]
  return (
    <div style={{ marginTop: 24, padding: '0 22px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>Communauté</div>
          <div style={{ fontSize: 16, fontWeight: 800, marginTop: 2, color: '#fff' }}>Tontines ouvertes</div>
        </div>
        <span onClick={() => navigate('/tontine')} className="clickable-action" style={{ fontSize: 12, color: accent, fontWeight: 700 }}>Voir tout →</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {tontines.map((t, i) => (
          <div key={i} onClick={() => navigate('/tontine')} className="clickable-action" style={{ padding: 12, borderRadius: 16, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 12, WebkitTapHighlightColor: 'transparent' }}>
            <div style={{ width: 44, height: 44, borderRadius: 13, background: `linear-gradient(135deg, oklch(0.65 0.18 ${t.hue}), oklch(0.35 0.20 ${t.hue + 40}))`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 }}>{I.users}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>{t.name}</span>
                <span style={{ fontSize: 9, fontWeight: 700, padding: '2px 7px', borderRadius: 999, background: 'rgba(255,255,255,0.06)', color: EYESPAY.textSoft }}>{t.vibe}</span>
              </div>
              <div style={{ marginTop: 3, fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600 }}>{t.members} membres · <span style={{ color: accent }}>{t.slots} places libres</span></div>
              <div style={{ marginTop: 2, fontSize: 11, color: '#fff', fontWeight: 700 }}>{t.amt} XOF <span style={{ color: EYESPAY.textMuted, fontWeight: 500 }}>{t.period}</span></div>
            </div>
            <div style={{ padding: '6px 12px', borderRadius: 999, background: `${accent}22`, color: accent, fontSize: 11, fontWeight: 800, border: `1px solid ${accent}44` }}>Rejoindre</div>
          </div>
        ))}
        <div onClick={() => navigate('/tontine')} className="clickable-action" style={{ padding: 14, borderRadius: 16, background: 'rgba(255,255,255,0.03)', border: `1.5px dashed ${accent}55`, display: 'flex', alignItems: 'center', gap: 12, WebkitTapHighlightColor: 'transparent' }}>
          <div style={{ width: 38, height: 38, borderRadius: 12, background: `${accent}26`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{I.plus}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Créer ma propre tontine</div>
            <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 1 }}>Invite ta famille, fixe les règles, EyesPay s'occupe du reste.</div>
          </div>
          <span style={{ color: accent }}>{I.chev}</span>
        </div>
      </div>
    </div>
  )
}

// ── Trust strip ───────────────────────────────────────────────
function TrustStrip({ accent }) {
  const items = [
    { ic: <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" size={18} />, t: '256-bit', s: 'Chiffré bout-à-bout' },
    { ic: <Icon d="M3 11 12 4l9 7v9h-6v-6h-6v6H3z" size={18} />, t: 'Agréé BCEAO', s: 'Conforme UEMOA' },
    { ic: <Icon d="M21 15a4 4 0 0 1-4 4H7l-4 4V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" size={18} />, t: '24/7', s: 'Support WhatsApp' },
  ]
  return (
    <div style={{ marginTop: 24, padding: '0 16px' }}>
      <div style={{ padding: 14, borderRadius: 18, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        {items.map((x, i) => (
          <div key={i} style={{ textAlign: 'center', position: 'relative' }}>
            {i > 0 && <div style={{ position: 'absolute', left: 0, top: 8, bottom: 8, width: 1, background: 'rgba(255,255,255,0.06)' }} />}
            <div style={{ margin: '0 auto', width: 36, height: 36, borderRadius: 12, background: `${accent}1a`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{x.ic}</div>
            <div style={{ marginTop: 6, fontSize: 12, fontWeight: 800, color: '#fff', whiteSpace: 'nowrap' }}>{x.t}</div>
            <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 1 }}>{x.s}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Bonus & parrainage ────────────────────────────────────────
function WhyEyespay({ accent, onOpenDeposit }) {
  const navigate = useNavigate()
  return (
    <div style={{ marginTop: 20, padding: '0 16px calc(100px + env(safe-area-inset-bottom, 0px))' }}>
      <div onClick={onOpenDeposit} className="clickable-action" style={{ padding: 16, borderRadius: 20, background: 'linear-gradient(160deg, rgba(74,222,128,0.10), rgba(250,204,21,0.04))', border: `1px solid ${accent}26`, position: 'relative', overflow: 'hidden', WebkitTapHighlightColor: 'transparent' }}>
        <div style={{ position: 'absolute', top: -20, right: -10 }}><IllusGift accent={accent} /></div>
        <div style={{ fontSize: 10, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8 }}>Bonus de bienvenue</div>
        <div style={{ marginTop: 6, fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: -0.4, lineHeight: 1.2, maxWidth: 220 }}>5 000 XOF offerts<br />à ton 1er dépôt</div>
        <div style={{ marginTop: 8, fontSize: 11, color: EYESPAY.textSoft, lineHeight: 1.45, maxWidth: 240 }}>Crédité automatiquement dès qu'un montant de 2 000 XOF ou plus est ajouté.</div>
        <div style={{ marginTop: 12, display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 999, background: '#fff', color: '#06231a', fontSize: 12, fontWeight: 800, boxShadow: `0 10px 24px ${accent}55` }}>
          Réclamer maintenant {I.arrowUR}
        </div>
      </div>
      <div style={{ marginTop: 10, padding: '12px 14px', borderRadius: 16, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: 12, background: `${EYESPAY.yellow}1f`, color: EYESPAY.yellow, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{I.zap}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>Parraine un proche</div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>1 000 XOF pour toi · 1 000 XOF pour ton ami</div>
        </div>
        <span style={{ color: EYESPAY.textDim }}>{I.chev}</span>
      </div>
    </div>
  )
}

// ── Export principal ──────────────────────────────────────────
export default function NewUserHome({
  accent = EYESPAY.greenBright,
  onboarding,
  onKycSkip,
  onTontineSkip,
  onDepotDone,
}) {
  const [depositOpen, setDepositOpen] = React.useState(false)
  const [objectifOpen, setObjectifOpen] = React.useState(false)
  const [searchOpen, setSearchOpen] = React.useState(false)

  const openDeposit = () => setDepositOpen(true)
  const closeDeposit = () => setDepositOpen(false)
  const openObjectif = () => setObjectifOpen(true)
  const closeObjectif = () => setObjectifOpen(false)

  return (
    <>
      <SearchOverlay
        accent={accent}
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
      {depositOpen && (
        <DepositFlow
          accent={accent}
          onClose={closeDeposit}
          onDepotDone={() => { closeDeposit(); onDepotDone?.() }}
        />
      )}
      {objectifOpen && (
        <ObjectifFlow
          accent={accent}
          onClose={closeObjectif}
          onDone={closeObjectif}
        />
      )}
      <div style={{ width: '100%', minHeight: '100%', background: EYESPAY.bgDeep, fontFamily: 'Inter, system-ui, sans-serif', color: EYESPAY.text }}>
        <HeroNewUser accent={accent} onOpenDeposit={openDeposit} onOpenSearch={() => setSearchOpen(true)} />
        <OnboardChecklist
          accent={accent}
          onboarding={onboarding}
          onKycSkip={onKycSkip}
          onTontineSkip={onTontineSkip}
          onOpenDeposit={openDeposit}
        />
        <FirstStepCTAs accent={accent} onOpenDeposit={openDeposit} onOpenObjectif={openObjectif} />
        <HowItWorks accent={accent} />
        <DiscoverTontines accent={accent} />
        <TrustStrip accent={accent} />
        <WhyEyespay accent={accent} onOpenDeposit={openDeposit} />
      </div>
    </>
  )
}
