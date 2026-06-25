import React from 'react'
import { EYESPAY, Icon, I, Avatar, HeroTopo } from '../../shared/index.jsx'
import { api, getSession } from '../../services/api.js'
import logoWave from '../../assets/logo-wave.png'
import logoOrange from '../../assets/logo-orange.png'

function fmtBal(n) {
  if (n == null) return '—'
  return Number(n).toLocaleString('fr-FR').replace(/ /g, ' ')
}

function nowStamp() {
  return new Date().toLocaleString('fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

// ── Mini header ──────────────────────────────────────────────
function SendHeader({ accent, heroStyle, title = 'Envoyer', balance, balanceLoading }) {
  const [hide, setHide] = React.useState(false)
  return (
    <div style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 200,
        background: heroStyle === 'minimal'
          ? '#0a1a13'
          : `linear-gradient(180deg, ${EYESPAY.greenMid} 0%, #0d4a2e 100%)`,
        overflow: 'hidden',
      }}>
        <HeroTopo accent={accent} style={heroStyle} />
        <svg width="100%" height="40" viewBox="0 0 390 40" preserveAspectRatio="none" style={{ position: 'absolute', bottom: -1, left: 0 }}>
          <path d="M0 40 Q 195 0 390 40 L 390 40 L 0 40 Z" fill={EYESPAY.bgDeep} />
        </svg>
      </div>

      <div style={{
        position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: 'calc(env(safe-area-inset-top,44px) + 14px) 22px 0', color: '#fff',
      }}>
        <div style={{
          width: 38, height: 38, borderRadius: '50%',
          background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{I.back}</div>
        <span style={{ fontSize: 15, fontWeight: 700 }}>{title}</span>
        <div style={{
          width: 38, height: 38, borderRadius: '50%',
          background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{I.calendar}</div>
      </div>

      <div style={{
        position: 'relative', margin: '22px 22px 0',
        padding: '10px 14px', borderRadius: 16,
        background: 'rgba(0,0,0,0.32)', border: '1px solid rgba(255,255,255,0.15)',
        backdropFilter: 'blur(12px)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        color: '#fff',
      }}>
        <div>
          <div style={{ fontSize: 10, opacity: 0.7, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.6 }}>Solde disponible</div>
          <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: -0.4, marginTop: 2 }}>
            {balanceLoading
              ? <span style={{ opacity: 0.5 }}>···</span>
              : hide ? '•••••••' : <>{fmtBal(balance)} <span style={{ fontSize: 14, opacity: 0.7 }}>XOF</span></>
            }
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div
            onClick={() => {}}
            style={{
              padding: '3px 9px', borderRadius: 999,
              background: `${accent}26`, color: accent,
              fontSize: 10, fontWeight: 700,
            }}>Portefeuille</div>
          <div
            onClick={() => setHide(h => !h)}
            style={{
              width: 32, height: 32, borderRadius: '50%',
              background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', cursor: 'pointer',
            }}
          >
            {hide
              ? <Icon d="M3 3l18 18M10.5 10.5a2 2 0 0 0 3 3M9.4 5.5a10 10 0 0 1 12.6 6.5 9.8 9.8 0 0 1-3 4.2M6.6 6.6A10 10 0 0 0 2 12s4 7 10 7a9.6 9.6 0 0 0 4-1" size={14} stroke={1.8} />
              : I.eye}
          </div>
        </div>
      </div>

      <div style={{ height: 20 }} />
    </div>
  )
}

// ── Step dots ─────────────────────────────────────────────────
function StepDots({ step, accent }) {
  const labels = ['Type', 'Destinataire', 'Montant', 'Confirmé']
  return (
    <div style={{
      padding: '0 22px 16px',
      display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 4,
    }}>
      {labels.map((l, i) => {
        const active = i === step
        const done = i < step
        return (
          <React.Fragment key={i}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: active ? 6 : 0,
              padding: active ? '5px 10px' : '5px',
              borderRadius: 999,
              background: active ? `${accent}22` : 'rgba(255,255,255,0.04)',
              border: active ? `1px solid ${accent}66` : '1px solid rgba(255,255,255,0.08)',
            }}>
              <div style={{
                width: 16, height: 16, borderRadius: '50%',
                background: done ? accent : (active ? '#fff' : 'rgba(255,255,255,0.12)'),
                color: done ? '#06231a' : (active ? '#0a1410' : EYESPAY.textMuted),
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 9, fontWeight: 800,
              }}>{done ? '✓' : (i + 1)}</div>
              {active && (
                <span style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{l}</span>
              )}
            </div>
            {i < 3 && <div style={{
              width: 14, height: 1.5, borderRadius: 999,
              background: i < step ? accent : 'rgba(255,255,255,0.12)',
            }} />}
          </React.Fragment>
        )
      })}
    </div>
  )
}

