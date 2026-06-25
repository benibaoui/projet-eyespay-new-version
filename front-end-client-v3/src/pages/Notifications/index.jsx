import React from 'react'
import { useNavigate } from 'react-router-dom'
import { EYESPAY, Icon, I } from '../../shared/index.jsx'
import { api, getSession } from '../../services/api.js'
import { requestPushPermission, sendLocalNotif } from '../../services/usePushNotifs.js'
import { PageLoader } from '../../shared/index.jsx'

// ── Bandeau permission push ────────────────────────────────────
function PushPermBanner({ accent }) {
  const [status, setStatus] = React.useState(() => {
    if (!('Notification' in window)) return 'unsupported'
    return Notification.permission // 'default' | 'granted' | 'denied'
  })

  if (status === 'granted' || status === 'unsupported') return null

  async function handleEnable() {
    const result = await requestPushPermission()
    setStatus(result)
    if (result === 'granted') {
      // Notif de confirmation immédiate
      sendLocalNotif({
        title: 'EyesPay · Alertes activées',
        body: 'Tu seras notifié pour chaque paiement et activité importante.',
        tag: 'perm-confirm',
        url: '/notifications',
      })
    }
  }

  return (
    <div style={{
      margin: '12px 16px 0',
      padding: 14, borderRadius: 18,
      background: status === 'denied'
        ? 'rgba(251,113,133,0.08)'
        : `linear-gradient(140deg, ${accent}18, ${accent}08)`,
      border: status === 'denied'
        ? '1px solid rgba(251,113,133,0.28)'
        : `1px solid ${accent}44`,
      display: 'flex', alignItems: 'center', gap: 12,
    }}>
      <div style={{
        width: 38, height: 38, borderRadius: 12, flexShrink: 0,
        background: status === 'denied' ? 'rgba(251,113,133,0.14)' : `${accent}1f`,
        color: status === 'denied' ? EYESPAY.rose : accent,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 18,
      }}>
        {status === 'denied' ? '🔕' : I.bell}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>
          {status === 'denied' ? 'Notifications bloquées' : 'Activer les notifications'}
        </div>
        <div style={{ fontSize: 10, color: EYESPAY.textSoft, marginTop: 2, lineHeight: 1.4 }}>
          {status === 'denied'
            ? 'Autorise-les dans Réglages › Notifications › EyesPay'
            : 'Reçois les paiements et alertes tontine en temps réel'}
        </div>
      </div>
      {status !== 'denied' && (
        <div
          onClick={handleEnable}
          style={{
            padding: '7px 13px', borderRadius: 999, flexShrink: 0,
            background: accent, color: '#06231a', fontSize: 11, fontWeight: 800,
            cursor: 'pointer', WebkitTapHighlightColor: 'transparent',
            boxShadow: `0 6px 16px ${accent}55`,
          }}>
          Activer
        </div>
      )}
    </div>
  )
}

// ── Helpers ────────────────────────────────────────────────────
function NotifBadge({ label, tone, pulse }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '5px 11px', borderRadius: 999,
      background: `${tone}1f`, border: `1px solid ${tone}55`,
      fontSize: 10, fontWeight: 800, color: tone,
    }}>
      {pulse && (
        <span style={{
          width: 5, height: 5, borderRadius: '50%',
          background: tone, boxShadow: `0 0 6px ${tone}`,
          flexShrink: 0,
        }} />
      )}
      {label}
    </div>
  )
}

// ── Tab bar ────────────────────────────────────────────────────
const TABS = ['Tout', 'Paiements', 'Tontines', 'Système']
const TAB_CATS = [null, ['Reçu', 'Dépôt', 'Paiement'], ['Tontine'], ['Bonus', 'Sécurité', 'Système', 'Promo', 'Communauté']]

function NotifTabs({ active, onChange }) {
  return (
    <div style={{ padding: '14px 16px 0' }}>
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', scrollbarWidth: 'none' }}>
        {TABS.map((t, i) => (
          <button key={t} onClick={() => onChange(i)} style={{
            flexShrink: 0, padding: '7px 14px', borderRadius: 999,
            background: i === active ? '#fff' : 'rgba(255,255,255,0.05)',
            color: i === active ? '#06231a' : EYESPAY.textSoft,
            fontSize: 11, fontWeight: 800, whiteSpace: 'nowrap',
            border: i === active ? 'none' : '1px solid rgba(255,255,255,0.08)',
            cursor: 'pointer', WebkitTapHighlightColor: 'transparent',
          }}>{t}</button>
        ))}
      </div>
    </div>
  )
}

