import React from 'react'
import { EYESPAY, I, fmt, PageLoader } from '../../shared/index.jsx'
import { api, getSession } from '../../services/api.js'
import { useOnboardingStatus, skipOnboardingStep, markOnboardingDone } from './onboarding.js'
import NewUserHome from './new-user/index.jsx'
import RegularHome from './regular/index.jsx'
import DepositFlow from './new-user/DepositFlow.jsx'

function fmtBalance(n) {
  if (n == null) return '—'
  return Number(n).toLocaleString('fr-FR', { maximumFractionDigits: 0 })
}

function buildTxDate(offsetHours) {
  const d = new Date()
  d.setHours(d.getHours() - offsetHours)
  return d.toISOString()
}

const MOCK_TRANSACTIONS = [
  { who: 'Kouamé Adjoua',   tag: 'Reçu',      iso: buildTxDate(1),  amt: 15000, pos: true,  ic: I.arrowDL },
  { who: 'Boutique Akwaba', tag: 'Paiement',   iso: buildTxDate(15), amt: 7500,  pos: false, ic: I.shop },
  { who: 'Tontine Famille', tag: 'Versement',  iso: buildTxDate(24), amt: 25000, pos: false, ic: I.users },
]

function HomeOrchestrator({ tweaks = {}, onReady }) {
  const {
    accent        = EYESPAY.greenBright,
    heroStyle     = 'topo',
    showInsights  = true,
    showTontines  = true,
    showBoutiques = true,
    showSocial    = true,
    showAccounts  = true,
  } = tweaks

  const { userId, walletId } = getSession()

  const [dataLoading,  setDataLoading]  = React.useState(true)
  const [wallet,       setWallet]       = React.useState(null)
  const [transactions, setTransactions] = React.useState([])
  const [unreadCount,  setUnreadCount]  = React.useState(0)
  const [activeIdx,    setActiveIdx]    = React.useState(0)
  const [switchLoading, setSwitchLoading] = React.useState(false)
  const [onboardRefresh, setOnboardRefresh] = React.useState(0)
  const [pendingDepotVerif, setPendingDepotVerif] = React.useState(false)
  const [pendingDepotData,  setPendingDepotData]  = React.useState(null)
  const [depositFlowOpen,   setDepositFlowOpen]   = React.useState(false)

  // Chargement wallet + historique
  React.useEffect(() => {
    if (!userId) { setDataLoading(false); return }
    const load = async () => {
      try {
        const [walletData, histData] = await Promise.all([
          api.getWallet(userId),
          walletId ? api.getWalletTransactions(walletId).catch(() => []) : Promise.resolve([]),
        ])
        setWallet(walletData)
        const list = Array.isArray(histData) ? histData : (histData?.data ?? [])
        const txs = list.slice(0, 20).map(tx => {
          const isReceived = tx.sens === 'RECU'
          return {
            id:  tx.id,
            who: tx.contrepartie?.nom ?? '—',
            tag: isReceived ? 'Reçu' : tx.type === 'PAIEMENT' ? 'Paiement' : 'Envoyé',
            iso: tx.date,
            amt: Number(tx.montant),
            pos: isReceived,
            ic:  isReceived ? I.arrowDL : I.arrowUR,
          }
        })
        setTransactions(txs)
      } catch {
        setTransactions(MOCK_TRANSACTIONS)
      } finally {
        setDataLoading(false)
      }
    }
    load()
  }, [userId, walletId])

  // Vérification dépôt NabooPay en attente (retour depuis la passerelle)
  React.useEffect(() => {
    const raw = localStorage.getItem('eyespay_pending_depot')
    if (!raw) return
    let parsed
    try { parsed = JSON.parse(raw) } catch { localStorage.removeItem('eyespay_pending_depot'); return }

    setPendingDepotVerif(true)
    api.verifierDepot(parsed.orderId)
      .then(res => {
        localStorage.removeItem('eyespay_pending_depot')
        if (res.statut === 'CONFIRME') {
          // Dépôt confirmé — stocker les infos pour afficher le succès dans DepositFlow
          setPendingDepotData({ amount: parsed.amount, source: parsed.method === 'WAVE' ? 'wave' : 'orange' })
          setDepositFlowOpen(true)
        }
        // Si non confirmé, on ignore silencieusement
      })
      .catch(() => {
        localStorage.removeItem('eyespay_pending_depot')
      })
      .finally(() => setPendingDepotVerif(false))
  }, [])

  // Statut d'onboarding — se base sur les vraies données chargées
  const onboarding = useOnboardingStatus({
    userId,
    walletId,
    walletData: wallet,
    transactions,
    refreshKey: onboardRefresh,
  })

  const isLoading = dataLoading || onboarding.loading

  // Signale App que le dashboard est prêt (ferme le splash)
  const readyCalled = React.useRef(false)
  React.useEffect(() => {
    if (!isLoading && !readyCalled.current) {
      readyCalled.current = true
      // Petit délai pour que le premier paint soit visible avant de retirer le splash
      setTimeout(() => onReady?.(), 120)
    }
  }, [isLoading, onReady])

  // Handlers exposés à NewUserHome pour les actions de l'utilisateur
  const bump = () => setOnboardRefresh(n => n + 1)

  const handleDepotDone = React.useCallback(() => {
    markOnboardingDone('depot')
    bump()
    setDepositFlowOpen(false)
    setPendingDepotData(null)
  }, [])

  const handleKycDone      = React.useCallback(() => { markOnboardingDone('kyc');     bump() }, [])
  const handleKycSkip      = React.useCallback(() => { skipOnboardingStep('kyc');     bump() }, [])
  const handleTontineDone  = React.useCallback(() => { markOnboardingDone('tontine'); bump() }, [])
  const handleTontineSkip  = React.useCallback(() => { skipOnboardingStep('tontine'); bump() }, [])

  const balance = wallet ? fmtBalance(wallet.solde) : (isLoading ? '—' : '0')
  const devise  = wallet?.devise ?? 'XOF'

  const accounts = [
    { kind: 'wallet',  label: 'Portefeuille', emoji: '💳', short: balance, big: balance, sub: `${devise} · Principal`, delta: '' },
    { kind: 'savings', label: 'Épargne',      emoji: '🏦', short: '0',     big: '0',     sub: 'Objectif Iko · 0%',    delta: '' },
    { kind: 'tontine', label: 'Tontine',      emoji: '🤝', short: '0',     big: '0',     sub: 'Aucune tontine',       delta: '' },
  ]

  const handleAccountChange = (idx) => {
    setActiveIdx(idx)
    setSwitchLoading(true)
    setTimeout(() => setSwitchLoading(false), 400)
  }

  // Pendant le chargement, on rend rien — le splash App couvre tout
  if (isLoading) return null

  return (
    <div style={{
      width: '100%', minHeight: '100%',
      background: EYESPAY.bgDeep,
      fontFamily: 'Inter, system-ui, sans-serif',
      color: EYESPAY.text,
    }}>
      {/* Overlay de vérification NabooPay (retour depuis la passerelle) */}
      {pendingDepotVerif && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 9999,
          background: 'rgba(4,8,6,0.97)', backdropFilter: 'blur(20px)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18,
          fontFamily: 'Inter, system-ui, sans-serif',
        }}>
          <div style={{
            width: 72, height: 72, borderRadius: '50%',
            background: `linear-gradient(135deg, ${accent}, #0d4a2e)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 0 48px ${accent}66`,
          }}>
            <style>{`@keyframes spin-verif { to { transform: rotate(360deg) } }`}</style>
            <svg width="36" height="36" viewBox="0 0 36 36" style={{ animation: 'spin-verif 1.2s linear infinite' }}>
              <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="3" />
              <circle cx="18" cy="18" r="14" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 14 * 0.65} ${2 * Math.PI * 14}`}
                transform="rotate(-90 18 18)" />
            </svg>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 17, fontWeight: 800, color: '#fff' }}>Vérification du paiement…</div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', marginTop: 6 }}>Quelques secondes</div>
          </div>
        </div>
      )}

      {/* DepositFlow rouvert après retour de NabooPay (new user ET regular user) */}
      {depositFlowOpen && pendingDepotData && (
        <DepositFlow
          accent={accent}
          initialStep={5}
          initialAmount={String(pendingDepotData.amount)}
          initialSource={pendingDepotData.source}
          onClose={handleDepotDone}
          onDepotDone={handleDepotDone}
        />
      )}

      {onboarding.isNewUser ? (
        <NewUserHome
          accent={accent}
          onboarding={onboarding}
          onDepotDone={handleDepotDone}
          onKycDone={handleKycDone}
          onKycSkip={handleKycSkip}
          onTontineDone={handleTontineDone}
          onTontineSkip={handleTontineSkip}
        />
      ) : (
        <RegularHome
          accent={accent}
          heroStyle={heroStyle}
          showInsights={showInsights}
          showTontines={showTontines}
          showBoutiques={showBoutiques}
          showSocial={showSocial}
          showAccounts={showAccounts}
          account={accounts[activeIdx]}
          accounts={accounts}
          activeIdx={activeIdx}
          onAccountChange={handleAccountChange}
          isLoading={switchLoading}
          unreadCount={unreadCount}
          setUnreadCount={setUnreadCount}
          transactions={transactions.length > 0 ? transactions : MOCK_TRANSACTIONS}
          hasDeposit={onboarding.hasDeposit}
          hasTontine={onboarding.hasTontine}
        />
      )}
    </div>
  )
}

export default function HomeWrapper({ onReady }) {
  return <HomeOrchestrator tweaks={{}} onReady={onReady} />
}