// ── Step 0: Type ──────────────────────────────────────────────
function StepType({ accent, onPick }) {
  return (
    <div style={{ padding: '0 22px' }}>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>
          Étape 1 sur 4
        </div>
        <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.6, marginTop: 2, color: '#fff' }}>
          Que veux-tu faire ?
        </div>
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, marginTop: 3 }}>
          Choisis le type de transfert. Le mode change selon le destinataire.
        </div>
      </div>

      {/* Proche — envoi direct */}
      <div
        onClick={() => onPick('proche')}
        style={{
          padding: 18, borderRadius: 22, marginBottom: 12,
          background: `linear-gradient(135deg, ${accent}1f 0%, rgba(74,222,128,0.04) 100%)`,
          border: `1px solid ${accent}55`,
          boxShadow: `0 0 30px ${accent}1a`,
          position: 'relative', overflow: 'hidden', cursor: 'pointer',
        }}>
        <div style={{
          position: 'absolute', top: -40, right: -30, width: 140, height: 140,
          borderRadius: '50%', background: `radial-gradient(circle, ${accent}33 0%, transparent 70%)`,
          filter: 'blur(20px)',
        }} />
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, position: 'relative' }}>
          <div style={{
            width: 52, height: 52, borderRadius: 16,
            background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
            color: '#06231a',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 8px 20px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.30)`,
            flexShrink: 0,
          }}>{I.users}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
              <span style={{ fontSize: 16, fontWeight: 800, color: '#fff', letterSpacing: -0.3 }}>Envoyer à un proche</span>
              <span style={{ color: accent }}>{I.zap}</span>
            </div>
            <div style={{ fontSize: 14, color: EYESPAY.textSoft, marginBottom: 14 }}>
              Famille, ami, collègue — l'argent arrive immédiatement.
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {['Instantané', 'Sans rétention', 'Pas de confirmation'].map((t, i) => (
                <span key={i} style={{
                  padding: '4px 9px', borderRadius: 999,
                  background: `${accent}26`, color: accent,
                  fontSize: 10, fontWeight: 700,
                }}>● {t}</span>
              ))}
            </div>
          </div>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: '#fff', color: '#06231a',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, alignSelf: 'center',
          }}>{I.chev}</div>
        </div>
      </div>

      {/* Bien/Service — séquestre */}
      <div
        onClick={() => onPick('service')}
        style={{
          padding: 18, borderRadius: 22,
          background: 'linear-gradient(135deg, rgba(250,204,21,0.10) 0%, rgba(255,255,255,0.04) 100%)',
          border: '1px solid rgba(250,204,21,0.35)',
          boxShadow: '0 0 30px rgba(250,204,21,0.10)',
          position: 'relative', overflow: 'hidden', cursor: 'pointer',
        }}>
        <div style={{
          position: 'absolute', top: -40, right: -30, width: 140, height: 140,
          borderRadius: '50%', background: 'radial-gradient(circle, rgba(250,204,21,0.25) 0%, transparent 70%)',
          filter: 'blur(20px)',
        }} />
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, position: 'relative' }}>
          <div style={{
            width: 52, height: 52, borderRadius: 16,
            background: `linear-gradient(135deg, ${EYESPAY.yellow}, #f59e0b)`,
            color: '#3a2308',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 20px rgba(250,204,21,0.45), inset 0 1px 0 rgba(255,255,255,0.30)',
            flexShrink: 0,
          }}>{I.shop}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 2 }}>
              <span style={{ fontSize: 16, fontWeight: 800, color: '#fff', letterSpacing: -0.3 }}>Payer un bien ou service</span>
              <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z" size={16} stroke={1.6} style={{ color: EYESPAY.yellow }} />
            </div>
            <div style={{ fontSize: 14, color: EYESPAY.textSoft, marginBottom: 14 }}>
              Commerçant, prestataire, vendeur — fonds bloqués jusqu'à réception.
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {['Protégé', 'Fonds en séquestre', 'Confirmation requise'].map((t, i) => (
                <span key={i} style={{
                  padding: '4px 9px', borderRadius: 999,
                  background: 'rgba(250,204,21,0.18)', color: EYESPAY.yellow,
                  fontSize: 10, fontWeight: 700,
                }}>● {t}</span>
              ))}
            </div>
          </div>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: '#fff', color: '#3a2308',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, alignSelf: 'center',
          }}>{I.chev}</div>
        </div>
      </div>

      {/* Partenaires de retrait */}
      <div style={{ marginTop: 28 }}>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.9, marginBottom: 12 }}>
          Retrait disponible via
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {/* Wave */}
          <div style={{
            flex: 1, padding: '12px 14px', borderRadius: 16,
            background: 'rgba(23,155,215,0.10)', border: '1px solid rgba(23,155,215,0.28)',
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <img src={logoWave} alt="Wave" style={{ width: 40, height: 40, borderRadius: 12, objectFit: 'cover', flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>Wave</div>
              <div style={{ fontSize: 10, color: 'rgba(23,155,215,0.85)', fontWeight: 600, marginTop: 1 }}>Retrait instantané</div>
            </div>
            <div style={{
              padding: '3px 7px', borderRadius: 999,
              background: 'rgba(23,155,215,0.20)', color: '#1BACE4',
              fontSize: 9, fontWeight: 700,
            }}>Dispo</div>
          </div>

          {/* Orange Money */}
          <div style={{
            flex: 1, padding: '12px 14px', borderRadius: 16,
            background: 'rgba(249,115,22,0.10)', border: '1px solid rgba(249,115,22,0.28)',
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <img src={logoOrange} alt="Orange Money" style={{ width: 40, height: 40, borderRadius: 12, objectFit: 'cover', flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>Orange Money</div>
              <div style={{ fontSize: 10, color: 'rgba(249,115,22,0.85)', fontWeight: 600, marginTop: 1 }}>Retrait instantané</div>
            </div>
            <div style={{
              padding: '3px 7px', borderRadius: 999,
              background: 'rgba(249,115,22,0.20)', color: '#F97316',
              fontSize: 9, fontWeight: 700,
            }}>Dispo</div>
          </div>
        </div>
      </div>

      {/* Escrow explainer */}
      <div style={{
        marginTop: 28, padding: 16, borderRadius: 18,
        background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12 }}>
          Comment la protection fonctionne
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            { n: 1, t: 'Tu paies', d: 'Eyespay bloque les fonds en séquestre.' },
            { n: 2, t: 'Le vendeur livre', d: 'Le bien ou la prestation est exécuté.' },
            { n: 3, t: 'Tu confirmes', d: 'Les fonds sont libérés au vendeur.' },
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <div style={{
                width: 22, height: 22, borderRadius: '50%',
                background: i === 0 ? `${accent}33` : 'rgba(255,255,255,0.06)',
                border: i === 0 ? `1px solid ${accent}66` : '1px solid rgba(255,255,255,0.10)',
                color: i === 0 ? accent : EYESPAY.textSoft,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 10, fontWeight: 800, flexShrink: 0,
              }}>{s.n}</div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{s.t}</div>
                <div style={{ fontSize: 14, color: EYESPAY.textMuted, marginTop: 1 }}>{s.d}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{
          marginTop: 12, paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <span style={{ fontSize: 14, color: EYESPAY.textMuted }}>Litige ouvert sous 30 jours</span>
          <span style={{ fontSize: 14, color: accent, fontWeight: 700 }}>En savoir plus →</span>
        </div>
      </div>

      {/* Ce mois-ci */}
      <div style={{ marginTop: 34 }}>
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 14 }}>
          Ce mois-ci
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <div style={{
            padding: 12, borderRadius: 14,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
              <span style={{ color: accent }}>{I.users}</span>
              <span style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600 }}>Proches</span>
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#fff' }}>— envois</div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 2 }}>— XOF</div>
          </div>
          <div style={{
            padding: 12, borderRadius: 14,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
              <span style={{ color: EYESPAY.yellow }}>{I.shop}</span>
              <span style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600 }}>Bien / Service</span>
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#fff' }}>— paiements</div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 2 }}>— XOF</div>
          </div>
        </div>
      </div>

      <div style={{ height: 100 }} />
    </div>
  )
}

// ── Step 1a: Destinataire proche ──────────────────────────────
function StepRecipientProche({ accent, onNext }) {
  const [phone, setPhone] = React.useState('')
  const [searching, setSearching] = React.useState(false)
  const [found, setFound] = React.useState(null)
  const [error, setError] = React.useState('')

  const RECENTS = [
    { n: 'Adjoua' }, { n: 'Moussa' }, { n: 'Fatou' }, { n: 'Yao' }, { n: 'Awa' },
  ]
  const FAVS = [
    { n: 'Adjoua Kouamé', p: '+221 07 12 34 56 78', tag: 'Famille' },
    { n: 'Moussa Traoré', p: '+221 05 88 22 11 90', tag: 'Bureau' },
    { n: 'Fatou Diallo', p: '+221 01 90 45 67 23', tag: null },
  ]

  const doSearch = async () => {
    const clean = phone.replace(/\D/g, '').slice(-9)
    if (!clean || clean.length < 7) { setError('Numéro trop court'); return }
    setSearching(true); setFound(null); setError('')
    try {
      const user = await api.findByPhone(clean)
      setFound(user)
    } catch (e) {
      setError(e.message || 'Aucun compte EyesPay avec ce numéro')
    } finally {
      setSearching(false)
    }
  }

  return (
    <div style={{ padding: '0 22px' }}>
      <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
        Numéro du destinataire
      </div>

      {/* Phone input */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '12px 14px', borderRadius: 16,
        background: 'rgba(255,255,255,0.05)', border: `1px solid ${accent}44`,
        boxShadow: `0 0 18px ${accent}1f`,
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          paddingRight: 8, borderRight: '1px solid rgba(255,255,255,0.1)',
        }}>
          <span style={{ fontSize: 16 }}>🇸🇳</span>
          <span style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>+221</span>
          <span style={{ color: EYESPAY.textMuted }}>{I.chevD}</span>
        </div>
        <input
          placeholder="07 00 00 00 00"
          value={phone}
          onChange={e => { setPhone(e.target.value); setFound(null); setError('') }}
          onKeyDown={e => e.key === 'Enter' && doSearch()}
          inputMode="tel"
          style={{
            flex: 1, background: 'transparent', border: 0, outline: 'none',
            color: '#fff', fontSize: 16, fontWeight: 600, letterSpacing: 0.4,
            fontFamily: 'Inter',
          }}
        />
        <div
          onClick={doSearch}
          style={{
            width: 36, height: 36, borderRadius: 10,
            background: accent, color: '#06231a',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', flexShrink: 0,
            opacity: searching ? 0.6 : 1,
          }}>
          {searching ? <span style={{ fontSize: 14 }}>···</span> : I.search}
        </div>
      </div>

      {/* Quick alternatives */}
      <div style={{ display: 'flex', gap: 10, marginTop: 12 }}>
        <div style={{
          flex: 1, padding: '12px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: `${accent}1f`, color: accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{I.qr}</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Scanner</div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted }}>QR Eyespay</div>
          </div>
        </div>
        <div style={{
          flex: 1, padding: '12px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: `${EYESPAY.blue}1f`, color: EYESPAY.blue,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{I.users}</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Contacts</div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted }}>Du téléphone</div>
          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div style={{
          marginTop: 10, padding: '10px 14px', borderRadius: 12,
          background: 'rgba(251,113,133,0.10)', border: '1px solid rgba(251,113,133,0.25)',
          fontSize: 14, color: EYESPAY.rose, fontWeight: 600,
        }}>{error}</div>
      )}

      {/* Found user */}
      {found && (
        <div
          onClick={() => onNext(found)}
          style={{
            marginTop: 12, padding: '14px', borderRadius: 16,
            background: `${accent}0f`, border: `1px solid ${accent}44`,
            display: 'flex', alignItems: 'center', gap: 12,
            cursor: 'pointer',
          }}>
          <Avatar name={found.nom} size={44} ring={EYESPAY.bgDeep} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>{found.nom}</div>
            <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontFamily: 'JetBrains Mono, monospace', marginTop: 1 }}>
              +221 {found.telephone}
            </div>
            <div style={{ marginTop: 4, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: accent }} />
              <span style={{ fontSize: 10, fontWeight: 700, color: accent }}>Compte EyesPay vérifié</span>
            </div>
          </div>
          <div style={{
            padding: '8px 14px', borderRadius: 999,
            background: accent, color: '#06231a',
            fontSize: 14, fontWeight: 800,
          }}>Choisir</div>
        </div>
      )}

      {/* Récents */}
      <div style={{ marginTop: 34 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Récents</div>
        </div>
        <div style={{ display: 'flex', gap: 14 }}>
          {RECENTS.map((r, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <Avatar name={r.n} size={44} ring={EYESPAY.bgDeep} />
              <span style={{ fontSize: 10, color: EYESPAY.textSoft, fontWeight: 500 }}>{r.n}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Favoris */}
      <div style={{ marginTop: 34 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Favoris</div>
          <span style={{ fontSize: 14, color: accent, fontWeight: 600 }}>Gérer →</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {FAVS.map((f, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px', borderRadius: 16,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
            }}>
              <Avatar name={f.n} size={38} ring={EYESPAY.bgDeep} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{f.n}</div>
                <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontFamily: 'JetBrains Mono, monospace' }}>{f.p}</div>
              </div>
              {f.tag && (
                <span style={{
                  padding: '3px 8px', borderRadius: 999,
                  background: `${accent}1f`, color: accent,
                  fontSize: 10, fontWeight: 700,
                }}>{f.tag}</span>
              )}
              <div style={{ color: EYESPAY.textDim }}>{I.chev}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ height: 100 }} />
    </div>
  )
}

// ── Merchant search overlay ────────────────────────────────────
const ALL_MERCHANTS = [
  { n: 'Marché Akwaba', cat: 'Alimentation', dist: '0.4 km', tag: 'Partenaire', hue: 145, rating: 4.8 },
  { n: 'Coumba Café', cat: 'Restauration', dist: '0.8 km', tag: null, hue: 30, rating: 4.5 },
  { n: 'Pharmacie Plus', cat: 'Santé', dist: '1.2 km', tag: 'Partenaire', hue: 200, rating: 4.9 },
  { n: 'Tech Boutik', cat: 'Électronique', dist: '0.9 km', tag: 'Partenaire', hue: 220, rating: 4.6 },
  { n: 'Wari Express', cat: 'Logistique', dist: '2.1 km', tag: null, hue: 280, rating: 4.3 },
]
const CATEGORIES = ['Tous', 'Alimentation', 'Restauration', 'Santé', 'Électronique', 'Logistique']
const RECENT_SEARCHES = ['Marché Akwaba', 'Pharmacie', 'Coumba']

function MerchantList({ items, accent, highlight, onPick }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {items.map((m, i) => (
        <div key={i} onClick={() => onPick && onPick(m)} style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '12px 14px', borderRadius: 16,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          cursor: 'pointer',
        }}>
          <div style={{
            width: 44, height: 44, borderRadius: 13,
            background: `linear-gradient(135deg, oklch(0.62 0.18 ${m.hue}), oklch(0.32 0.20 ${m.hue + 40}))`,
            position: 'relative', overflow: 'hidden',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', flexShrink: 0,
          }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.10) 0 3px, transparent 3px 12px)',
            }} />
            <span style={{ position: 'relative', zIndex: 1 }}>{I.shop}</span>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>
                {highlight ? highlight(m.n) : m.n}
              </span>
              {m.tag && (
                <span style={{
                  padding: '2px 6px', borderRadius: 999,
                  background: `${accent}26`, color: accent,
                  fontSize: 9, fontWeight: 700,
                }}>● {m.tag}</span>
              )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 2 }}>
              <span style={{ fontSize: 14, color: EYESPAY.textMuted }}>{m.cat}</span>
              <span style={{ width: 3, height: 3, borderRadius: '50%', background: EYESPAY.textDim }} />
              <span style={{ fontSize: 14, color: EYESPAY.textMuted }}>{m.dist}</span>
              <span style={{ width: 3, height: 3, borderRadius: '50%', background: EYESPAY.textDim }} />
              <span style={{ fontSize: 14, color: EYESPAY.yellow, fontWeight: 600 }}>★ {m.rating}</span>
            </div>
          </div>
          <div style={{ color: EYESPAY.textDim }}>{I.chev}</div>
        </div>
      ))}
    </div>
  )
}

