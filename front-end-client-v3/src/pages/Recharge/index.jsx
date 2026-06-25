import React from 'react'
import { useNavigate } from 'react-router-dom'
import { EYESPAY, Icon, I } from '../../shared/index.jsx'
import { api, getSession } from '../../services/api.js'
import logoWave from '../../assets/logo-wave.png'
import logoOrange from '../../assets/logo-orange.png'

function fmtBal(n) {
  if (n == null) return '—'
  return Number(n).toLocaleString('fr-FR').replace(/ /g, ' ')
}

const WaveLogo = ({ size = 32 }) => (
  <img src={logoWave} alt="Wave" style={{ width: size, height: size, borderRadius: size * 0.28, objectFit: 'cover', flexShrink: 0 }} />
)

const OrangeLogo = ({ size = 32 }) => (
  <img src={logoOrange} alt="Orange Money" style={{ width: size, height: size, borderRadius: size * 0.28, objectFit: 'cover', flexShrink: 0 }} />
)

const METHODS = [
  {
    id: 'WAVE',
    label: 'Wave',
    Logo: WaveLogo,
    color: '#1BACE4',
    desc: 'Paiement instantané via Wave',
  },
  {
    id: 'ORANGE_MONEY',
    label: 'Orange Money',
    Logo: OrangeLogo,
    color: '#F97316',
    desc: 'Paiement via Orange Money',
  },
]

const QUICK_AMOUNTS = [5000, 10000, 25000, 50000, 100000]
const KEYS = ['1','2','3','4','5','6','7','8','9','.','0','⌫']

// ── Header ────────────────────────────────────────────────────
function Header({ balance, balanceLoading, mode }) {
  const [hide, setHide] = React.useState(false)
  const title = mode === 'retrait' ? 'Retrait' : 'Dépôt'
  return (
    <div style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 180,
        background: `linear-gradient(180deg, #0d4a2e 0%, #040806 100%)`,
      }} />
      <div style={{
        position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: 'calc(env(safe-area-inset-top,44px) + 14px) 22px 0', color: '#fff',
      }}>
        <div style={{
          width: 38, height: 38, borderRadius: '50%',
          background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{I.back ?? <Icon d="M15 18l-6-6 6-6" size={18} />}</div>
        <span style={{ fontSize: 15, fontWeight: 700 }}>{title}</span>
        <div style={{ width: 38 }} />
      </div>

      <div style={{
        position: 'relative', margin: '16px 22px 0',
        padding: '12px 16px', borderRadius: 16,
        background: 'rgba(0,0,0,0.35)', border: '1px solid rgba(255,255,255,0.12)',
        backdropFilter: 'blur(12px)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        color: '#fff',
      }}>
        <div>
          <div style={{ fontSize: 10, opacity: 0.6, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.6 }}>
            Solde disponible
          </div>
          <div style={{ fontSize: 18, fontWeight: 800, marginTop: 2, letterSpacing: -0.5 }}>
            {balanceLoading
              ? <span style={{ opacity: 0.4 }}>···</span>
              : hide ? '•••••••' : <>{fmtBal(balance)} <span style={{ fontSize: 14, opacity: 0.6 }}>XOF</span></>
            }
          </div>
        </div>
        <div
          onClick={() => setHide(h => !h)}
          style={{
            width: 32, height: 32, borderRadius: '50%',
            background: 'rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
          }}
        >
          {hide
            ? <Icon d="M3 3l18 18M10.5 10.5a2 2 0 0 0 3 3M9.4 5.5a10 10 0 0 1 12.6 6.5 9.8 9.8 0 0 1-3 4.2M6.6 6.6A10 10 0 0 0 2 12s4 7 10 7a9.6 9.6 0 0 0 4-1" size={14} stroke={1.8} />
            : <Icon d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" size={14} stroke={1.8} />
          }
        </div>
      </div>
      <div style={{ height: 24 }} />
    </div>
  )
}

// ── Mode toggle ───────────────────────────────────────────────
function ModeToggle({ mode, setMode }) {
  return (
    <div style={{
      display: 'flex', margin: '0 22px 20px',
      background: 'rgba(255,255,255,0.05)', borderRadius: 14,
      padding: 4, border: '1px solid rgba(255,255,255,0.08)',
    }}>
      {[{ id: 'depot', label: 'Dépôt' }, { id: 'retrait', label: 'Retrait' }].map(m => (
        <div
          key={m.id}
          onClick={() => setMode(m.id)}
          style={{
            flex: 1, textAlign: 'center', padding: '10px 0',
            borderRadius: 10, fontSize: 14, fontWeight: 700,
            cursor: 'pointer',
            background: mode === m.id ? EYESPAY.greenBright : 'transparent',
            color: mode === m.id ? '#06231a' : EYESPAY.textMuted,
            transition: 'all 0.2s',
          }}
        >
          {m.label}
        </div>
      ))}
    </div>
  )
}

