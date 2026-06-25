
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { EYESPAY, Icon, I, Avatar, fmt, smoothPath, Sparkline, HeroTopo } from '../../../shared/index.jsx'
import { api, getSession } from '../../../services/api.js'
import PlusOverlay, { PlusButton } from '../PlusOverlay.jsx'
import ObjectifFlow from '../new-user/ObjectifFlow.jsx'
import SearchOverlay from '../SearchOverlay.jsx'

// ── Helpers ───────────────────────────────────────────────────
export function formatTxDate(isoString) {
  const d = new Date(isoString)
  const now = new Date()
  const isToday = d.toDateString() === now.toDateString()
  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  const isYesterday = d.toDateString() === yesterday.toDateString()
  const time = d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
  if (isToday) return `Auj. ${time}`
  if (isYesterday) return `Hier ${time}`
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) + ` ${time}`
}

// ── Skeleton solde ────────────────────────────────────────────
export function BalanceSkeleton() {
  return (
    <div className="shimmer-bg" style={{ width: 180, height: 56, borderRadius: 8 }} />
  )
}

// ── Hero (utilisateur régulier) ───────────────────────────────
export function Hero({ accent, heroStyle, account, isLoading, unreadCount, setUnreadCount, transactions = [], onOpenSearch }) {
  const navigate = useNavigate()
  const [hide, setHide] = React.useState(false)
  const [showMenu, setShowMenu] = React.useState(false)
  const storedUser = React.useMemo(() => {
    try { return JSON.parse(localStorage.getItem('eyespay_user') ?? '{}') } catch { return {} }
  }, [])
  const firstName = storedUser.firstName || 'Moi'
  const fullName  = storedUser.fullName || [storedUser.firstName, storedUser.lastName].filter(Boolean).join(' ') || 'Mon Compte'
  const picture   = storedUser.picture ?? null

  // Sparkline depuis les 10 dernières transactions entrantes
  const sparkData = React.useMemo(() => {
    const incoming = transactions.filter(t => t.pos).slice(0, 10).map(t => Number(t.amt) || 0)
    if (incoming.length < 2) return [3, 5, 4, 6, 5, 7, 8, 7, 9, 10]
    return incoming.reverse()
  }, [transactions])

  return (
    <div style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 360,
        background: heroStyle === 'minimal'
          ? '#0a1a13'
          : `linear-gradient(180deg, ${EYESPAY.greenMid} 0%, #0d4a2e 100%)`,
        overflow: 'hidden',
      }}>
        <HeroTopo accent={accent} style={heroStyle} />
        <svg width="100%" height="50" viewBox="0 0 390 50" preserveAspectRatio="none" style={{ position: 'absolute', bottom: -1, left: 0 }}>
          <path d="M0 50 Q 195 0 390 50 L 390 50 L 0 50 Z" fill={EYESPAY.bgDeep} />
        </svg>
      </div>

      <div style={{
        position: 'relative', display: 'flex', justifyContent: 'space-between',
        padding: 'calc(env(safe-area-inset-top,44px) + 14px) 16px 0',
      }}>
        <div style={{ position: 'relative' }}>
          <div onClick={() => setShowMenu(!showMenu)} className="clickable-action" style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '5px 12px 5px 5px', borderRadius: 999,
            background: 'rgba(0,0,0,0.32)', border: '1px solid rgba(255,255,255,0.15)',
          }}>
            {picture
              ? <img src={picture} alt={firstName} style={{ width: 26, height: 26, borderRadius: '50%', objectFit: 'cover' }} />
              : <Avatar name={fullName} size={26} ring="transparent" />}
            <span style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>{firstName}</span>
            <span style={{ color: 'rgba(255,255,255,0.6)', transform: showMenu ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>{I.chevD}</span>
          </div>
          {showMenu && (
            <div style={{
              position: 'absolute', top: '100%', left: 0, marginTop: 8, minWidth: 180,
              background: 'rgba(20,35,28,0.95)', backdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.12)', borderRadius: 14,
              boxShadow: '0 12px 32px rgba(0,0,0,0.4)', zIndex: 1000,
            }}>
              <button onClick={() => { navigate('/profile'); setShowMenu(false) }} className="clickable-action" style={{ width: '100%', padding: '12px 16px', border: 'none', background: 'transparent', color: '#fff', fontSize: 14, fontWeight: 600, textAlign: 'left', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10, borderRadius: '12px 12px 0 0' }}>
                {I.user} Mon profil
              </button>
              <div style={{ height: 1, background: 'rgba(255,255,255,0.08)' }} />
              <button onClick={() => { navigate('/settings'); setShowMenu(false) }} className="clickable-action" style={{ width: '100%', padding: '12px 16px', border: 'none', background: 'transparent', color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: 600, textAlign: 'left', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10, borderRadius: '0 0 12px 12px' }}>
                {I.filter} Paramètres
              </button>
            </div>
          )}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div onClick={onOpenSearch} className="clickable-action" style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer' }}>{I.search}</div>
          <div onClick={() => { setUnreadCount(0); navigate('/notifications') }} className="clickable-action" style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', color: '#fff' }}>
            {I.bell}
            {unreadCount > 0 && (
              <span style={{ position: 'absolute', top: 8, right: 9, width: 6, height: 6, borderRadius: '50%', background: EYESPAY.yellow, boxShadow: '0 0 4px rgba(250,204,21,0.3)' }} />
            )}
          </div>
        </div>
      </div>

      <div style={{ position: 'relative', padding: '34px 16px 0', color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 14, opacity: 0.78, fontWeight: 500 }}>{account ? account.label : 'Solde total'}</span>
          <span style={{ padding: '3px 9px', borderRadius: 999, background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.18)', fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.85)', whiteSpace: 'nowrap' }}>
            {account ? account.sub : 'XOF'}
          </span>
          <div onClick={() => setHide(h => !h)} className="clickable-action" style={{ marginLeft: 'auto', width: 32, height: 32, borderRadius: '50%', background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
            {hide
              ? <Icon d="M3 3l18 18M10.5 10.5a2 2 0 0 0 3 3M9.4 5.5a10 10 0 0 1 12.6 6.5 9.8 9.8 0 0 1-3 4.2M6.6 6.6A10 10 0 0 0 2 12s4 7 10 7a9.6 9.6 0 0 0 4-1" size={16} stroke={1.6} />
              : I.eye}
          </div>
        </div>
        <div style={{ marginTop: 6, display: 'flex', alignItems: 'baseline', gap: 8, whiteSpace: 'nowrap' }}>
          {isLoading ? (
            <BalanceSkeleton />
          ) : (
            <>
              <span style={{ fontSize: 56, fontWeight: 800, letterSpacing: -2.2, lineHeight: 0.95, whiteSpace: 'nowrap' }}>
                {hide ? <span style={{ letterSpacing: 6 }}>•••••••</span> : (account ? account.big : '0')}
              </span>
              <span style={{ fontSize: 18, opacity: 0.65, fontWeight: 700 }}>XOF</span>
            </>
          )}
        </div>
        <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 10 }}>
          {account?.big !== '0' && account?.big != null ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Sparkline data={sparkData} w={56} h={18} color={EYESPAY.greenLime} />
              <span style={{ fontSize: 14, fontWeight: 700, color: EYESPAY.greenLime }}>{account.delta}</span>
            </div>
          ) : (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 9px', borderRadius: 999, background: 'rgba(0,0,0,0.32)', border: `1px solid ${EYESPAY.yellow}55`, fontSize: 10, fontWeight: 800, color: EYESPAY.yellow }}>
              🎁 +5 000 quand tu déposes
            </span>
          )}
        </div>
      </div>
      <div style={{ height: 60 }} />
    </div>
  )
}