function MerchantSearchOverlay({ accent, onClose, onPick }) {
  const [query, setQuery] = React.useState('')
  const [cat, setCat] = React.useState('Tous')
  const inputRef = React.useRef(null)

  React.useEffect(() => { inputRef.current?.focus() }, [])

  const q = query.trim().toLowerCase()
  const filtered = ALL_MERCHANTS.filter(m =>
    (cat === 'Tous' || m.cat === cat) &&
    (q === '' || m.n.toLowerCase().includes(q))
  )
  const hasQuery = q !== ''

  const highlight = (text) => {
    if (!hasQuery) return text
    const lower = text.toLowerCase()
    const idx = lower.indexOf(q)
    if (idx < 0) return text
    return <>
      {text.slice(0, idx)}
      <mark style={{ background: `${accent}33`, color: '#fff', borderRadius: 4, padding: '0 2px' }}>{text.slice(idx, idx + q.length)}</mark>
      {text.slice(idx + q.length)}
    </>
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 40,
      background: 'linear-gradient(180deg, #0a1a13 0%, #050a08 100%)',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Header */}
      <div style={{
        padding: 'calc(env(safe-area-inset-top,44px) + 8px) 16px 14px',
        background: 'rgba(10,26,19,0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '12px 14px', borderRadius: 18,
          background: 'rgba(255,255,255,0.05)', border: `1px solid ${accent}55`,
          boxShadow: `0 0 22px ${accent}22`,
        }}>
          <span style={{ color: accent }}>{I.search}</span>
          <input
            ref={inputRef}
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Nom du marchand…"
            style={{
              flex: 1, background: 'transparent', border: 0, outline: 'none',
              color: '#fff', fontSize: 14, fontWeight: 500, fontFamily: 'Inter',
            }}
          />
          {hasQuery && (
            <div onClick={() => setQuery('')} style={{
              width: 22, height: 22, borderRadius: '50%',
              background: 'rgba(255,255,255,0.10)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', cursor: 'pointer',
            }}>
              <Icon d="M6 6 18 18M18 6 6 18" size={12} />
            </div>
          )}
          <div
            onClick={onClose}
            style={{
              padding: '4px 10px', borderRadius: 999,
              background: 'rgba(255,255,255,0.08)', color: '#fff',
              fontSize: 14, fontWeight: 700, cursor: 'pointer',
            }}
          >Annuler</div>
        </div>
        {/* Category chips */}
        <div style={{
          display: 'flex', gap: 6, marginTop: 12, overflowX: 'auto',
          marginLeft: -16, marginRight: -16, paddingLeft: 16, paddingRight: 16,
        }}>
          {CATEGORIES.map(c => (
            <div key={c} onClick={() => setCat(c)} style={{
              flexShrink: 0, padding: '5px 11px', borderRadius: 999,
              background: cat === c ? `${accent}22` : 'rgba(255,255,255,0.04)',
              border: cat === c ? `1px solid ${accent}66` : '1px solid rgba(255,255,255,0.08)',
              color: cat === c ? '#fff' : EYESPAY.textSoft,
              fontSize: 14, fontWeight: 700, cursor: 'pointer',
            }}>{c}</div>
          ))}
        </div>
      </div>

      {/* Body */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '14px 16px 30px' }}>
        {!hasQuery ? (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
                Recherches récentes
              </span>
              <span style={{ fontSize: 14, color: accent, fontWeight: 600 }}>Effacer</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 24 }}>
              {RECENT_SEARCHES.map(s => (
                <div key={s} onClick={() => setQuery(s)} style={{
                  display: 'flex', alignItems: 'center', gap: 5,
                  padding: '6px 10px', borderRadius: 999,
                  background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                  fontSize: 14, fontWeight: 600, color: '#fff', cursor: 'pointer',
                }}>
                  <Icon d="M12 8v4l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" size={11} stroke={1.6} style={{ color: EYESPAY.textMuted }} />
                  {s}
                </div>
              ))}
            </div>
            <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
              Suggestions près de toi
            </div>
            <MerchantList items={ALL_MERCHANTS.slice(0, 4)} accent={accent} onPick={m => { onPick(m); onClose() }} />
          </>
        ) : filtered.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '60px 22px', textAlign: 'center' }}>
            <div style={{
              width: 64, height: 64, borderRadius: '50%',
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: EYESPAY.textMuted, marginBottom: 16,
            }}>{I.search}</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', marginBottom: 4 }}>Aucun marchand trouvé</div>
            <div style={{ fontSize: 14, color: EYESPAY.textMuted, maxWidth: 240 }}>
              Aucun résultat pour <strong style={{ color: '#fff' }}>"{query}"</strong>.
            </div>
          </div>
        ) : (
          <MerchantList items={filtered} accent={accent} highlight={highlight} onPick={m => { onPick(m); onClose() }} />
        )}
      </div>
    </div>
  )
}