// ── Notif item ─────────────────────────────────────────────────
function NotifItem({ icon, tint, cat, title, body, time, unread, featured, onPress }) {
  return (
    <div onClick={onPress} style={{
      padding: 14, borderRadius: 18, cursor: onPress ? 'pointer' : 'default',
      background: featured
        ? `linear-gradient(135deg, ${tint}22 0%, rgba(255,255,255,0.03) 100%)`
        : unread ? 'rgba(74,222,128,0.06)' : 'rgba(255,255,255,0.03)',
      border: featured
        ? `1px solid ${tint}44`
        : unread ? `1px solid ${tint}33` : '1px solid rgba(255,255,255,0.05)',
      position: 'relative',
      WebkitTapHighlightColor: 'transparent',
    }}>
      {(unread || featured) && (
        <div style={{
          position: 'absolute', top: 14, left: featured ? 14 : 4,
          width: featured ? 6 : 4, height: featured ? 6 : 4, borderRadius: '50%',
          background: tint, boxShadow: `0 0 6px ${tint}`,
        }} />
      )}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, paddingLeft: featured ? 14 : 0 }}>
        <div style={{
          width: featured ? 36 : 32, height: featured ? 36 : 32,
          borderRadius: featured ? 12 : 10,
          background: `${tint}1f`, color: tint,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0, fontSize: featured ? 18 : 16, lineHeight: 1,
        }}>{icon}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6, alignItems: 'baseline' }}>
            <span style={{ fontSize: 9, fontWeight: 800, color: tint, textTransform: 'uppercase', letterSpacing: 0.6 }}>{cat}</span>
            <span style={{ fontSize: featured ? 10 : 9, color: EYESPAY.textMuted, fontWeight: 600, flexShrink: 0 }}>{time}</span>
          </div>
          <div style={{ marginTop: 3, fontSize: featured ? 13 : 12, fontWeight: 800, color: '#fff', lineHeight: 1.25 }}>{title}</div>
          <div style={{ marginTop: 4, fontSize: featured ? 11 : 10, color: EYESPAY.textSoft, lineHeight: 1.45 }}>{body}</div>
          {featured && (
            <div style={{
              marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 4,
              padding: '5px 11px', borderRadius: 999,
              background: tint, color: '#06231a', fontSize: 10, fontWeight: 800,
            }}>Voir mon solde {I.chev}</div>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Construire les notifs depuis l'historique wallet réel ──────
function buildNotifsFromHistory(txList, walletId) {
  if (!Array.isArray(txList) || txList.length === 0) return []
  const accent = EYESPAY.greenBright
  return txList.slice(0, 20).map((tx) => {
    const isReceived = tx.recepteurId === walletId || tx.type === 'RECEPTION'
    const amount = Number(tx.montant || 0)
    const fmtAmt = amount.toLocaleString('fr-FR') + ' XOF'
    const d = new Date(tx.date ?? tx.createdAt)
    const now = new Date()
    const diffH = Math.floor((now - d) / 3600000)
    const timeStr = diffH < 1 ? 'à l\'instant' : diffH < 24 ? `il y a ${diffH}h` : `il y a ${Math.floor(diffH / 24)}j`
    if (tx.type === 'VERSEMENT' || tx.type === 'TONTINE') {
      return { icon: I.users, tint: EYESPAY.yellow, cat: 'Tontine', time: timeStr, unread: diffH < 2, featured: false, title: `Versement tontine · ${fmtAmt}`, body: 'Contribution validée' }
    }
    if (isReceived) {
      return { icon: I.arrowDL, tint: accent, cat: 'Reçu', time: timeStr, unread: diffH < 2, featured: false, title: `${tx.expediteur?.nom ?? 'Quelqu\'un'} t\'a envoyé ${fmtAmt}`, body: tx.motif || '' }
    }
    if (tx.type === 'PAIEMENT') {
      return { icon: I.shop, tint: EYESPAY.blue, cat: 'Paiement', time: timeStr, unread: false, featured: false, title: `Paiement de ${fmtAmt}`, body: tx.recepteur?.nom ?? '' }
    }
    return { icon: I.arrowUR, tint: EYESPAY.textSoft, cat: 'Paiement', time: timeStr, unread: false, featured: false, title: `Envoi de ${fmtAmt}`, body: tx.recepteur?.nom ?? '' }
  })
}

// ══════════════════════════════════════════════════════════════
// ÉTAT VIDE — J0 (aucune notification)
// ══════════════════════════════════════════════════════════════
function EmptyState({ accent }) {
  const types = [
    { icon: I.arrowDL, label: 'Paiements & transferts', sub: 'Argent envoyé, reçu, en attente', tint: accent },
    { icon: I.users,   label: 'Activité des tontines',  sub: 'Tirages, versements, rappels',    tint: EYESPAY.yellow },
    { icon: I.zap,     label: 'Promotions EyesPay',     sub: 'Bonus, parrainage, cashback',     tint: EYESPAY.blue },
    { icon: <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" size={14} />,
                       label: 'Sécurité',               sub: 'Connexion, PIN, 2FA',             tint: EYESPAY.rose },
  ]
  return (
    <>
      <div style={{ padding: '32px 22px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <div style={{
          width: 140, height: 140, borderRadius: 32, marginBottom: 18,
          background: `radial-gradient(circle at 50% 40%, ${accent}22 0%, rgba(255,255,255,0.03) 70%)`,
          border: `1px solid ${accent}22`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="84" height="84" viewBox="0 0 84 84" fill="none">
            <path d="M22 38a20 20 0 1 1 40 0v16l5 8H17l5-8z" fill={`${accent}22`} stroke={accent} strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M36 66a6 6 0 0 0 12 0" stroke={accent} strokeWidth="1.5" fill="none" />
            <text x="66" y="32" textAnchor="middle" fill={accent} fontSize="16" fontWeight="900" opacity="0.55">z</text>
            <text x="74" y="22" textAnchor="middle" fill={accent} fontSize="11" fontWeight="900" opacity="0.35">z</text>
          </svg>
        </div>
        <div style={{ fontSize: 10, fontWeight: 800, color: accent, textTransform: 'uppercase', letterSpacing: 0.8 }}>Tout est calme</div>
        <div style={{ marginTop: 6, fontSize: 20, fontWeight: 800, color: '#fff', letterSpacing: -0.4, maxWidth: 260, lineHeight: 1.2 }}>Aucune notification</div>
        <div style={{ marginTop: 8, fontSize: 12, color: EYESPAY.textSoft, maxWidth: 280, lineHeight: 1.5 }}>
          Tu seras alerté en temps réel pour chaque paiement, transaction et activité importante.
        </div>
        <div style={{
          marginTop: 18, display: 'inline-flex', alignItems: 'center', gap: 4,
          padding: '12px 18px', borderRadius: 14,
          background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
          color: '#06231a', fontWeight: 800, fontSize: 13,
          boxShadow: `0 14px 28px ${accent}55`,
        }}>
          Personnaliser mes alertes {I.chev}
        </div>
      </div>
      <div style={{ padding: '8px 16px 0' }}>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
          Types d'alertes — Ce que tu recevras
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {types.map((s, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '11px 12px', borderRadius: 14,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
            }}>
              <div style={{ width: 32, height: 32, borderRadius: 10, background: `${s.tint}1f`, color: s.tint, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{s.icon}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{s.label}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{s.sub}</div>
              </div>
              <div style={{ width: 32, height: 18, borderRadius: 999, background: 'rgba(255,255,255,0.10)', position: 'relative' }}>
                <div style={{ position: 'absolute', top: 2, left: 2, width: 14, height: 14, borderRadius: '50%', background: '#fff' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

// ══════════════════════════════════════════════════════════════
// PREMIÈRES NOTIFS — J1 (mock + réelles fusionnées)
// ══════════════════════════════════════════════════════════════
function FirstState({ accent, realItems, navigate }) {
  const welcome = {
    icon: '👋', tint: accent, cat: 'Système',
    title: 'Bienvenue sur EyesPay',
    body: 'Ton compte est prêt. Envoie, reçois et gère ton argent en toute sécurité.',
    time: 'à l\'instant', featured: true,
    onPress: () => navigate('/'),
  }
  const security = {
    icon: <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" size={16} />,
    tint: EYESPAY.yellow, cat: 'Sécurité',
    title: 'Sécurise ton compte avec un code PIN',
    body: 'Protège tes paiements avec un code secret à 4 chiffres.',
    time: 'à l\'instant', unread: false,
    onPress: () => navigate('/profile'),
  }
  const items = [welcome, ...realItems.slice(0, 3), security]

  return (
    <div style={{ padding: '14px 16px 0' }}>
      <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
        Aujourd'hui · {items.length} nouveautés
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {items.map((n, i) => <NotifItem key={i} {...n} />)}
      </div>
      <div style={{ padding: '14px 0 4px' }}>
        <div style={{
          padding: '11px 14px', borderRadius: 14,
          background: 'rgba(96,165,250,0.10)', border: '1px solid rgba(96,165,250,0.25)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <Icon d="M3 3v6h6M21 12a9 9 0 0 1-15 6.7L3 21" size={16} style={{ color: EYESPAY.blue }} />
          <div style={{ flex: 1, fontSize: 11, color: '#fff', lineHeight: 1.4 }}>
            Tire vers le bas pour rafraîchir le fil.
          </div>
        </div>
      </div>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════
// FIL ACTIF — J7+ (réel + structuré par date)
// ══════════════════════════════════════════════════════════════
function ActiveState({ accent, realItems, unreadCount, navigate }) {
  // Grouper par date relative
  const today = [], yesterday = [], week = []
  realItems.forEach(item => {
    if (item.time === 'à l\'instant' || item.time?.includes('h')) today.push(item)
    else if (item.time?.includes('Hier')) yesterday.push(item)
    else week.push(item)
  })
  const groups = [
    { label: 'Aujourd\'hui', items: today },
    { label: 'Hier', items: yesterday },
    { label: 'Cette semaine', items: week },
  ].filter(g => g.items.length > 0)

  return (
    <>
      <div style={{ padding: '14px 16px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <NotifBadge label={`${unreadCount} non lue${unreadCount > 1 ? 's' : ''}`} tone={accent} pulse />
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 11, color: EYESPAY.textSoft, fontWeight: 700 }}>
          Tout marquer ✓
        </button>
      </div>
      {groups.map((g, gi) => (
        <div key={gi} style={{ padding: '16px 16px 0' }}>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>{g.label}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {g.items.map((n, i) => <NotifItem key={i} {...n} />)}
          </div>
        </div>
      ))}
      <div style={{ height: 20 }} />
    </>
  )
}

// ══════════════════════════════════════════════════════════════
// PAGE PRINCIPALE
// ══════════════════════════════════════════════════════════════
export default function Notifications() {
  const navigate = useNavigate()
  const accent = EYESPAY.greenBright
  const [tab, setTab] = React.useState(0)
  const [loading, setLoading] = React.useState(true)
  const [realItems, setRealItems] = React.useState([])
  const [notifState, setNotifState] = React.useState('empty')

  React.useEffect(() => {
    const { walletId } = getSession()
    if (!walletId) { setLoading(false); return }
    api.getWalletHistory(walletId)
      .then(data => {
        const list = Array.isArray(data) ? data : (data?.data ?? [])
        const items = buildNotifsFromHistory(list, walletId)
        setRealItems(items)
        if (items.length >= 5)       setNotifState('active')
        else if (items.length >= 1)  setNotifState('first')
        else                         setNotifState('empty')
      })
      .catch(() => setNotifState('empty'))
      .finally(() => setLoading(false))
  }, [])

  // Filtrage par tab
  const cats = TAB_CATS[tab]
  const filtered = cats ? realItems.filter(n => cats.includes(n.cat)) : realItems
  const unreadCount = realItems.filter(n => n.unread).length

  if (loading) return <PageLoader label="Chargement des notifications" accent={accent} />

  return (
    <div style={{ minHeight: '100%', background: EYESPAY.bgDeep, color: EYESPAY.text, fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Top bar */}
      <div style={{ padding: 'calc(env(safe-area-inset-top, 44px) + 14px) 16px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button onClick={() => navigate(-1)} style={{
            width: 40, height: 40, borderRadius: '50%',
            background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', cursor: 'pointer',
          }}>{I.back}</button>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: -0.3 }}>Notifications</div>
          </div>
          {unreadCount > 0 && (
            <div style={{
              minWidth: 22, height: 22, borderRadius: 999, padding: '0 6px',
              background: accent, color: '#06231a', fontSize: 11, fontWeight: 800,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{unreadCount}</div>
          )}
        </div>
      </div>

      <PushPermBanner accent={accent} />
      <NotifTabs active={tab} onChange={setTab} />

      <div style={{ paddingBottom: 'calc(100px + env(safe-area-inset-bottom, 0px))' }}>
        {tab === 0 ? (
          <>
            {notifState === 'empty' && <EmptyState accent={accent} />}
            {notifState === 'first' && <FirstState accent={accent} realItems={realItems} navigate={navigate} />}
            {notifState === 'active' && <ActiveState accent={accent} realItems={realItems} unreadCount={unreadCount} navigate={navigate} />}
          </>
        ) : filtered.length === 0 ? (
          <div style={{ padding: '40px 16px', textAlign: 'center' }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>🔕</div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Aucune notification ici</div>
            <div style={{ marginTop: 6, fontSize: 13, color: EYESPAY.textMuted }}>Pas encore d'activité dans cette catégorie.</div>
          </div>
        ) : (
          <div style={{ padding: '14px 16px 0', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 4 }}>
              {TABS[tab]} · {filtered.length} notification{filtered.length > 1 ? 's' : ''}
            </div>
            {filtered.map((n, i) => <NotifItem key={i} {...n} />)}
          </div>
        )}
      </div>
    </div>
  )
}
