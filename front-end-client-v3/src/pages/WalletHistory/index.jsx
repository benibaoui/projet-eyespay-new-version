import React from 'react'
import { useNavigate } from 'react-router-dom'
import { EYESPAY, Icon, I, fmt, PageLoader } from '../../shared/index.jsx'
import { api, getSession } from '../../services/api.js'

function formatTxDate(isoString) {
  const d = new Date(isoString)
  const now = new Date()
  const isToday = d.toDateString() === now.toDateString()
  const yesterday = new Date(now); yesterday.setDate(now.getDate() - 1)
  const isYesterday = d.toDateString() === yesterday.toDateString()
  const time = d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
  if (isToday) return `Auj. ${time}`
  if (isYesterday) return `Hier ${time}`
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) + ` ${time}`
}

// ── Balance card (design officiel) ───────────────────────────
function WalletBalanceCard({ accent, balance, delta, activated }) {
  return (
    <div style={{ padding: '14px 16px 0' }}>
      <div style={{
        padding: 16, borderRadius: 22,
        background: `linear-gradient(155deg, ${accent}22 0%, ${EYESPAY.greenMid}11 100%)`,
        border: `1px solid ${accent}33`,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -30, right: -30, width: 110, height: 110, borderRadius: '50%', background: `radial-gradient(circle, ${accent}55 0%, transparent 70%)`, filter: 'blur(8px)' }} />
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>Solde du portefeuille</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 4 }}>
              <span style={{ fontSize: 32, fontWeight: 800, color: '#fff', letterSpacing: -1, whiteSpace: 'nowrap' }}>{balance}</span>
              <span style={{ fontSize: 13, color: EYESPAY.textSoft, fontWeight: 700 }}>XOF</span>
            </div>
            {delta && (
              <div style={{ marginTop: 6, display: 'inline-flex', alignItems: 'center', gap: 4, padding: '3px 9px', borderRadius: 999, background: `${accent}26`, color: accent, fontSize: 10, fontWeight: 800 }}>{delta}</div>
            )}
          </div>
          <div style={{ padding: '4px 10px', borderRadius: 999, background: activated ? `${accent}22` : 'rgba(250,204,21,0.18)', border: activated ? `1px solid ${accent}55` : '1px solid rgba(250,204,21,0.40)', fontSize: 9, fontWeight: 800, color: activated ? accent : EYESPAY.yellowSoft, whiteSpace: 'nowrap', letterSpacing: 0.4, textTransform: 'uppercase' }}>
            {activated ? '● Actif' : 'À activer'}
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Filtres ───────────────────────────────────────────────────
function FilterRow({ accent, activeFilter, setActiveFilter, disabled }) {
  const filters = ['Tout', 'Reçus', 'Envoyés', 'Tontines', 'Boutiques']
  return (
    <div style={{ padding: '14px 16px 0' }}>
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', scrollbarWidth: 'none', opacity: disabled ? 0.45 : 1 }}>
        {filters.map((f, i) => {
          const on = activeFilter === i
          return (
            <span key={i} onClick={() => !disabled && setActiveFilter(i)} style={{
              fontSize: 10, fontWeight: 800, padding: '5px 11px', borderRadius: 999,
              background: on ? '#fff' : 'rgba(255,255,255,0.04)',
              color: on ? '#06231a' : EYESPAY.textSoft,
              border: on ? 'none' : '1px solid rgba(255,255,255,0.06)',
              whiteSpace: 'nowrap', cursor: disabled ? 'default' : 'pointer',
              flexShrink: 0,
            }}>{f}</span>
          )
        })}
      </div>
    </div>
  )
}

