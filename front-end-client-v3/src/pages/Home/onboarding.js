import { useState, useEffect } from 'react'
import { api, getSession } from '../../services/api.js'

const LS_KEY = 'eyespay_onboarding'

function loadState() {
  try { return JSON.parse(localStorage.getItem(LS_KEY) || '{}') }
  catch { return {} }
}

function saveState(patch) {
  const current = loadState()
  const next = { ...current, ...patch }
  localStorage.setItem(LS_KEY, JSON.stringify(next))
  // Sync backend en arrière-plan (fire & forget)
  const { userId } = getSession()
  if (userId) {
    api.saveUserProfile(userId, { onboarding: next }).catch(() => {})
  }
}

// Marquer explicitement qu'on passe une étape (appel depuis les UI de new-user)
export function skipOnboardingStep(step) {
  saveState({ [`skipped_${step}`]: true })
}

export function markOnboardingDone(step) {
  saveState({ [`done_${step}`]: true })
}

export function clearOnboarding() {
  localStorage.removeItem(LS_KEY)
}

// Merge l'état onboarding backend dans le localStorage (appelé au login)
export function mergeOnboardingFromBackend(backendOnboarding) {
  if (!backendOnboarding || typeof backendOnboarding !== 'object') return
  const current = loadState()
  // Le backend gagne sur les valeurs manquantes, localStorage gagne sur ses propres valeurs
  const merged = { ...backendOnboarding, ...current }
  localStorage.setItem(LS_KEY, JSON.stringify(merged))
}

/**
 * Hook principal — retourne l'état d'onboarding complet.
 *
 * Règle de transition : dès que completedCount >= 2 → isNewUser = false.
 *
 * Les 3 étapes :
 *   1. depot      → solde > 0 ou au moins 1 transaction DEPOT dans l'historique
 *   2. kyc        → statut KYC = VALIDE, ou marqué skipped en LS
 *   3. tontine    → membre ou admin d'au moins 1 tontine, ou marqué skipped en LS
 */
export function useOnboardingStatus({ userId, walletId, walletData, transactions, refreshKey = 0 }) {
  const [status, setStatus] = useState({
    hasDeposit:   false,
    kycDone:      false,
    hasTontine:   false,
    kycSkipped:   false,
    tontineSkipped: false,
    completedCount: 0,
    isNewUser:    true,
    loading:      true,
  })

  useEffect(() => {
    if (!userId) {
      setStatus(s => ({ ...s, loading: false }))
      return
    }

    const ls = loadState()
    const kycSkipped      = Boolean(ls.skipped_kyc)
    const tontineSkipped  = Boolean(ls.skipped_tontine)

    // Dépôt : solde > 0 OU au moins une opération DEPOT dans l'historique
    const solde = Number(walletData?.solde ?? 0)
    const hasDepositTx = transactions.some(tx =>
      tx.tag === 'Reçu' || tx.pos === true
    )
    const hasDeposit = solde > 0 || hasDepositTx || Boolean(ls.done_depot)

    const run = async () => {
      let kycDone     = Boolean(ls.done_kyc)
      let hasTontine  = Boolean(ls.done_tontine)

      await Promise.all([
        // KYC
        (async () => {
          if (kycDone || kycSkipped) return
          try {
            const kyc = await api.getKycStatus(userId)
            if (kyc?.statut === 'VALIDE') {
              kycDone = true
              saveState({ done_kyc: true })
            }
          } catch { /* ignore — pas bloquant */ }
        })(),

        // Tontine
        (async () => {
          if (hasTontine || tontineSkipped) return
          try {
            const tontines = await api.getMesTontines(userId)
            if (Array.isArray(tontines) && tontines.length > 0) {
              hasTontine = true
              saveState({ done_tontine: true })
            }
          } catch { /* ignore — pas bloquant */ }
        })(),
      ])

      // Chaque étape vaut 1 point.
      // KYC skipped = ne bloque pas le passage : compte comme si c'était fait
      // pour la règle des 2 min (c'est-à-dire on n'exige pas les 3).
      const steps = [
        hasDeposit,
        kycDone || kycSkipped,
        hasTontine || tontineSkipped,
      ]
      const completedCount = steps.filter(Boolean).length
      const isNewUser = completedCount < 2

      setStatus({
        hasDeposit,
        kycDone,
        hasTontine,
        kycSkipped,
        tontineSkipped,
        completedCount,
        isNewUser,
        loading: false,
      })
    }

    run()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, walletData?.solde, transactions.length, refreshKey])

  return status
}