// ── Account switcher ──────────────────────────────────────────
export function AccountSwitcher({ accent, accounts, activeIdx, onChange }) {
  return (
    <div style={{ marginTop: -28, padding: '0 16px', position: 'relative', zIndex: 4 }}>
      <div style={{ display: 'flex', gap: 4, padding: 4, borderRadius: 18, background: 'rgba(10,26,19,0.78)', backdropFilter: 'blur(24px) saturate(160%)', border: '1px solid rgba(255,255,255,0.10)', boxShadow: '0 18px 40px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)' }}>
        {accounts.map((a, i) => {
          const active = i === activeIdx
          return (
            <div key={a.label} onClick={() => onChange(i)} className="clickable-action" style={{ flex: 1, padding: '8px 4px', borderRadius: 14, background: active ? '#fff' : 'transparent', color: active ? '#06231a' : 'rgba(255,255,255,0.65)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, boxShadow: active ? `0 6px 14px ${accent}40` : 'none', transition: 'background 0.2s' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ fontSize: 14 }}>{a.emoji}</span>
                <span style={{ fontSize: 10, fontWeight: 800, whiteSpace: 'nowrap' }}>{a.label}</span>
              </div>
              <span style={{ fontSize: 14, fontWeight: 800, letterSpacing: -0.2, whiteSpace: 'nowrap', opacity: active ? 1 : 0.75 }}>{a.short}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── Illustration dépôt ────────────────────────────────────────
function IllusDeposit({ accent }) {
  return (
    <svg width="52" height="52" viewBox="0 0 64 64" fill="none">
      <rect x="6" y="18" width="52" height="36" rx="8" fill={`${accent}26`} stroke="#06231a" strokeWidth="1.5" />
      <path d="M6 28 Q 32 18 58 28" stroke="#06231a" strokeWidth="1.5" fill="none" opacity="0.4" />
      <circle cx="46" cy="38" r="5" fill="#06231a" />
      <rect x="14" y="10" width="32" height="10" rx="4" fill="#fff" opacity="0.85" />
      <path d="M22 38v4M28 38v6M16 38v3" stroke="#06231a" strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />
    </svg>
  )
}

// ── Account KPIs — adaptatif selon hasDeposit ─────────────────
export function AccountKpis({ accent, account, isLoading, hasDeposit = true, transactions = [] }) {
  const navigate = useNavigate()

  const kpiValues = React.useMemo(() => {
    const recu   = transactions.filter(t => t.pos).reduce((s, t) => s + (Number(t.amt) || 0), 0)
    const envoye = transactions.filter(t => !t.pos && t.tag !== 'Frais').reduce((s, t) => s + (Number(t.amt) || 0), 0)
    const frais  = transactions.filter(t => t.tag === 'Frais').reduce((s, t) => s + (Number(t.amt) || 0), 0)
    return { recu, envoye, frais }
  }, [transactions])

  if (isLoading) {
    return (
      <div style={{ padding: '14px 16px 0', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        {[1, 2, 3].map(i => <div key={i} className="shimmer-bg" style={{ height: 52, borderRadius: 12 }} />)}
      </div>
    )
  }

  // Scénario C : pas de dépôt → gros bloc vert CTA
  if (account.kind === 'wallet' && !hasDeposit) {
    return (
      <div style={{ padding: '14px 16px 0' }}>
        <div onClick={() => navigate('/recharge')} className="clickable-action" style={{
          padding: 16, borderRadius: 22,
          background: `linear-gradient(150deg, ${accent}, ${EYESPAY.greenMid})`,
          color: '#06231a', position: 'relative', overflow: 'hidden',
          boxShadow: `0 18px 40px ${accent}44, inset 0 1px 0 rgba(255,255,255,0.30)`,
          WebkitTapHighlightColor: 'transparent',
        }}>
          <div style={{ position: 'absolute', top: -24, right: -24, width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,255,255,0.18)' }} />
          <div style={{ position: 'absolute', top: 14, right: 14, padding: '4px 9px', borderRadius: 999, background: '#06231a', color: accent, fontSize: 9, fontWeight: 900, letterSpacing: 0.5, textTransform: 'uppercase' }}>Bonus +5 000</div>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', gap: 14 }}>
            <IllusDeposit accent={accent} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, fontWeight: 800, opacity: 0.7, letterSpacing: 0.4, textTransform: 'uppercase' }}>1er dépôt</div>
              <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: -0.6, lineHeight: 1.1, marginTop: 2 }}>Active ton portefeuille</div>
              <div style={{ fontSize: 11, opacity: 0.75, marginTop: 4 }}>À partir de 2 000 XOF · bonus crédité auto</div>
            </div>
          </div>
          <div style={{ marginTop: 14, padding: '12px 14px', borderRadius: 14, background: '#06231a', color: accent, fontWeight: 800, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, position: 'relative' }}>
            Recharger <Icon d="m9 6 6 6-6 6" size={14} stroke={2.6} />
          </div>
        </div>
      </div>
    )
  }

  if (account.kind === 'wallet') {
    const chips = [
      { l: 'Reçu',   v: `+${fmt(kpiValues.recu)}`,   c: accent },
      { l: 'Envoyé', v: `- ${fmt(kpiValues.envoye)}`, c: EYESPAY.textSoft },
      { l: 'Frais',  v: fmt(kpiValues.frais),          c: EYESPAY.textSoft },
    ]
    return (
      <div style={{ padding: '14px 16px 0', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        {chips.map((k, i) => (
          <div key={i} style={{ padding: 10, borderRadius: 12, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>{k.l}</div>
            <div style={{ fontSize: 14, fontWeight: 800, color: k.c, marginTop: 2, whiteSpace: 'nowrap' }}>{k.v}</div>
          </div>
        ))}
      </div>
    )
  }
  if (account.kind === 'savings') {
    return (
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{ padding: '12px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: `1px solid ${accent}33` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>Objectif Iko · 290 000</div>
            <div style={{ fontSize: 14, color: accent, fontWeight: 800 }}>62%</div>
          </div>
          <div style={{ height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
            <div style={{ width: '62%', height: '100%', background: `linear-gradient(90deg, ${accent}, ${EYESPAY.greenLime})`, boxShadow: `0 0 8px ${accent}66` }} />
          </div>
          <div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between', fontSize: 10, fontWeight: 700, color: EYESPAY.textSoft }}>
            <span>180 000 atteints</span><span>+ 5 000 / sem.</span><span>Août 2026</span>
          </div>
        </div>
      </div>
    )
  }
  return (
    <div style={{ padding: '14px 16px 0' }}>
      <div style={{ padding: '12px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: `1px solid ${accent}33`, display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 36, height: 36, borderRadius: 11, background: `${accent}1f`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{I.users}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>Famille · cycle 4/8</div>
          <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', marginTop: 1 }}>Prochain versement dans 4 jours</div>
        </div>
        <span onClick={() => navigate('/send')} className="clickable-action" style={{ padding: '4px 10px', borderRadius: 999, background: accent, color: '#06231a', fontSize: 10, fontWeight: 800, whiteSpace: 'nowrap' }}>Payer 25k</span>
      </div>
    </div>
  )
}

// ── Quick actions ─────────────────────────────────────────────
export function QuickActions({ accent, hasDeposit = true, kpiVisible = true, plusOpen, onPlusToggle }) {
  const navigate = useNavigate()
  const acts = [
    { l: 'Envoyer',   ic: I.send,    c: accent,         to: '/send' },
    { l: 'Recevoir',  ic: I.arrowDL, c: EYESPAY.yellow, to: '/receive' },
    { l: 'Payer',     ic: I.qr,      c: EYESPAY.blue,   to: '/qr' },
    { l: 'Recharger', ic: I.plus,    c: EYESPAY.rose,   to: '/recharge', hot: !hasDeposit && kpiVisible },
  ]
  return (
    <div style={{ marginTop: 24, padding: '0 16px', display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 8 }}>
      {acts.map((a, i) => (
        <div key={i} onClick={() => a.to && navigate(a.to)} className="clickable-action" style={{ padding: '12px 4px 10px', borderRadius: 18, background: a.hot ? `${a.c}1f` : 'rgba(255,255,255,0.045)', border: a.hot ? `1px solid ${a.c}66` : '1px solid rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, WebkitTapHighlightColor: 'transparent', position: 'relative' }}>
          {a.hot && <span style={{ position: 'absolute', top: -3, right: -3, width: 9, height: 9, borderRadius: '50%', background: a.c, boxShadow: `0 0 7px ${a.c}` }} />}
          <div style={{ width: 34, height: 34, borderRadius: 11, background: `${a.c}1f`, color: a.c, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 14px ${a.c}33` }}>{a.ic}</div>
          <span style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.82)' }}>{a.l}</span>
        </div>
      ))}
      {/* Bouton Plus avec animation */}
      <PlusButton accent={accent} open={plusOpen} onToggle={onPlusToggle} />
    </div>
  )
}

// ── Insights bento — adaptatif ────────────────────────────────
export function InsightsBento({ accent, hasDeposit = true, transactions = [], onOpenObjectif }) {
  const W = 132, H = 56

  // Construire la courbe depuis les vraies transactions de la semaine
  const weeklyPoints = React.useMemo(() => {
    const days = [0, 0, 0, 0, 0, 0, 0] // L M M J V S D
    const now = new Date()
    const startOfWeek = new Date(now)
    startOfWeek.setDate(now.getDate() - ((now.getDay() + 6) % 7)) // Lundi
    startOfWeek.setHours(0, 0, 0, 0)
    transactions.forEach(tx => {
      if (!tx.iso) return
      const d = new Date(tx.iso)
      if (d < startOfWeek) return
      const dayIdx = (d.getDay() + 6) % 7
      if (tx.pos) days[dayIdx] += Number(tx.amt) || 0
    })
    return days
  }, [transactions])

  const maxVal = Math.max(...weeklyPoints, 1)
  const cur  = weeklyPoints.map((v, i) => [i / 6 * W, H - (v / maxVal) * H * 0.85 - 4])
  const prev = [30, 25, 32, 30, 38, 35, 42].map((v, i) => [i / 6 * W, H - v / 60 * H * 0.85 - 4])
  return (
    <div style={{ marginTop: 24, padding: '0 16px', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 10 }}>
      <div style={{ padding: 14, borderRadius: 20, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
          <div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Cette semaine</div>
            <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: -0.6, marginTop: 2 }}>
              {hasDeposit
                ? `+ ${fmt(weeklyPoints.reduce((s, v) => s + v, 0))}`
                : 'Démarre'}
            </div>
          </div>
          {hasDeposit && weeklyPoints.some(v => v > 0) && <div style={{ fontSize: 10, color: accent, fontWeight: 700, background: `${accent}1a`, padding: '3px 7px', borderRadius: 999 }}>↗</div>}
        </div>
        {hasDeposit ? (
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
            <path d={smoothPath(prev)} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.4" strokeDasharray="3 3" />
            <path d={smoothPath(cur)} fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        ) : (
          <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
            <path d="M0 40 Q 33 30 66 36 T 132 22" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.6" strokeDasharray="4 4" />
          </svg>
        )}
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: EYESPAY.textDim, marginTop: 4, fontWeight: 600 }}>
          <span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span><span>D</span>
        </div>
      </div>
      <div
        onClick={onOpenObjectif}
        className="clickable-action"
        style={{ padding: 14, borderRadius: 20, background: 'linear-gradient(160deg, rgba(250,204,21,0.16), rgba(250,204,21,0.04))', border: '1px solid rgba(250,204,21,0.25)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', WebkitTapHighlightColor: 'transparent', position: 'relative', overflow: 'hidden' }}>
        <div style={{ fontSize: 10, color: EYESPAY.yellowSoft, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, alignSelf: 'flex-start' }}>Objectif</div>
        <svg width="78" height="78" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(250,204,21,0.22)" strokeWidth="6" strokeDasharray={hasDeposit ? undefined : '4 5'} />
          {hasDeposit && (
            <circle cx="40" cy="40" r="32" fill="none" stroke={EYESPAY.yellow} strokeWidth="6"
              strokeDasharray={`${2 * Math.PI * 32 * 0.62} ${2 * Math.PI * 32}`}
              strokeLinecap="round" transform="rotate(-90 40 40)" />
          )}
          <text x="40" y="46" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">{hasDeposit ? '62%' : '+'}</text>
        </svg>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{hasDeposit ? '180k / 290k' : 'Définir'}</div>
        {!hasDeposit && (
          <div style={{ position: 'absolute', bottom: 6, right: 7, fontSize: 8, color: EYESPAY.yellow, fontWeight: 800, opacity: 0.7 }}>+ Créer →</div>
        )}
      </div>
    </div>
  )
}

// ── Tontines — invitation si 0, actif si rejoint ──────────────
function fmtEcheanceHome(iso) {
  if (!iso) return '—'
  const diff = Math.ceil((new Date(iso) - Date.now()) / 86400000)
  if (diff < 0) return 'Expiré'
  if (diff === 0) return "auj."
  if (diff === 1) return '1j'
  if (diff < 7) return `${diff}j`
  return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })
}

export function TontinesSection({ accent, hasTontine }) {
  const navigate = useNavigate()
  const { userId } = getSession()
  const [tontines, setTontines] = React.useState(null) // null = chargement

  React.useEffect(() => {
    api.getTontines()
      .then(data => {
        const list = Array.isArray(data) ? data : (data?.data ?? [])
        const mine = list.filter(t =>
          t.adminId === userId || (t.membres || []).includes(userId)
        ).filter(t => t.statut !== 'CLOTURE')
        setTontines(mine)
      })
      .catch(() => setTontines([]))
  }, [userId])

  // Pendant le chargement, ne rien afficher pour éviter un flash trompeur
  if (tontines === null) return null

  // hasTontine est dérivé du réel ; le prop sert seulement de forçage éventuel
  const showActive = tontines.length > 0
  const first = tontines[0]

  if (!showActive) {
    return (
      <div style={{ marginTop: 24, padding: '0 16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Tontines</div>
            <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>0 active</div>
          </div>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '3px 9px', borderRadius: 999, background: `${EYESPAY.greenBright}26`, color: EYESPAY.greenBright, border: `1px solid ${EYESPAY.greenBright}55`, fontSize: 10, fontWeight: 800, letterSpacing: 0.4, textTransform: 'uppercase' }}>
            <span style={{ width: 5, height: 5, borderRadius: '50%', background: EYESPAY.greenBright, boxShadow: `0 0 6px ${EYESPAY.greenBright}` }} />
            Bonus +2 000
          </span>
        </div>
        {/* Bloc invitation illustré */}
        <div onClick={() => navigate('/tontine')} className="clickable-action" style={{ padding: 16, borderRadius: 22, background: `linear-gradient(135deg, ${accent}22, rgba(255,255,255,0.03))`, border: `1px solid ${accent}44`, position: 'relative', overflow: 'hidden', WebkitTapHighlightColor: 'transparent' }}>
          <div style={{ position: 'absolute', top: -30, right: -30, width: 130, height: 130, borderRadius: '50%', background: `radial-gradient(circle, ${accent}44 0%, transparent 70%)` }} />
          <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', gap: 14 }}>
            <svg width="56" height="56" viewBox="0 0 64 64" fill="none" style={{ flexShrink: 0 }}>
              <circle cx="22" cy="24" r="9" fill={`${accent}55`} stroke={accent} strokeWidth="1.5" />
              <circle cx="42" cy="24" r="9" fill={`${accent}33`} stroke={accent} strokeWidth="1.5" />
              <circle cx="32" cy="40" r="11" fill={accent} />
              <path d="M14 56c2-8 8-12 18-12s16 4 18 12" stroke={accent} strokeWidth="1.5" fill="none" />
              <path d="M28 40l3 3 5-5" stroke="#06231a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 10, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.6 }}>Étape suivante</span>
              </div>
              <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', letterSpacing: -0.3, marginTop: 4, lineHeight: 1.2 }}>Rejoindre ta 1re tontine</div>
              <div style={{ marginTop: 4, fontSize: 11, color: EYESPAY.textSoft, lineHeight: 1.45 }}>12 cercles ouverts près de Treichville. À partir de 5 000 XOF / mois.</div>
            </div>
          </div>
          <div style={{ marginTop: 14, padding: '11px 16px', borderRadius: 14, background: accent, color: '#06231a', fontWeight: 800, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, boxShadow: `0 10px 24px ${accent}40`, position: 'relative' }}>
            Voir les tontines <Icon d="m9 6 6 6-6 6" size={13} stroke={2.6} />
          </div>
        </div>
        <div style={{ marginTop: 8, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {[
            { name: 'Découvrir', sub: 'Cercles publics', ic: I.search, tint: EYESPAY.blue, to: '/tontine' },
            { name: 'Créer',     sub: 'Avec mes proches', ic: I.plus,  tint: EYESPAY.yellow, to: '/tontine' },
          ].map((t, i) => (
            <div key={i} onClick={() => navigate(t.to)} className="clickable-action" style={{ padding: 12, borderRadius: 16, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 10, WebkitTapHighlightColor: 'transparent' }}>
              <div style={{ width: 36, height: 36, borderRadius: 11, background: `${t.tint}22`, color: t.tint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{t.ic}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{t.name}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted }}>{t.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div style={{ marginTop: 24, padding: '0 16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Tontines</div>
          <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>{tontines.length} active{tontines.length > 1 ? 's' : ''}</div>
        </div>
        <span onClick={() => navigate('/tontine')} className="clickable-action" style={{ fontSize: 13, color: accent, fontWeight: 600 }}>Gérer →</span>
      </div>
      {(() => {
        const cible = Number(first.montantCible) || 0
        const collecte = Number(first.montantCollecte) || 0
        const progress = cible > 0 ? Math.min(1, collecte / cible) : 0
        const nbMembres = (first.membres || []).length
        const adminNom = first.admin?.nom || ''
        return (
          <div onClick={() => navigate('/tontine')} className="clickable-action" style={{ padding: 16, borderRadius: 22, background: 'linear-gradient(110deg, #1a2e22 0%, #0a1a13 100%)', border: `1px solid ${accent}30`, display: 'flex', alignItems: 'center', gap: 14, position: 'relative', overflow: 'hidden', WebkitTapHighlightColor: 'transparent' }}>
            <div style={{ position: 'absolute', top: -30, right: -30, width: 110, height: 110, borderRadius: '50%', background: `radial-gradient(circle, ${accent}55 0%, transparent 70%)` }} />
            <svg width="64" height="64" viewBox="0 0 64 64" style={{ position: 'relative', flexShrink: 0 }}>
              <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="5" />
              <circle cx="32" cy="32" r="26" fill="none" stroke={accent} strokeWidth="5"
                strokeDasharray={`${2 * Math.PI * 26 * progress} ${2 * Math.PI * 26}`}
                strokeLinecap="round" transform="rotate(-90 32 32)" />
              <text x="32" y="36" textAnchor="middle" fill="#fff" fontSize="13" fontWeight="700">{Math.round(progress * 100)}%</text>
            </svg>
            <div style={{ flex: 1, position: 'relative', minWidth: 0 }}>
              <div style={{ fontSize: 13, color: EYESPAY.textMuted, marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{first.nom}</div>
              <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Objectif {cible.toLocaleString('fr-FR')} XOF</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {adminNom && (
                  <div style={{ display: 'flex' }}>
                    <Avatar name={adminNom} size={18} ring="#0a1a13" />
                  </div>
                )}
                <span style={{ fontSize: 11, color: accent, fontWeight: 600 }}>
                  {nbMembres} membre{nbMembres > 1 ? 's' : ''} · échéance {fmtEcheanceHome(first.dateEcheance)}
                </span>
              </div>
            </div>
            <div style={{ width: 34, height: 34, borderRadius: '50%', background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', flexShrink: 0 }}>{I.arrowUR}</div>
          </div>
        )
      })()}
    </div>
  )
}

// ── Boutiques proches ─────────────────────────────────────────
const HUE_MAP = ['Alimentation', 'Restauration', 'Santé', 'Mode', 'Électronique', 'Services']
function shopHue(categorie) {
  const idx = HUE_MAP.indexOf(categorie)
  return [145, 30, 200, 310, 260, 50][idx >= 0 ? idx : Math.abs((categorie || '').charCodeAt(0) % 6)]
}

export function BoutiquesSection({ accent }) {
  const navigate = useNavigate()
  const [shops, setShops] = React.useState([])
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    api.getBoutiques()
      .then(data => {
        const list = Array.isArray(data) ? data : (data?.data ?? [])
        setShops(list.slice(0, 6))
      })
      .catch(() => setShops([]))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div style={{ marginTop: 24 }}>
        <div style={{ padding: '0 16px', marginBottom: 10 }}>
          <div style={{ height: 10, width: 120, borderRadius: 5, background: 'rgba(255,255,255,0.06)' }} />
          <div style={{ height: 14, width: 180, borderRadius: 5, background: 'rgba(255,255,255,0.08)', marginTop: 6 }} />
        </div>
        <div style={{ display: 'flex', gap: 10, padding: '0 16px 4px', overflowX: 'hidden' }}>
          {[1, 2, 3].map(i => (
            <div key={i} className="shimmer-bg" style={{ flexShrink: 0, width: 180, height: 148, borderRadius: 18 }} />
          ))}
        </div>
      </div>
    )
  }

  if (shops.length === 0) return null

  return (
    <div style={{ marginTop: 24 }}>
      <div style={{ padding: '0 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Près de toi</div>
          <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>Boutiques partenaires</div>
        </div>
        <span onClick={() => navigate('/avis')} className="clickable-action" style={{ fontSize: 13, color: accent, fontWeight: 600 }}>Voir tout →</span>
      </div>
      <div style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '0 16px 4px', scrollSnapType: 'x mandatory', scrollbarWidth: 'none' }}>
        {shops.map((s, i) => {
          const hue = shopHue(s.categorie)
          const promo = s.remise ? `-${s.remise}%` : (s.cashback ? 'Cashback' : null)
          return (
            <div key={s.id ?? i} onClick={() => navigate(`/avis`)} className="clickable-action" style={{ flexShrink: 0, width: 180, borderRadius: 18, overflow: 'hidden', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', scrollSnapAlign: 'start', WebkitTapHighlightColor: 'transparent' }}>
              <div style={{ height: 90, position: 'relative', background: s.photoCouverture ? `url(${s.photoCouverture}) center/cover` : `linear-gradient(135deg, oklch(0.65 0.18 ${hue}), oklch(0.35 0.20 ${hue + 40}))`, display: 'flex', alignItems: 'flex-end', padding: 8 }}>
                {!s.photoCouverture && <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.05) 0 4px, transparent 4px 16px)' }} />}
                {promo && <span style={{ padding: '3px 8px', borderRadius: 999, background: accent, color: '#06231a', fontSize: 10, fontWeight: 800, position: 'relative' }}>{promo}</span>}
              </div>
              <div style={{ padding: '10px 12px' }}>
                <div style={{ fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{s.nom ?? s.name}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 2 }}>{s.categorie}</div>
                {s.note != null && (
                  <div style={{ marginTop: 6, fontSize: 10, color: EYESPAY.yellow, fontWeight: 700 }}>{'★'.repeat(Math.round(s.note))} {s.note.toFixed(1)}</div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── Activité amis ─────────────────────────────────────────────
export function SocialSection({ accent }) {
  const navigate = useNavigate()
  const [feed, setFeed] = React.useState([])
  const { userId } = React.useMemo(() => {
    try { return JSON.parse(localStorage.getItem('eyespay_session') || '{}') } catch { return {} }
  }, [])

  React.useEffect(() => {
    if (!userId) return
    api.getConversations(userId)
      .then(data => {
        const list = Array.isArray(data) ? data : (data?.data ?? [])
        // Garder les 3 conversations avec activité récente
        setFeed(list.filter(c => c.dernierMessage).slice(0, 3))
      })
      .catch(() => setFeed([]))
  }, [userId])

  if (feed.length === 0) return null

  return (
    <div style={{ marginTop: 24, padding: '0 16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Activité</div>
          <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>Tes contacts</div>
        </div>
        <span onClick={() => navigate('/messages')} className="clickable-action" style={{ fontSize: 13, color: accent, fontWeight: 600 }}>Messages →</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {feed.map((c, i) => {
          const name = c.contact?.nom || c.nom || '—'
          const msg  = c.dernierMessage?.contenu || ''
          const time = c.dernierMessage?.createdAt
            ? new Date(c.dernierMessage.createdAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
            : ''
          return (
            <div key={i} onClick={() => navigate('/messages')} className="clickable-action" style={{ padding: '12px 14px', borderRadius: 16, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', gap: 12, WebkitTapHighlightColor: 'transparent' }}>
              <Avatar name={name} size={36} ring={EYESPAY.bgDeep} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{name}</div>
                <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{msg}</div>
              </div>
              {time && <div style={{ fontSize: 10, color: EYESPAY.textDim, whiteSpace: 'nowrap' }}>{time}</div>}
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── Transactions ──────────────────────────────────────────────
function GhostTransactions({ accent }) {
  return (
    <>
      <div style={{ padding: '14px 14px', borderRadius: 16, background: 'rgba(255,255,255,0.04)', border: `1.5px dashed ${accent}44`, display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: `${accent}1f`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{I.arrowDL}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>Ta 1re transaction apparaîtra ici</div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 2 }}>Recharge, envoie ou paie pour démarrer</div>
        </div>
      </div>
      {[0, 1].map(i => (
        <div key={i} style={{ marginTop: 6, padding: '12px 14px', borderRadius: 16, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', gap: 12, opacity: 0.5 }}>
          <div style={{ width: 38, height: 38, borderRadius: 12, background: 'rgba(255,255,255,0.04)', flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <div style={{ height: 10, width: '60%', borderRadius: 5, background: 'rgba(255,255,255,0.08)' }} />
            <div style={{ marginTop: 4, height: 7, width: '35%', borderRadius: 5, background: 'rgba(255,255,255,0.06)' }} />
          </div>
          <div style={{ height: 12, width: 50, borderRadius: 5, background: 'rgba(255,255,255,0.08)' }} />
        </div>
      ))}
    </>
  )
}

export function TransactionsList({ accent, transactions, hasDeposit = true, hasTontine = true }) {
  const navigate = useNavigate()
  const isEmpty = transactions.length === 0

  // Transactions synthétiques "fraîches" pour les scénarios early-dashboard
  const syntheticTxs = React.useMemo(() => {
    if (!isEmpty) return null
    const txs = []
    if (hasDeposit) {
      txs.push({ id: null, to: '/wallet', who: '1er dépôt', tag: 'Orange Money · Auj.', amt: 10000, pos: true, ic: I.arrowDL, fresh: true, bonusTint: accent })
      txs.push({ id: null, to: '/wallet', who: 'Bonus de bienvenue', tag: '🎁 EyesPay · Auj.', amt: 5000, pos: true, ic: I.sparkle, fresh: false, bonusTint: EYESPAY.yellow })
    }
    if (hasTontine) {
      txs.push({ id: null, to: '/tontine', who: 'Tontine Bureau', tag: 'Versement · Auj.', amt: 25000, pos: false, ic: I.users, fresh: false, bonusTint: EYESPAY.blue })
    }
    return txs.length > 0 ? txs : null
  }, [isEmpty, hasDeposit, hasTontine, accent])

  const displayTxs = isEmpty ? (syntheticTxs || []) : transactions.slice(0, 6)
  const showGhost  = isEmpty && !syntheticTxs

  return (
    <div style={{ marginTop: 24, padding: '0 16px 100px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Historique</div>
          <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>Transactions récentes</div>
        </div>
        {displayTxs.length > 0 && (
          <span onClick={() => navigate('/wallet')} className="clickable-action" style={{ fontSize: 13, color: accent, fontWeight: 600 }}>Voir tout →</span>
        )}
      </div>
      {showGhost ? (
        <GhostTransactions accent={accent} />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {displayTxs.map((t, i) => (
            <div key={i} onClick={() => { if (t.id) navigate(`/transaction/${t.id}`); else if (t.to) navigate(t.to) }} className="clickable-action" style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 16, background: t.fresh ? `${accent}10` : 'rgba(255,255,255,0.04)', border: t.fresh ? `1px solid ${accent}44` : '1px solid rgba(255,255,255,0.06)', cursor: (t.id || t.to) ? 'pointer' : 'default', WebkitTapHighlightColor: 'transparent' }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: `${t.bonusTint || (t.pos ? accent : 'rgba(255,255,255,0.07)')}26`, color: t.bonusTint || (t.pos ? accent : 'rgba(255,255,255,0.85)'), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{t.ic}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{t.who}</span>
                  {t.fresh && <span style={{ padding: '1px 6px', borderRadius: 999, background: accent, color: '#06231a', fontSize: 8, fontWeight: 900, whiteSpace: 'nowrap' }}>NOUVEAU</span>}
                </div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{t.tag}{t.iso ? ` · ${formatTxDate(t.iso)}` : ''}</div>
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: t.pos ? (t.bonusTint || accent) : '#fff', whiteSpace: 'nowrap' }}>
                {t.pos ? '+' : '-'}{fmt(t.amt)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Export principal ──────────────────────────────────────────
export default function RegularHome({
  accent = EYESPAY.greenBright,
  heroStyle = 'topo',
  showInsights = true,
  showTontines = true,
  showBoutiques = true,
  showSocial = true,
  showAccounts = true,
  account,
  accounts,
  activeIdx,
  onAccountChange,
  isLoading,
  unreadCount,
  setUnreadCount,
  transactions,
  hasDeposit = true,
  hasTontine = true,
}) {
  const [plusOpen, setPlusOpen] = React.useState(false)
  const [objectifOpen, setObjectifOpen] = React.useState(false)
  const [searchOpen, setSearchOpen] = React.useState(false)

  return (
    <>
      <SearchOverlay
        accent={accent}
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        transactions={transactions}
      />
      {objectifOpen && (
        <ObjectifFlow
          accent={accent}
          onClose={() => setObjectifOpen(false)}
          onDone={() => setObjectifOpen(false)}
        />
      )}
      <PlusOverlay
        accent={accent}
        open={plusOpen}
        onClose={() => setPlusOpen(false)}
      />
      <Hero
        accent={accent}
        heroStyle={heroStyle}
        account={account}
        isLoading={isLoading}
        unreadCount={unreadCount}
        setUnreadCount={setUnreadCount}
        transactions={transactions}
        onOpenSearch={() => setSearchOpen(true)}
      />
      {showAccounts && (
        <AccountSwitcher
          accent={accent}
          accounts={accounts}
          activeIdx={activeIdx}
          onChange={onAccountChange}
        />
      )}
      <AccountKpis accent={accent} account={account} isLoading={isLoading} hasDeposit={hasDeposit} transactions={transactions} />
      <QuickActions
        accent={accent}
        hasDeposit={hasDeposit}
        kpiVisible={!(account?.kind === 'wallet' && !hasDeposit)}
        plusOpen={plusOpen}
        onPlusToggle={() => setPlusOpen(o => !o)}
      />
      {showInsights && <InsightsBento accent={accent} hasDeposit={hasDeposit} transactions={transactions} onOpenObjectif={() => setObjectifOpen(true)} />}
      {showTontines && <TontinesSection accent={accent} hasTontine={hasTontine} />}
      {showBoutiques && <BoutiquesSection accent={accent} />}
      {showSocial && <SocialSection accent={accent} />}
      <TransactionsList accent={accent} transactions={transactions} hasDeposit={hasDeposit} hasTontine={hasTontine} />
    </>
  )
}