// ══════════════════════════════════════════════════════════════
// ÉTAT VIDE — J0
// ══════════════════════════════════════════════════════════════
function WalletEmpty({ accent, navigate }) {
  return (
    <>
      <WalletBalanceCard accent={accent} balance="0" delta={null} activated={false} />
      <FilterRow accent={accent} activeFilter={0} setActiveFilter={() => {}} disabled />

      {/* Empty hero */}
      <div style={{ padding: '32px 22px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <div style={{ width: 140, height: 140, borderRadius: 32, marginBottom: 18, background: `radial-gradient(circle at 50% 40%, ${accent}22 0%, rgba(255,255,255,0.03) 70%)`, border: `1px solid ${accent}22`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="72" height="92" viewBox="0 0 72 92" fill="none">
            <path d="M12 6h48v76l-6-4-6 4-6-4-6 4-6-4-6 4-6-4-6 4z" fill={`${accent}22`} stroke={accent} strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M22 26h28M22 38h22M22 50h28M22 62h16" stroke={accent} strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
          </svg>
        </div>
        <div style={{ fontSize: 10, fontWeight: 800, color: accent, textTransform: 'uppercase', letterSpacing: 0.8 }}>Tout est vide ici</div>
        <div style={{ marginTop: 6, fontSize: 20, fontWeight: 800, color: '#fff', letterSpacing: -0.4, maxWidth: 260, lineHeight: 1.2 }}>Pas encore de transaction</div>
        <div style={{ marginTop: 8, fontSize: 12, color: EYESPAY.textSoft, maxWidth: 280, lineHeight: 1.5 }}>Recharge ton portefeuille pour démarrer. Ton 1er dépôt débloque le bonus de bienvenue.</div>
        <div onClick={() => navigate('/recharge')} style={{ marginTop: 18, display: 'inline-flex', alignItems: 'center', gap: 4, padding: '12px 18px', borderRadius: 14, background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`, color: '#06231a', fontWeight: 800, fontSize: 13, boxShadow: `0 14px 28px ${accent}55`, cursor: 'pointer' }}>
          Recharger maintenant {I.chev}
        </div>
        <div onClick={() => navigate('/qr')} style={{ marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 4, padding: '11px 18px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#fff', fontWeight: 700, fontSize: 12, cursor: 'pointer' }}>
          Recevoir un paiement
        </div>
      </div>

      {/* 3 façons de recevoir */}
      <div style={{ padding: '0 16px' }}>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>3 façons de recevoir</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
          {[
            { ic: I.qr,   l: 'QR Code',    s: 'Encaisse en boutique', to: '/qr' },
            { ic: I.send, l: 'Mon numéro', s: 'Partage ton ID',       to: '/receive' },
            { ic: I.scan, l: 'Scanner',    s: 'Capture un QR',        to: '/qr' },
          ].map((s, i) => (
            <div key={i} onClick={() => navigate(s.to)} style={{ padding: '12px 8px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', textAlign: 'center', cursor: 'pointer' }}>
              <div style={{ margin: '0 auto', width: 32, height: 32, borderRadius: 10, background: `${accent}1f`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.ic}</div>
              <div style={{ marginTop: 6, fontSize: 11, fontWeight: 800, color: '#fff' }}>{s.l}</div>
              <div style={{ fontSize: 9, color: EYESPAY.textMuted, marginTop: 1 }}>{s.s}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

// ══════════════════════════════════════════════════════════════
// PREMIÈRE TRANSACTION — J1
// ══════════════════════════════════════════════════════════════
function WalletFirst({ accent, transactions, balance, navigate }) {
  const fmtBal = balance != null ? Number(balance).toLocaleString('fr-FR') : '0'
  return (
    <>
      <WalletBalanceCard accent={accent} balance={fmtBal} delta="↗ Premier dépôt aujourd'hui" activated />
      <FilterRow accent={accent} activeFilter={0} setActiveFilter={() => {}} disabled={false} />

      {/* Célébration 1re tx */}
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>Aujourd'hui</div>
        <div style={{ padding: 14, borderRadius: 18, background: `linear-gradient(135deg, ${accent}22 0%, rgba(255,255,255,0.04) 100%)`, border: `1px solid ${accent}44` }}>
          {transactions.slice(0, 1).map((tx, i) => (
            <div key={i}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 42, height: 42, borderRadius: 13, background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{I.arrowDL}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>1er dépôt</span>
                    <span style={{ fontSize: 8, fontWeight: 800, padding: '2px 6px', borderRadius: 999, background: accent, color: '#06231a' }}>NOUVEAU</span>
                  </div>
                  <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 2 }}>{formatTxDate(tx.iso ?? tx.date)}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 14, fontWeight: 800, color: accent }}>+ {fmt(tx.amt)}</div>
                  <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, marginTop: 1 }}>XOF</div>
                </div>
              </div>
              <div style={{ marginTop: 10, padding: '8px 10px', borderRadius: 11, background: 'rgba(0,0,0,0.20)', display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 14 }}>🎁</span>
                <span style={{ fontSize: 11, fontWeight: 700, color: '#fff', flex: 1 }}>Bonus de bienvenue</span>
                <span style={{ fontSize: 12, fontWeight: 800, color: accent }}>+ 5 000 XOF</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions suivantes */}
      <div style={{ padding: '16px 16px 0' }}>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>Continue ton parcours</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {[
            { ic: I.send,  l: 'Fais ton 1er envoi',  s: 'À un proche en 10 secondes', tint: accent, to: '/send',    primary: true },
            { ic: I.qr,    l: 'Encaisse un client',  s: 'Affiche ton QR',             tint: EYESPAY.yellow, to: '/qr' },
            { ic: I.users, l: 'Rejoins une tontine', s: '12 ouvertes près de toi',    tint: EYESPAY.blue, to: '/tontine' },
          ].map((a, i) => (
            <div key={i} onClick={() => navigate(a.to)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 12px', borderRadius: 14, background: a.primary ? `${a.tint}1a` : 'rgba(255,255,255,0.04)', border: a.primary ? `1px solid ${a.tint}44` : '1px solid rgba(255,255,255,0.06)', cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}>
              <div style={{ width: 36, height: 36, borderRadius: 11, background: `${a.tint}26`, color: a.tint, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{a.ic}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>{a.l}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{a.s}</div>
              </div>
              <div style={{ padding: '4px 10px', borderRadius: 999, background: a.primary ? a.tint : 'rgba(255,255,255,0.06)', color: a.primary ? '#06231a' : '#fff', fontSize: 10, fontWeight: 800 }}>Faire</div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

// ══════════════════════════════════════════════════════════════
// HISTORIQUE ACTIF — J7+
// ══════════════════════════════════════════════════════════════
function WalletActive({ accent, transactions, balance, navigate }) {
  const [activeFilter, setActiveFilter] = React.useState(0)
  const fmtBal = balance != null ? Number(balance).toLocaleString('fr-FR') : '—'

  // Regrouper par date
  const groups = React.useMemo(() => {
    const today = [], yesterday = [], week = []
    const now = new Date()
    const yest = new Date(now); yest.setDate(now.getDate() - 1)
    transactions.forEach(tx => {
      const d = new Date(tx.iso ?? tx.date)
      if (d.toDateString() === now.toDateString()) today.push(tx)
      else if (d.toDateString() === yest.toDateString()) yesterday.push(tx)
      else week.push(tx)
    })
    return [
      { label: `Aujourd'hui`, items: today },
      { label: 'Hier', items: yesterday },
      { label: 'Cette semaine', items: week },
    ].filter(g => g.items.length > 0)
  }, [transactions])

  const monthReceived = transactions.filter(t => t.pos).reduce((s, t) => s + t.amt, 0)
  const monthSent = transactions.filter(t => !t.pos).reduce((s, t) => s + t.amt, 0)

  return (
    <>
      <WalletBalanceCard accent={accent} balance={fmtBal} delta="↗ + 7,05% ce mois" activated />

      {/* KPIs mensuels */}
      <div style={{ padding: '12px 16px 0', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
        {[
          { l: 'Reçus',   v: `+ ${monthReceived.toLocaleString('fr-FR')}`, c: accent },
          { l: 'Envoyés', v: `- ${monthSent.toLocaleString('fr-FR')}`,     c: '#fff' },
          { l: 'Frais',   v: '0',                                           c: EYESPAY.textSoft },
        ].map((k, i) => (
          <div key={i} style={{ padding: '8px 10px', borderRadius: 11, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.5 }}>{k.l}</div>
            <div style={{ fontSize: 12, fontWeight: 800, color: k.c, marginTop: 1, whiteSpace: 'nowrap' }}>{k.v}</div>
          </div>
        ))}
      </div>

      <FilterRow accent={accent} activeFilter={activeFilter} setActiveFilter={setActiveFilter} disabled={false} />

      {/* Transactions groupées */}
      {groups.map((g, gi) => (
        <div key={gi} style={{ padding: '14px 16px 0' }}>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6 }}>{g.label}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {g.items.map((t, i) => (
              <div key={i} onClick={() => t.id && navigate(`/transaction/${t.id}`)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 12, background: 'rgba(255,255,255,0.03)', cursor: t.id ? 'pointer' : 'default' }}>
                <div style={{ width: 34, height: 34, borderRadius: 11, background: t.pos ? `${accent}1f` : 'rgba(255,255,255,0.07)', color: t.pos ? accent : 'rgba(255,255,255,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{t.ic}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.who}</div>
                  <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{t.tag} · {formatTxDate(t.iso ?? t.date)}</div>
                </div>
                <div style={{ fontSize: 13, fontWeight: 800, color: t.pos ? accent : '#fff', whiteSpace: 'nowrap' }}>
                  {t.pos ? '+' : '-'}{fmt(t.amt)} XOF
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div style={{ height: 110 }} />
    </>
  )
}

// ══════════════════════════════════════════════════════════════
// PAGE PRINCIPALE
// ══════════════════════════════════════════════════════════════
export default function WalletHistory() {
  const navigate = useNavigate()
  const accent = EYESPAY.greenBright
  const [transactions, setTransactions] = React.useState([])
  const [balance, setBalance] = React.useState(null)
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState(null)

  React.useEffect(() => {
    const { walletId, userId } = getSession()
    if (!walletId) { setError('Identifiant de portefeuille introuvable.'); setLoading(false); return }

    Promise.all([
      api.getWalletTransactions(walletId),
      userId ? api.getWallet(userId).catch(() => null) : Promise.resolve(null),
    ])
      .then(([data, walletData]) => {
        setBalance(walletData?.solde ?? null)
        if (!Array.isArray(data)) { setError('Impossible de charger l\'historique.'); return }
        const txs = data.map(tx => {
          const isReceived = tx.sens === 'RECU'
          return {
            id: tx.id,
            who: tx.contrepartie?.nom ?? 'Transaction',
            tag: isReceived ? 'Reçu' : tx.type === 'PAIEMENT' ? 'Paiement' : 'Envoyé',
            iso: tx.date,
            amt: Number(tx.montant || 0),
            pos: isReceived,
            ic:  isReceived ? I.arrowDL : I.arrowUR,
          }
        })
        setTransactions(txs)
      })
      .catch(err => setError(err?.message || 'Erreur lors du chargement.'))
      .finally(() => setLoading(false))
  }, [])

  // Détermine l'état selon les données
  const state = transactions.length === 0 ? 'empty' : transactions.length <= 3 ? 'first' : 'active'

  if (loading) {
    return (
      <PageLoader label="Chargement de l'historique" accent={EYESPAY.greenBright} />
    )
  }

  return (
    <div style={{ minHeight: '100%', background: EYESPAY.bgDeep, color: EYESPAY.text, fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Top bar */}
      <div style={{ padding: 'calc(env(safe-area-inset-top, 44px) + 14px) 16px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
          <button onClick={() => navigate(-1)} style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer' }}>
            {I.back}
          </button>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>Portefeuille</div>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: -0.3, marginTop: 1 }}>Mouvements</div>
          </div>
          <button style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer' }}>
            {I.filter}
          </button>
        </div>
      </div>

      {error ? (
        <div style={{ padding: '20px 16px', margin: '16px', borderRadius: 18, background: 'rgba(251,113,133,0.08)', border: '1px solid rgba(251,113,133,0.2)', color: '#fca5a5', fontSize: 14 }}>{error}</div>
      ) : (
        <div style={{ paddingBottom: 'calc(100px + env(safe-area-inset-bottom, 0px))' }}>
          {state === 'empty' && <WalletEmpty accent={accent} navigate={navigate} />}
          {state === 'first' && <WalletFirst accent={accent} transactions={transactions} balance={balance} navigate={navigate} />}
          {state === 'active' && <WalletActive accent={accent} transactions={transactions} balance={balance} navigate={navigate} />}
        </div>
      )}
    </div>
  )
}