// ── Step 1b: Destinataire service/marchand ────────────────────
function StepRecipientService({ accent, onNext }) {
  const [searchOpen, setSearchOpen] = React.useState(false)

  const RECENT_MERCHANTS = [
    { n: 'Marché Akwaba', cat: 'Alimentation', last: '12 500', tag: 'Partenaire', hue: 145 },
    { n: 'Coumba Café', cat: 'Restauration', last: '4 200', tag: null, hue: 30 },
    { n: 'Pharmacie Plus', cat: 'Santé', last: '8 750', tag: 'Partenaire', hue: 200 },
  ]
  const PARTNERS = [
    { n: 'Wari Express', cat: 'Logistique', off: '-15%', hue: 280 },
    { n: 'Tech Boutik', cat: 'Électronique', off: 'Cashback 5%', hue: 220 },
    { n: 'Bara Foods', cat: 'Restaurant', off: null, hue: 50 },
  ]

  const handleMerchant = (m) => onNext({ nom: m.n, telephone: '', portefeuille: null })

  return (
    <>
      {searchOpen && (
        <MerchantSearchOverlay
          accent={accent}
          onClose={() => setSearchOpen(false)}
          onPick={handleMerchant}
        />
      )}

      <div style={{ padding: '0 22px' }}>
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
          Rechercher un marchand
        </div>

        {/* Search bar (tappable → overlay) */}
        <div
          onClick={() => setSearchOpen(true)}
          style={{
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '14px 16px', borderRadius: 18,
            background: 'rgba(255,255,255,0.05)', border: `1px solid ${accent}44`,
            boxShadow: `0 0 22px ${accent}22`, cursor: 'pointer',
          }}
        >
          <span style={{ color: accent }}>{I.search}</span>
          <span style={{ flex: 1, color: EYESPAY.textSoft, fontSize: 14, fontWeight: 500 }}>
            Nom du marchand ou numéro Eyespay…
          </span>
          <div style={{
            padding: '4px 9px', borderRadius: 999,
            background: 'rgba(255,255,255,0.08)',
            fontSize: 10, fontWeight: 700, color: EYESPAY.textSoft,
          }}>Nom ou N°</div>
        </div>

        {/* QR scanner */}
        <div style={{
          marginTop: 12, padding: '14px 16px', borderRadius: 18,
          background: 'rgba(250,204,21,0.08)', border: '1px solid rgba(250,204,21,0.30)',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 44, height: 44, borderRadius: 14,
            background: `linear-gradient(135deg, ${EYESPAY.yellow}, #f59e0b)`,
            color: '#3a2308',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 6px 16px rgba(250,204,21,0.40)', flexShrink: 0,
          }}>{I.qr}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>Scanner le QR du marchand</div>
            <div style={{ fontSize: 14, color: EYESPAY.textMuted, marginTop: 1 }}>
              Le mode séquestre s'active automatiquement
            </div>
          </div>
          <div style={{
            width: 32, height: 32, borderRadius: '50%',
            background: '#fff', color: '#3a2308',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>{I.chev}</div>
        </div>

        {/* Marchands récents */}
        <div style={{ marginTop: 34 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>
              Marchands récents
            </div>
            <span style={{ fontSize: 14, color: accent, fontWeight: 600 }}>Tout →</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {RECENT_MERCHANTS.map((m, i) => (
              <div key={i} onClick={() => handleMerchant(m)} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '12px 14px', borderRadius: 16,
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
                cursor: 'pointer',
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 12,
                  background: `linear-gradient(135deg, oklch(0.62 0.18 ${m.hue}), oklch(0.32 0.20 ${m.hue + 40}))`,
                  position: 'relative', overflow: 'hidden',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#fff', flexShrink: 0,
                }}>
                  <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.10) 0 3px, transparent 3px 12px)' }} />
                  <span style={{ position: 'relative', zIndex: 1 }}>{I.shop}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{m.n}</span>
                    {m.tag && (
                      <span style={{
                        padding: '2px 6px', borderRadius: 999,
                        background: `${accent}26`, color: accent,
                        fontSize: 9, fontWeight: 700,
                      }}>● {m.tag}</span>
                    )}
                  </div>
                  <div style={{ fontSize: 14, color: EYESPAY.textMuted, marginTop: 1 }}>
                    {m.cat} · dernier paiement {m.last} XOF
                  </div>
                </div>
                <div style={{ color: EYESPAY.textDim }}>{I.chev}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Boutiques partenaires */}
        <div style={{ marginTop: 34 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
            <div>
              <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Découvrir</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: '#fff', marginTop: 1 }}>Boutiques partenaires</div>
            </div>
            <span style={{ fontSize: 14, color: accent, fontWeight: 600 }}>Carte →</span>
          </div>
          <div style={{
            display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 4,
            marginLeft: -22, marginRight: -22, paddingLeft: 22, paddingRight: 22,
          }}>
            {PARTNERS.map((s, i) => (
              <div key={i} style={{
                flexShrink: 0, width: 170, borderRadius: 16, overflow: 'hidden',
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
              }}>
                <div style={{
                  height: 84, position: 'relative',
                  background: `linear-gradient(135deg, oklch(0.65 0.18 ${s.hue}), oklch(0.35 0.20 ${s.hue + 40}))`,
                  display: 'flex', alignItems: 'flex-end', padding: 8,
                }}>
                  <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.05) 0 4px, transparent 4px 16px)' }} />
                  {s.off && (
                    <span style={{
                      padding: '3px 8px', borderRadius: 999,
                      background: accent, color: '#06231a',
                      fontSize: 10, fontWeight: 800, position: 'relative',
                    }}>{s.off}</span>
                  )}
                </div>
                <div style={{ padding: '10px 12px' }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{s.n}</div>
                  <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 2 }}>{s.cat}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info banner */}
        <div style={{
          marginTop: 28, padding: '10px 12px', borderRadius: 14,
          background: 'rgba(250,204,21,0.08)', border: '1px solid rgba(250,204,21,0.22)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{ color: EYESPAY.yellow, flexShrink: 0 }}>
            <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z" size={18} />
          </div>
          <div style={{ fontSize: 14, color: EYESPAY.textSoft, lineHeight: 1.4 }}>
            Tu paies un <strong style={{ color: '#fff' }}>marchand</strong> — les fonds restent bloqués jusqu'à ta confirmation de réception.
          </div>
        </div>

        <div style={{ height: 100 }} />
      </div>
    </>
  )
}

// ── Step 2: Montant ───────────────────────────────────────────
function StepAmount({ accent, txType, recipient, balance, onNext }) {
  const [amount, setAmount] = React.useState('5000')
  const [note, setNote] = React.useState('')
  const FEE = txType === 'service' ? 150 : 0
  const num = parseInt(amount) || 0
  const formatted = num.toLocaleString('fr-FR').replace(/ /g, ' ')
  const total = num + FEE
  const remaining = Math.max(0, (balance ?? 0) - total)
  const isEscrow = txType === 'service'
  const QUICK = [5000, 10000, 30000, 50000]
  const KEYS = ['1','2','3','4','5','6','7','8','9','.','0','⌫']
  const canSend = num > 0 && num <= (balance ?? Infinity)

  return (
    <div style={{ padding: '0 22px' }}>
      {/* Mode banner */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '8px 12px', borderRadius: 14, marginBottom: 14,
        background: isEscrow ? 'rgba(250,204,21,0.10)' : `${accent}1a`,
        border: isEscrow ? '1px solid rgba(250,204,21,0.30)' : `1px solid ${accent}55`,
      }}>
        <div style={{
          width: 26, height: 26, borderRadius: 8,
          background: isEscrow ? 'rgba(250,204,21,0.20)' : `${accent}33`,
          color: isEscrow ? EYESPAY.yellow : accent,
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>
          {isEscrow ? <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z" size={14} /> : I.zap}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>
            {isEscrow ? 'Paiement protégé' : 'Envoi direct'}
          </div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted }}>
            {isEscrow ? "Fonds bloqués jusqu'à ta confirmation" : 'Le destinataire reçoit immédiatement'}
          </div>
        </div>
        <span style={{ fontSize: 10, fontWeight: 700, color: isEscrow ? EYESPAY.yellow : accent }}>
          {isEscrow ? 'Séquestre' : 'Instantané'}
        </span>
      </div>

      {/* Recipient pill */}
      {recipient && (
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '10px 12px', borderRadius: 999,
          background: 'rgba(255,255,255,0.05)', border: `1px solid ${accent}55`,
          marginBottom: 20, boxShadow: `0 0 18px ${accent}1a`,
        }}>
          <Avatar name={recipient.nom} size={36} ring={EYESPAY.bgDeep} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{recipient.nom}</div>
            {recipient.telephone && (
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontFamily: 'JetBrains Mono, monospace' }}>+221 {recipient.telephone}</div>
            )}
          </div>
          <div style={{
            padding: '3px 8px', borderRadius: 999,
            background: `${accent}26`, color: accent,
            fontSize: 9, fontWeight: 700,
          }}>{isEscrow ? '● Marchand' : '● Eyespay'}</div>
        </div>
      )}

      {/* Big amount */}
      <div style={{ textAlign: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Montant à envoyer</div>
        <div style={{ marginTop: 8, display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 8 }}>
          <span style={{
            fontSize: 56, fontWeight: 800, letterSpacing: -2.4, lineHeight: 1,
            color: num > (balance ?? Infinity) ? EYESPAY.rose : '#fff',
          }}>{formatted}</span>
          <span style={{ fontSize: 18, color: EYESPAY.textSoft, fontWeight: 600 }}>XOF</span>
        </div>
        {balance != null && (
          <div style={{ marginTop: 8, fontSize: 14, color: num > balance ? EYESPAY.rose : accent, fontWeight: 600 }}>
            {num > balance ? 'Solde insuffisant' : `Solde après envoi : ${fmtBal(remaining)} XOF`}
          </div>
        )}
      </div>

      {/* Quick chips */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {QUICK.map(q => (
          <div key={q} onClick={() => setAmount(String(q))} style={{
            flex: 1, padding: '9px 0', borderRadius: 999,
            background: num === q ? `${accent}22` : 'rgba(255,255,255,0.04)',
            border: num === q ? `1px solid ${accent}66` : '1px solid rgba(255,255,255,0.08)',
            color: num === q ? accent : '#fff',
            fontSize: 14, fontWeight: 700, textAlign: 'center', cursor: 'pointer',
          }}>
            {q.toLocaleString('fr-FR').replace(/ /g, ' ')}
          </div>
        ))}
      </div>

      {/* Note */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 14px', borderRadius: 14,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
        marginBottom: 16,
      }}>
        <span style={{ color: EYESPAY.textMuted }}>
          <Icon d="M4 6h16M4 12h16M4 18h10" size={16} />
        </span>
        <input
          placeholder="Note (optionnel) — ex. Loyer, Anniversaire…"
          value={note}
          onChange={e => setNote(e.target.value)}
          style={{
            flex: 1, background: 'transparent', border: 0, outline: 'none',
            color: '#fff', fontSize: 14, fontFamily: 'Inter',
          }}
        />
      </div>

      {/* Numeric keypad */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginBottom: 16 }}>
        {KEYS.map((k, i) => (
          <div key={i} onClick={() => {
            if (k === '⌫') setAmount(a => a.slice(0, -1) || '0')
            else if (k === '.') return
            else setAmount(a => (a === '0' ? k : a + k))
          }} style={{
            height: 44, borderRadius: 14,
            background: k === '⌫' ? 'rgba(251,113,133,0.10)' : 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, fontWeight: 700, color: k === '⌫' ? EYESPAY.rose : '#fff',
            cursor: 'pointer', userSelect: 'none', WebkitUserSelect: 'none',
          }}>{k}</div>
        ))}
      </div>

      {/* Fee breakdown */}
      <div style={{
        padding: 14, borderRadius: 16,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        marginBottom: 16, fontSize: 14,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: EYESPAY.textSoft, marginBottom: 6 }}>
          <span>Montant</span><span style={{ color: '#fff', fontWeight: 600 }}>{formatted} XOF</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: EYESPAY.textSoft }}>
          <span>Frais Eyespay</span><span style={{ color: '#fff', fontWeight: 600 }}>{FEE} XOF</span>
        </div>
        <div style={{
          marginTop: 10, paddingTop: 10, borderTop: '1px solid rgba(255,255,255,0.08)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
        }}>
          <span style={{ color: '#fff', fontWeight: 700 }}>Total à débiter</span>
          <span style={{ color: accent, fontSize: 18, fontWeight: 800, letterSpacing: -0.4 }}>
            {total.toLocaleString('fr-FR').replace(/ /g, ' ')} XOF
          </span>
        </div>
      </div>

      {/* Confirm button */}
      <div
        onClick={() => { if (canSend) onNext(num, note) }}
        style={{
          position: 'relative', height: 56, borderRadius: 999,
          background: !canSend ? 'rgba(255,255,255,0.08)'
            : isEscrow ? `linear-gradient(135deg, ${EYESPAY.yellow}, #f59e0b)`
            : `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
          boxShadow: !canSend ? 'none'
            : isEscrow ? '0 12px 28px rgba(250,204,21,0.45), inset 0 1px 0 rgba(255,255,255,0.3)'
            : `0 12px 28px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.3)`,
          overflow: 'hidden',
          cursor: canSend ? 'pointer' : 'not-allowed',
        }}>
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 10,
          color: !canSend ? EYESPAY.textMuted : (isEscrow ? '#3a2308' : '#06231a'),
          fontSize: 14, fontWeight: 800, letterSpacing: 0.4,
        }}>
          {canSend && (
            <div style={{
              width: 32, height: 32, borderRadius: '50%',
              background: isEscrow ? 'rgba(58,35,8,0.20)' : 'rgba(6,35,26,0.20)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {isEscrow ? <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z" size={16} /> : I.arrowUR}
            </div>
          )}
          {isEscrow ? 'BLOQUER LES FONDS' : "CONFIRMER L'ENVOI"}
        </div>
      </div>

      <div style={{ height: 100 }} />
    </div>
  )
}

// ── Step 3: Succès ────────────────────────────────────────────
function StepSuccess({ accent, txType, recipient, amount, note, txResult, onReset }) {
  const isEscrow = txType === 'service'
  const ref = txResult?.id ? `EYP-${txResult.id.slice(0, 8).toUpperCase()}` : '—'
  const date = txResult?.createdAt
    ? new Date(txResult.createdAt).toLocaleString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    : nowStamp()

  return (
    <div style={{ padding: '0 22px' }}>
      {/* Animated check + sparkles */}
      <div style={{ display: 'flex', justifyContent: 'center', position: 'relative', marginBottom: 8 }}>
        <div style={{
          width: 120, height: 120, borderRadius: '50%',
          background: isEscrow
            ? 'radial-gradient(circle, rgba(250,204,21,0.33) 0%, transparent 70%)'
            : `radial-gradient(circle, ${accent}33 0%, transparent 70%)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative',
        }}>
          <div style={{
            width: 84, height: 84, borderRadius: '50%',
            background: isEscrow
              ? `linear-gradient(135deg, ${EYESPAY.yellow}, #f59e0b)`
              : `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: isEscrow
              ? '0 12px 30px rgba(250,204,21,0.66), inset 0 1px 0 rgba(255,255,255,0.30)'
              : `0 12px 30px ${accent}66, inset 0 1px 0 rgba(255,255,255,0.30)`,
            color: isEscrow ? '#3a2308' : '#06231a',
          }}>
            {isEscrow
              ? <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z" size={36} stroke={2.4} />
              : <Icon d="M5 12 10 17 19 7" size={36} stroke={3} />}
          </div>
          {/* Sparkles */}
          {[0, 60, 120, 180, 240, 300].map(a => (
            <div key={a} style={{
              position: 'absolute', top: '50%', left: '50%',
              width: 4, height: 4, borderRadius: '50%',
              background: EYESPAY.yellow,
              transform: `translate(-50%,-50%) rotate(${a}deg) translateY(-58px)`,
              boxShadow: '0 0 6px rgba(250,204,21,0.8)',
            }} />
          ))}
        </div>
      </div>

      <div style={{ textAlign: 'center', marginBottom: 30 }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: -0.6 }}>
          {isEscrow ? 'Fonds en séquestre' : 'Envoi confirmé !'}
        </div>
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, marginTop: 4 }}>
          {isEscrow
            ? <><strong style={{ color: '#fff' }}>{fmtBal(amount)} XOF</strong> bloqués pour <strong style={{ color: '#fff' }}>{recipient?.nom || '—'}</strong></>
            : <><strong style={{ color: '#fff' }}>{fmtBal(amount)} XOF</strong> envoyés à <strong style={{ color: '#fff' }}>{recipient?.nom || '—'}</strong></>}
        </div>
      </div>

      {/* Escrow timeline (service uniquement) */}
      {isEscrow && (
        <div style={{
          padding: 16, borderRadius: 22, marginBottom: 16,
          background: 'rgba(250,204,21,0.06)', border: '1px solid rgba(250,204,21,0.25)',
        }}>
          <div style={{ fontSize: 14, color: EYESPAY.yellowSoft, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12 }}>
            État de la séquestre
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, position: 'relative' }}>
            <div style={{ position: 'absolute', left: 11, top: 12, bottom: 12, width: 1.5, background: 'rgba(255,255,255,0.10)' }} />
            {[
              { t: 'Payé — fonds bloqués', d: 'À l\'instant', done: true, on: true },
              { t: 'En attente de réception', d: 'Le marchand a 7 jours', done: false, on: true },
              { t: 'Confirmer la réception', d: 'Tu cliques quand reçu', done: false, on: false },
              { t: 'Fonds libérés', d: 'Versés au marchand', done: false, on: false },
            ].map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, position: 'relative' }}>
                <div style={{
                  width: 22, height: 22, borderRadius: '50%',
                  background: s.done ? EYESPAY.yellow : (s.on ? 'rgba(250,204,21,0.18)' : 'rgba(255,255,255,0.06)'),
                  border: s.on && !s.done ? '1px solid rgba(250,204,21,0.40)' : 'none',
                  color: s.done ? '#3a2308' : (s.on ? EYESPAY.yellow : EYESPAY.textDim),
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 10, fontWeight: 800, flexShrink: 0, position: 'relative', zIndex: 1,
                }}>{s.done ? '✓' : (i + 1)}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: s.on ? '#fff' : EYESPAY.textMuted }}>{s.t}</div>
                  <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{s.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Receipt avec ticket notches */}
      <div style={{
        padding: 18, borderRadius: 22,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        position: 'relative', marginBottom: 16,
      }}>
        <div style={{
          position: 'absolute', top: '50%', left: -10, width: 20, height: 20, borderRadius: '50%',
          background: EYESPAY.bgDeep, transform: 'translateY(-50%)',
          border: '1px solid rgba(255,255,255,0.06)',
        }} />
        <div style={{
          position: 'absolute', top: '50%', right: -10, width: 20, height: 20, borderRadius: '50%',
          background: EYESPAY.bgDeep, transform: 'translateY(-50%)',
          border: '1px solid rgba(255,255,255,0.06)',
        }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14, color: EYESPAY.textSoft }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Référence</span>
            <span style={{ color: '#fff', fontFamily: 'JetBrains Mono, monospace', fontWeight: 600 }}>{ref}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Date</span>
            <span style={{ color: '#fff', fontWeight: 600 }}>{date}</span>
          </div>
          {note && (
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Note</span>
              <span style={{ color: '#fff', fontWeight: 600 }}>{note}</span>
            </div>
          )}
        </div>
        <div style={{ margin: '14px -10px', borderTop: '1px dashed rgba(255,255,255,0.10)' }} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14, color: EYESPAY.textSoft }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Montant</span><span style={{ color: '#fff', fontWeight: 600 }}>{fmtBal(amount)} XOF</span>
          </div>
          {isEscrow && (
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Frais de protection</span><span style={{ color: '#fff', fontWeight: 600 }}>150 XOF</span>
            </div>
          )}
          <div style={{
            paddingTop: 8, borderTop: '1px solid rgba(255,255,255,0.08)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'baseline',
          }}>
            <span style={{ color: '#fff', fontWeight: 700 }}>Total</span>
            <span style={{ color: accent, fontSize: 17, fontWeight: 800 }}>
              {fmtBal(amount + (isEscrow ? 150 : 0))} XOF
            </span>
          </div>
        </div>
      </div>

      {/* Reaction row */}
      <div style={{
        padding: '12px 14px', borderRadius: 16,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginBottom: 16,
      }}>
        <div>
          <div style={{ fontSize: 14, color: EYESPAY.textSoft, fontWeight: 600 }}>Envoyer une réaction</div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{recipient?.nom || 'Le destinataire'} verra ton message</div>
        </div>
        <div style={{ display: 'flex', gap: 6 }}>
          {['🎉','❤️','🙏','👏','✨'].map((e, i) => (
            <div key={i} style={{
              width: 32, height: 32, borderRadius: '50%',
              background: i === 0 ? `${accent}26` : 'rgba(255,255,255,0.06)',
              border: i === 0 ? `1px solid ${accent}66` : '1px solid transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 16,
            }}>{e}</div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
        {isEscrow ? (
          <>
            <div style={{
              flex: 1, padding: '14px 0', borderRadius: 14,
              background: 'rgba(251,113,133,0.10)', border: '1px solid rgba(251,113,133,0.30)',
              textAlign: 'center', fontSize: 14, fontWeight: 700, color: EYESPAY.rose,
            }}>Signaler un problème</div>
            <div style={{
              flex: 1.4, padding: '14px 0', borderRadius: 14,
              background: `linear-gradient(135deg, ${EYESPAY.yellow}, #f59e0b)`,
              textAlign: 'center', fontSize: 14, fontWeight: 800, color: '#3a2308',
              boxShadow: '0 8px 22px rgba(250,204,21,0.40)',
            }}>Confirmer la réception</div>
          </>
        ) : (
          <>
            <div style={{
              flex: 1, padding: '14px 0', borderRadius: 14,
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
              textAlign: 'center', fontSize: 14, fontWeight: 700, color: '#fff',
            }}>Partager le reçu</div>
            <div
              onClick={onReset}
              style={{
                flex: 1, padding: '14px 0', borderRadius: 14,
                background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
                textAlign: 'center', fontSize: 14, fontWeight: 800, color: '#06231a',
                boxShadow: `0 8px 22px ${accent}44`, cursor: 'pointer',
              }}>Envoyer à nouveau</div>
          </>
        )}
      </div>

      <div style={{ textAlign: 'center', fontSize: 14, color: EYESPAY.textMuted, fontWeight: 600, padding: '12px 0' }}>
        Retour à l'accueil
      </div>

      <div style={{ height: 100 }} />
    </div>
  )
}