// ── Method selector ───────────────────────────────────────────
function MethodSelector({ selected, onSelect }) {
  return (
    <div style={{ padding: '0 22px', marginBottom: 20 }}>
      <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
        Méthode de paiement
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        {METHODS.map(m => (
          <div
            key={m.id}
            onClick={() => onSelect(m.id)}
            style={{
              flex: 1, padding: '14px 10px', borderRadius: 16,
              background: selected === m.id ? `${m.color}18` : 'rgba(255,255,255,0.04)',
              border: selected === m.id ? `1.5px solid ${m.color}66` : '1px solid rgba(255,255,255,0.08)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
              cursor: 'pointer',
            }}
          >
            <m.Logo size={44} />
            <span style={{ fontSize: 14, fontWeight: 700, color: selected === m.id ? '#fff' : EYESPAY.textSoft }}>{m.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Retrait: cartes méthode avec champ téléphone intégré ──────
function RetraitMethodCards({ method, onSelect, phone, onPhone }) {
  return (
    <div style={{ padding: '0 22px', marginBottom: 20 }}>
      <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12 }}>
        Méthode de retrait
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {METHODS.map(m => {
          const sel = method === m.id
          return (
            <div
              key={m.id}
              onClick={() => onSelect(m.id)}
              style={{
                borderRadius: 16,
                background: sel ? `${m.color}14` : 'rgba(255,255,255,0.04)',
                border: sel ? `1.5px solid ${m.color}66` : '1px solid rgba(255,255,255,0.08)',
                overflow: 'hidden', cursor: 'pointer',
                transition: 'border-color 0.18s, background 0.18s',
              }}
            >
              {/* Ligne méthode */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px' }}>
                <m.Logo size={44} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: sel ? '#fff' : EYESPAY.textSoft }}>
                    {m.label}
                  </div>
                  <div style={{ fontSize: 14, color: sel ? m.color : EYESPAY.textMuted, marginTop: 1 }}>
                    {sel ? '✓ Sélectionné' : 'Appuyer pour sélectionner'}
                  </div>
                </div>
                {/* Radio */}
                <div style={{
                  width: 22, height: 22, borderRadius: '50%', flexShrink: 0,
                  border: sel ? `2px solid ${m.color}` : '2px solid rgba(255,255,255,0.2)',
                  background: sel ? m.color : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {sel && (
                    <svg width="10" height="8" viewBox="0 0 10 8">
                      <path d="M1 4l3 3 5-6" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
              </div>

              {/* Champ numéro — visible uniquement quand sélectionné */}
              {sel && (
                <div
                  style={{ padding: '0 16px 16px' }}
                  onClick={e => e.stopPropagation()}
                >
                  <div style={{ fontSize: 14, color: m.color, fontWeight: 700, marginBottom: 8, letterSpacing: 0.3 }}>
                    Numéro {m.label} de réception
                  </div>
                  <div style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    padding: '11px 14px', borderRadius: 12,
                    background: 'rgba(0,0,0,0.28)', border: `1px solid ${m.color}44`,
                  }}>
                    <span style={{ fontSize: 14 }}>🇸🇳</span>
                    <span style={{ fontSize: 14, fontWeight: 600, color: '#fff', marginRight: 2 }}>+221</span>
                    <input
                      value={phone}
                      onChange={e => onPhone(e.target.value.replace(/\D/g, ''))}
                      placeholder="77 000 00 00"
                      inputMode="tel"
                      autoFocus
                      style={{
                        flex: 1, background: 'transparent', border: 0, outline: 'none',
                        color: '#fff', fontSize: 15, fontWeight: 600,
                      }}
                    />
                    {phone.length > 0 && (
                      <span
                        onClick={() => onPhone('')}
                        style={{ fontSize: 14, color: EYESPAY.textMuted, cursor: 'pointer', padding: '2px 6px' }}
                      >✕</span>
                    )}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── Amount picker ─────────────────────────────────────────────
function AmountPicker({ amount, setAmount, balance, mode }) {
  const num = parseInt(amount) || 0
  const formatted = num.toLocaleString('fr-FR').replace(/ /g, ' ')
  const MIN_RETRAIT = 100
  const insufficient = mode === 'retrait' && num > (balance ?? 0)
  const belowMin = mode === 'retrait' && num > 0 && num < MIN_RETRAIT

  return (
    <div style={{ padding: '0 22px' }}>
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
          Montant ({mode === 'retrait' ? 'à retirer' : 'à déposer'})
        </div>
        <div style={{ marginTop: 6, display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 6 }}>
          <span style={{
            fontSize: 52, fontWeight: 800, letterSpacing: -2, lineHeight: 1,
            color: insufficient || belowMin ? EYESPAY.rose : '#fff',
          }}>{formatted}</span>
          <span style={{ fontSize: 16, color: EYESPAY.textSoft, fontWeight: 600 }}>XOF</span>
        </div>
        {insufficient && (
          <div style={{ marginTop: 6, fontSize: 14, color: EYESPAY.rose, fontWeight: 600 }}>Solde insuffisant</div>
        )}
        {belowMin && !insufficient && (
          <div style={{ marginTop: 6, fontSize: 14, color: EYESPAY.rose, fontWeight: 600 }}>Minimum {MIN_RETRAIT.toLocaleString('fr-FR')} XOF</div>
        )}
      </div>

      <div style={{ display: 'flex', gap: 6, marginBottom: 14, flexWrap: 'wrap' }}>
        {QUICK_AMOUNTS.map(q => (
          <div
            key={q}
            onClick={() => setAmount(String(q))}
            style={{
              flex: '1 1 auto', padding: '8px 4px', borderRadius: 999, minWidth: 60,
              background: num === q ? `${EYESPAY.greenBright}22` : 'rgba(255,255,255,0.04)',
              border: num === q ? `1px solid ${EYESPAY.greenBright}66` : '1px solid rgba(255,255,255,0.08)',
              color: num === q ? EYESPAY.greenBright : '#fff',
              fontSize: 14, fontWeight: 700, textAlign: 'center', cursor: 'pointer',
            }}
          >
            {q.toLocaleString('fr-FR').replace(/ /g, ' ')}
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginBottom: 16 }}>
        {KEYS.map((k, i) => (
          <div
            key={i}
            onClick={() => {
              if (k === '⌫') setAmount(a => a.slice(0, -1) || '0')
              else if (k === '.') return
              else setAmount(a => (a === '0' ? k : a + k))
            }}
            style={{
              height: 44, borderRadius: 12,
              background: k === '⌫' ? 'rgba(251,113,133,0.10)' : 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.07)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 18, fontWeight: 700,
              color: k === '⌫' ? EYESPAY.rose : '#fff',
              cursor: 'pointer',
            }}
          >
            {k}
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Success screen ────────────────────────────────────────────
function SuccessScreen({ mode, amount, method, newBalance, onReset }) {
  const navigate = useNavigate()
  const isDepot = mode === 'depot'
  const m = METHODS.find(x => x.id === method)

  return (
    <div style={{ padding: '0 22px', textAlign: 'center' }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20, marginTop: 10 }}>
        <div style={{
          width: 100, height: 100, borderRadius: '50%',
          background: `radial-gradient(circle, ${EYESPAY.greenBright}33 0%, transparent 70%)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{
            width: 70, height: 70, borderRadius: '50%',
            background: `linear-gradient(135deg, ${EYESPAY.greenBright}, ${EYESPAY.greenMid})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#06231a',
            boxShadow: `0 12px 30px ${EYESPAY.greenBright}66`,
          }}>
            <Icon d="M5 12 10 17 19 7" size={30} stroke={3} />
          </div>
        </div>
      </div>

      <div style={{ fontSize: 20, fontWeight: 800, color: '#fff', marginBottom: 6 }}>
        {isDepot ? 'Dépôt confirmé !' : 'Retrait en cours !'}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginBottom: 20 }}>
        {m && <m.Logo size={28} />}
        <span style={{ fontSize: 14, color: EYESPAY.textMuted }}>{fmtBal(amount)} XOF via {m?.label}</span>
      </div>

      {isDepot && newBalance != null && (
        <div style={{
          padding: '14px 16px', borderRadius: 16, marginBottom: 16,
          background: `${EYESPAY.greenBright}12`, border: `1px solid ${EYESPAY.greenBright}33`,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        }}>
          <span style={{ fontSize: 14, color: EYESPAY.textSoft, fontWeight: 600 }}>Nouveau solde</span>
          <span style={{ fontSize: 18, fontWeight: 800, color: EYESPAY.greenBright }}>
            {fmtBal(newBalance)} <span style={{ fontSize: 14, opacity: 0.7 }}>XOF</span>
          </span>
        </div>
      )}

      {!isDepot && (
        <div style={{
          padding: '12px 14px', borderRadius: 12, marginBottom: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
          fontSize: 14, color: EYESPAY.textSoft, lineHeight: 1.7, textAlign: 'left',
        }}>
          Le montant sera envoyé sur ton numéro {m?.label} dans quelques instants.
        </div>
      )}

      <div
        onClick={() => navigate('/')}
        style={{
          padding: '14px 0', borderRadius: 14,
          background: `linear-gradient(135deg, ${EYESPAY.greenBright}, ${EYESPAY.greenMid})`,
          fontSize: 14, fontWeight: 800, color: '#06231a', cursor: 'pointer',
          boxShadow: `0 8px 22px ${EYESPAY.greenBright}44`, marginBottom: 10,
        }}
      >
        Retour à l'accueil
      </div>
    </div>
  )
}

// ── Vérification overlay (pendant la vérification au retour) ──
function VerifyingOverlay() {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 50,
      background: 'rgba(4,8,6,0.95)', backdropFilter: 'blur(20px)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16,
    }}>
      <div style={{
        width: 64, height: 64, borderRadius: '50%',
        background: `linear-gradient(135deg, ${EYESPAY.greenBright}, ${EYESPAY.greenMid})`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: `0 0 40px ${EYESPAY.greenBright}66`,
        animation: 'spin-slow 1.4s linear infinite',
      }}>
        <Icon d="M5 12 10 17 19 7" size={28} stroke={3} style={{ color: '#06231a' }} />
        <style>{`@keyframes spin-slow { to { transform: rotate(360deg); } }`}</style>
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 16, fontWeight: 800, color: '#fff' }}>Vérification du paiement…</div>
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, marginTop: 4 }}>Quelques secondes</div>
      </div>
    </div>
  )
}

// ── Main ──────────────────────────────────────────────────────
export default function RechargePage() {
  const [mode, setMode]         = React.useState('depot')
  const [method, setMethod]     = React.useState('WAVE')
  const [amount, setAmount]     = React.useState('0')
  const [phone, setPhone]       = React.useState('')
  const [loading, setLoading]   = React.useState(false)
  const [verifying, setVerifying] = React.useState(false)
  const [error, setError]       = React.useState('')
  const [done, setDone]         = React.useState(false)
  const [newBalance, setNewBalance] = React.useState(null)
  const [balance, setBalance]   = React.useState(null)
  const [balanceLoading, setBalanceLoading] = React.useState(true)
  const [successMode, setSuccessMode] = React.useState('depot')
  const [successMethod, setSuccessMethod] = React.useState('WAVE')
  const [successAmount, setSuccessAmount] = React.useState(0)

  // Charger le solde
  const loadBalance = React.useCallback(() => {
    const { userId } = getSession()
    if (!userId) { setBalanceLoading(false); return }
    api.getWallet(userId)
      .then(w => setBalance(Number(w.solde ?? 0)))
      .catch(() => {})
      .finally(() => setBalanceLoading(false))
  }, [])

  // Au montage : vérifier si un dépôt est en attente (retour de NabooPay)
  React.useEffect(() => {
    loadBalance()
    const pending = localStorage.getItem('eyespay_pending_depot')
    if (!pending) return
    let parsed
    try { parsed = JSON.parse(pending) } catch { localStorage.removeItem('eyespay_pending_depot'); return }

    setVerifying(true)
    api.verifierDepot(parsed.orderId)
      .then(res => {
        if (res.statut === 'CONFIRME') {
          localStorage.removeItem('eyespay_pending_depot')
          setSuccessMode('depot')
          setSuccessMethod(parsed.method)
          setSuccessAmount(parsed.amount)
          setNewBalance(null)
          setDone(true)
          loadBalance()
        } else {
          // Paiement non confirmé — ne pas créditer, informer l'utilisateur
          localStorage.removeItem('eyespay_pending_depot')
          setError('Dépôt non confirmé par Wave. Votre solde n\'a pas été modifié.')
        }
      })
      .catch(() => {
        localStorage.removeItem('eyespay_pending_depot')
        setError('Impossible de vérifier le statut du dépôt.')
      })
      .finally(() => setVerifying(false))
  }, [])

  const num = parseInt(amount) || 0

  const MIN_RETRAIT = 100

  const handleSubmit = async () => {
    if (num <= 0) { setError('Montant invalide'); return }
    if (mode === 'retrait' && num < MIN_RETRAIT) { setError(`Montant minimum de retrait : ${MIN_RETRAIT} XOF`); return }
    if (mode === 'retrait' && num > (balance ?? 0)) { setError('Solde insuffisant'); return }
    if (mode === 'retrait' && phone.replace(/\D/g, '').length < 8) { setError('Numéro invalide'); return }

    setLoading(true); setError('')
    try {
      const { userId, walletId } = getSession()
      if (!walletId) throw new Error('Session expirée')

      if (mode === 'depot') {
        const res = await api.initierDepot(walletId, num, method)
        // Sauvegarder l'orderId avant la redirection
        localStorage.setItem('eyespay_pending_depot', JSON.stringify({
          orderId: res.orderId,
          amount: num,
          method,
        }))
        // Rediriger vers NabooPay (pas de nouvel onglet)
        window.location.href = res.checkout_url
      } else {
        const profile = JSON.parse(localStorage.getItem('eyespay_user') || '{}')
        const nomComplet = profile.fullName || 'Utilisateur EyesPay'
        await api.initierRetrait(walletId, num, method, `+221${phone}`, nomComplet)
        setSuccessMode('retrait')
        setSuccessMethod(method)
        setSuccessAmount(num)
        setNewBalance(null)
        setDone(true)
        loadBalance()
      }
    } catch (e) {
      setError(e.message || 'Une erreur est survenue')
      setLoading(false)
    }
  }

  const reset = () => {
    setDone(false); setAmount('0'); setPhone(''); setError(''); setNewBalance(null)
  }

  const canSubmit = num > 0 && !loading &&
    (mode === 'depot' || (mode === 'retrait' && num >= MIN_RETRAIT && phone.replace(/\D/g, '').length >= 8 && num <= (balance ?? 0)))

  return (
    <div style={{
      width: '100%', minHeight: '100%',
      background: EYESPAY.bgDeep, fontFamily: 'Inter, system-ui, sans-serif',
      color: '#fff',
    }}>
      {verifying && <VerifyingOverlay />}
      <Header balance={balance} balanceLoading={balanceLoading} mode={done ? successMode : mode} />

      {done ? (
        <SuccessScreen
          mode={successMode} amount={successAmount} method={successMethod}
          newBalance={newBalance} onReset={reset}
        />
      ) : (
        <>
          <ModeToggle mode={mode} setMode={m => { setMode(m); setError(''); setPhone('') }} />
          {mode === 'retrait'
            ? <RetraitMethodCards method={method} onSelect={m => { setMethod(m); setPhone('') }} phone={phone} onPhone={setPhone} />
            : <MethodSelector selected={method} onSelect={setMethod} />
          }
          <AmountPicker amount={amount} setAmount={setAmount} balance={balance} mode={mode} />

          {error && (
            <div style={{
              margin: '0 22px 12px', padding: '10px 14px', borderRadius: 12,
              background: 'rgba(251,113,133,0.10)', border: '1px solid rgba(251,113,133,0.25)',
              fontSize: 14, color: EYESPAY.rose, fontWeight: 600,
            }}>{error}</div>
          )}

          <div style={{ padding: '0 22px' }}>
            <div
              onClick={canSubmit ? handleSubmit : undefined}
              style={{
                height: 56, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: canSubmit
                  ? `linear-gradient(135deg, ${EYESPAY.greenBright}, ${EYESPAY.greenMid})`
                  : 'rgba(255,255,255,0.08)',
                color: canSubmit ? '#06231a' : EYESPAY.textMuted,
                fontSize: 14, fontWeight: 800,
                cursor: canSubmit ? 'pointer' : 'not-allowed',
                boxShadow: canSubmit ? `0 12px 28px ${EYESPAY.greenBright}44` : 'none',
              }}
            >
              {loading ? '···' : mode === 'depot'
                ? 'DÉPOSER'
                : `RETIRER VIA ${METHODS.find(m => m.id === method)?.label?.toUpperCase()}`
              }
            </div>
          </div>
          <div style={{ height: 100 }} />
        </>
      )}
    </div>
  )
}