// ── Sending overlay ───────────────────────────────────────────
function SendingOverlay({ accent, txType, recipient, amount }) {
  const isEscrow = txType === 'service'
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 50,
      background: 'rgba(4,8,6,0.92)',
      backdropFilter: 'blur(20px)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16,
    }}>
      <div style={{
        width: 72, height: 72, borderRadius: '50%',
        background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: `0 0 40px ${accent}66`,
        animation: 'spin-slow 1.4s linear infinite',
      }}>
        {I.arrowUR}
        <style>{`@keyframes spin-slow { to { transform: rotate(360deg); } }`}</style>
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 16, fontWeight: 800, color: '#fff' }}>
          {isEscrow ? 'Blocage des fonds…' : 'Envoi en cours…'}
        </div>
        <div style={{ fontSize: 14, color: EYESPAY.textMuted, marginTop: 4 }}>
          {fmtBal(amount)} XOF → {recipient?.nom}
        </div>
      </div>
    </div>
  )
}

// ── Main composition ──────────────────────────────────────────
function SendV3Plus({ tweaks }) {
  const { accent = EYESPAY.greenBright, heroStyle = 'topo' } = tweaks

  const [step, setStep]           = React.useState(0)
  const [txType, setTxType]       = React.useState('proche')
  const [recipient, setRecipient] = React.useState(null)
  const [amount, setAmount]       = React.useState(0)
  const [note, setNote]           = React.useState('')
  const [txResult, setTxResult]   = React.useState(null)
  const [balance, setBalance]     = React.useState(null)
  const [balanceLoading, setBalanceLoading] = React.useState(true)
  const [sending, setSending]     = React.useState(false)
  const [sendError, setSendError] = React.useState('')

  React.useEffect(() => {
    const { userId } = getSession()
    if (!userId) { setBalanceLoading(false); return }
    api.getWallet(userId)
      .then(w => setBalance(Number(w.solde ?? 0)))
      .catch(() => {})
      .finally(() => setBalanceLoading(false))
  }, [])

  const title = step === 0 ? 'Envoyer'
    : step === 1 ? (txType === 'service' ? 'Marchand' : 'Destinataire')
    : step === 2 ? 'Montant'
    : 'Confirmation'

  const handleSend = async (amt, n) => {
    setAmount(amt)
    setNote(n || '')
    setSendError('')
    if (!recipient?.portefeuille?.id) { setSendError('Destinataire invalide'); return }
    setSending(true)
    try {
      const result = await api.sendMoney({
        recepteurId: recipient.portefeuille.id,
        montant: amt,
        type: txType === 'service' ? 'PAIEMENT' : 'ENVOI',
      })
      setTxResult(result)
      setBalance(b => b != null ? Math.max(0, b - amt) : b)
      setStep(3)
    } catch (e) {
      setSendError(e.message || "Erreur lors de l'envoi")
    } finally {
      setSending(false)
    }
  }

  return (
    <div style={{
      width: '100%', minHeight: '100%',
      background: EYESPAY.bgDeep, fontFamily: 'Inter, system-ui, sans-serif',
      color: EYESPAY.text, position: 'relative',
    }}>
      {sending && <SendingOverlay accent={accent} txType={txType} recipient={recipient} amount={amount} />}

      <SendHeader accent={accent} heroStyle={heroStyle} title={title} balance={balance} balanceLoading={balanceLoading} />
      <StepDots step={step} accent={accent} />

      {sendError && (
        <div style={{
          margin: '0 22px 12px',
          padding: '10px 14px', borderRadius: 12,
          background: 'rgba(251,113,133,0.10)', border: '1px solid rgba(251,113,133,0.25)',
          fontSize: 14, color: EYESPAY.rose, fontWeight: 600,
        }}>{sendError}</div>
      )}

      {step === 0 && (
        <StepType accent={accent} onPick={(t) => { setTxType(t); setStep(1) }} />
      )}
      {step === 1 && txType === 'proche' && (
        <StepRecipientProche accent={accent} onNext={(user) => { setRecipient(user); setStep(2) }} />
      )}
      {step === 1 && txType === 'service' && (
        <StepRecipientService accent={accent} onNext={(merchant) => { setRecipient(merchant); setStep(2) }} />
      )}
      {step === 2 && (
        <StepAmount accent={accent} txType={txType} recipient={recipient} balance={balance} onNext={handleSend} />
      )}
      {step === 3 && (
        <StepSuccess
          accent={accent} txType={txType} recipient={recipient}
          amount={amount} note={note} txResult={txResult}
          onReset={() => { setStep(0); setRecipient(null); setTxResult(null); setSendError('') }}
        />
      )}
    </div>
  )
}

export default function SendWrapper() {
  return <SendV3Plus tweaks={{}} />
}
