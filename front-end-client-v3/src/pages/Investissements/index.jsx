import React from 'react'
import { useNavigate } from 'react-router-dom'
import { EYESPAY, Icon, I, smoothPath } from '../../shared/index.jsx'
import { api, getSession } from '../../services/api.js'

// ── Sparkline helper ───────────────────────────────────────────
function InvestChart({ data, accent, width = 240, height = 60 }) {
  const pts = data.map((v, i) => [
    (i / (data.length - 1)) * width,
    height - (v / Math.max(...data)) * height * 0.85 - 4,
  ])
  const d = smoothPath ? smoothPath(pts) : pts.map((p, i) => (i === 0 ? `M ${p[0]} ${p[1]}` : `L ${p[0]} ${p[1]}`)).join(' ')
  return (
    <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id="invGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.35" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d} L ${width} ${height} L 0 ${height} Z`} fill="url(#invGrad)" />
      <path d={d} fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" />
      <circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="3.5" fill={accent} />
    </svg>
  )
}

// ══════════════════════════════════════════════════════════════
// ÉTAT VIDE — J0 : Choix du profil de risque
// ══════════════════════════════════════════════════════════════
function EmptyState({ accent }) {
  const [selectedProfile, setSelectedProfile] = React.useState('balanced')

  const profiles = [
    {
      id: 'safe', label: 'Prudent', sub: 'Capital protégé · 3 à 4%',
      tint: EYESPAY.blue, risk: 1,
    },
    {
      id: 'balanced', label: 'Équilibré', sub: 'Mix sûr/dynamique · 5 à 7%',
      tint: accent, risk: 2, badge: 'Recommandé',
    },
    {
      id: 'dynamic', label: 'Dynamique', sub: 'Croissance long terme · 8 à 12%',
      tint: EYESPAY.yellow, risk: 3,
    },
  ]

  const steps = [
    { n: '1', l: 'Profil',  s: 'Ton appétit risque' },
    { n: '2', l: 'Produit', s: 'Choisis & alloue' },
    { n: '3', l: 'Suivi',   s: 'Performance live' },
  ]

  return (
    <>
      <div style={{
        padding: '32px 22px 16px',
        display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
      }}>
        <div style={{
          width: 140, height: 140, borderRadius: 32, marginBottom: 18,
          background: `radial-gradient(circle at 50% 40%, ${accent}22 0%, rgba(255,255,255,0.03) 70%)`,
          border: `1px solid ${accent}22`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="100" height="84" viewBox="0 0 100 84" fill="none">
            <rect x="8" y="14" width="84" height="58" rx="8" fill={`${accent}14`} stroke={accent} strokeWidth="1.5" strokeDasharray="3 4" />
            <path d="M14 60 L 30 48 L 44 54 L 60 32 L 76 38 L 86 22"
              stroke={accent} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="86" cy="22" r="4" fill={accent} />
          </svg>
        </div>
        <div style={{ fontSize: 10, fontWeight: 800, color: accent, textTransform: 'uppercase', letterSpacing: 0.8 }}>
          Faire fructifier
        </div>
        <div style={{ marginTop: 6, fontSize: 20, fontWeight: 800, color: '#fff', letterSpacing: -0.4, maxWidth: 260, lineHeight: 1.2 }}>
          Mets ton argent à travailler
        </div>
        <div style={{ marginTop: 8, fontSize: 12, color: EYESPAY.textSoft, maxWidth: 280, lineHeight: 1.5 }}>
          Place tes XOF dans des produits financiers locaux, dès 1 000 XOF. Sans frais d'entrée.
        </div>
      </div>

      <div style={{ padding: '0 16px' }}>
        <div style={{
          fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800,
          textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8,
        }}>Choisis ton profil</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {profiles.map((p) => (
            <div key={p.id} onClick={() => setSelectedProfile(p.id)} style={{
              padding: '12px 14px', borderRadius: 16,
              background: selectedProfile === p.id
                ? `linear-gradient(135deg, ${p.tint}22 0%, rgba(255,255,255,0.04) 100%)`
                : 'rgba(255,255,255,0.04)',
              border: selectedProfile === p.id
                ? `1.5px solid ${p.tint}55` : '1px solid rgba(255,255,255,0.06)',
              display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
              transition: 'all 0.15s',
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12,
                background: `${p.tint}1f`, color: p.tint,
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <Icon d="M3 21h18M5 17V9M10 17V5M15 17v-7M20 17v-4" size={16} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>{p.label}</span>
                  {p.badge && (
                    <span style={{
                      fontSize: 9, fontWeight: 800, padding: '2px 6px', borderRadius: 999,
                      background: p.tint, color: '#06231a',
                    }}>{p.badge}</span>
                  )}
                </div>
                <div style={{ fontSize: 11, color: EYESPAY.textSoft, marginTop: 2 }}>{p.sub}</div>
                <div style={{ marginTop: 6, display: 'flex', gap: 3 }}>
                  {[1, 2, 3].map(r => (
                    <div key={r} style={{
                      width: 18, height: 4, borderRadius: 999,
                      background: r <= p.risk ? p.tint : 'rgba(255,255,255,0.10)',
                      transition: 'background 0.2s',
                    }} />
                  ))}
                </div>
              </div>
              <span style={{ color: EYESPAY.textDim }}>{I.chev}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '24px 16px 0' }}>
        <div style={{
          fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800,
          textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8,
        }}>3 étapes — Comment investir</div>
        <div style={{ display: 'flex', gap: 6 }}>
          {steps.map((s, i) => (
            <div key={i} style={{
              flex: 1, padding: '10px 8px', borderRadius: 14, textAlign: 'center',
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
            }}>
              <div style={{
                margin: '0 auto', width: 22, height: 22, borderRadius: '50%',
                background: `${accent}26`, color: accent,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 800,
              }}>{s.n}</div>
              <div style={{ marginTop: 6, fontSize: 11, fontWeight: 800, color: '#fff' }}>{s.l}</div>
              <div style={{ fontSize: 9, color: EYESPAY.textMuted, marginTop: 1 }}>{s.s}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '16px 16px 0' }}>
        <div style={{
          padding: '12px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <Icon d="M12 22c5.5 0 10-4.5 10-10S17.5 2 12 2 2 6.5 2 12s4.5 10 10 10zM12 8v4l3 3" size={16} style={{ color: accent }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: '#fff', fontWeight: 700 }}>Capital garanti sur Prudent</div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>Dépôt assuré BCEAO jusqu'à 10 000 000 XOF</div>
          </div>
        </div>
      </div>

      <div style={{ padding: '16px 16px' }}>
        <button style={{
          width: '100%', padding: '15px', borderRadius: 16,
          background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
          color: '#06231a', fontWeight: 800, fontSize: 15, border: 'none',
          cursor: 'pointer', boxShadow: `0 12px 28px ${accent}44`,
        }}>
          Commencer avec le profil {profiles.find(p => p.id === selectedProfile)?.label}
        </button>
      </div>
    </>
  )
}

// ══════════════════════════════════════════════════════════════
// PREMIÈRE POSITION — J3
// ══════════════════════════════════════════════════════════════
function FirstState({ accent }) {
  const data = [3, 4, 3.5, 5, 5.8, 6.2, 6.5, 7.0, 7.3, 7.8, 8.4, 9.2]

  const products = [
    { name: 'Fonds Marché Local', rate: '+8,4%', risk: 'Modéré', tint: accent },
    { name: 'Or Allocation',      rate: '+6,1%', risk: 'Faible',  tint: EYESPAY.yellow },
    { name: 'Actions UEMOA',      rate: '+11,2%', risk: 'Élevé', tint: EYESPAY.rose },
  ]

  return (
    <>
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
          Mon portefeuille
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 4 }}>
          <span style={{ fontSize: 32, fontWeight: 800, color: '#fff', letterSpacing: -1, whiteSpace: 'nowrap' }}>
            52&nbsp;100
          </span>
          <span style={{ fontSize: 14, color: EYESPAY.textSoft, fontWeight: 700 }}>XOF</span>
          <div style={{
            marginLeft: 'auto', padding: '3px 9px', borderRadius: 999,
            background: `${accent}22`, color: accent, fontSize: 10, fontWeight: 800,
          }}>↗ +2 100 (4,2%)</div>
        </div>
      </div>

      <div style={{ padding: '16px 16px 0' }}>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
          Ta 1re position
        </div>
        <div style={{
          padding: 14, borderRadius: 20,
          background: `linear-gradient(155deg, ${accent}1f 0%, rgba(255,255,255,0.03) 100%)`,
          border: `1px solid ${accent}33`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 11,
              background: '#fff', color: '#06231a',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 800, fontSize: 11,
            }}>BCEAO</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Obligations BCEAO</div>
              <div style={{ fontSize: 11, color: EYESPAY.textSoft, marginTop: 1 }}>Rendement 5,2% · 24 mois</div>
            </div>
            <span style={{
              fontSize: 10, fontWeight: 800, padding: '3px 9px', borderRadius: 999,
              background: `${accent}26`, color: accent,
            }}>↗ +4,2%</span>
          </div>
          <InvestChart data={data} accent={accent} />
          <div style={{
            marginTop: 8, display: 'flex', justifyContent: 'space-between',
            fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700,
          }}>
            <span>50 000 investis</span>
            <span style={{ color: '#fff' }}>52 100 XOF</span>
            <span>Maturité oct. 2027</span>
          </div>
        </div>
      </div>

      <div style={{ padding: '16px 16px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            Produits suggérés
          </div>
          <span style={{ fontSize: 11, color: accent, fontWeight: 700 }}>Tout →</span>
        </div>
        <div style={{ display: 'flex', gap: 10, overflowX: 'auto', margin: '0 -16px', padding: '0 16px 4px', scrollbarWidth: 'none' }}>
          {products.map((p, i) => (
            <div key={i} style={{
              flexShrink: 0, width: 180, padding: 12, borderRadius: 16,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
            }}>
              <div style={{ fontSize: 9, color: p.tint, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.6 }}>{p.risk}</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#fff', marginTop: 2 }}>{p.name}</div>
              <div style={{ marginTop: 8, fontSize: 18, fontWeight: 800, color: p.tint, letterSpacing: -0.4 }}>{p.rate}</div>
              <div style={{ marginTop: 8, padding: '7px 10px', borderRadius: 10, background: p.tint, color: '#06231a', fontSize: 10, fontWeight: 800, textAlign: 'center' }}>
                Investir
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '16px 16px' }}>
        <div style={{
          padding: '12px 14px', borderRadius: 14,
          background: `${accent}14`, border: `1px solid ${accent}33`,
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <Icon d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" size={16} style={{ color: accent }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: '#fff', fontWeight: 700 }}>Objectif 100 000 XOF à 82%</div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>Continue ton effort mensuel !</div>
          </div>
        </div>
      </div>
    </>
  )
}

// ══════════════════════════════════════════════════════════════
// PORTEFEUILLE DIVERSIFIÉ — J30+
// ══════════════════════════════════════════════════════════════
function ActiveState({ accent }) {
  const allocations = [
    { label: 'Obligations BCEAO', pct: 40, val: '120 000', tint: accent },
    { label: 'Fonds Marché Local', pct: 30, val: '90 000',  tint: EYESPAY.blue },
    { label: 'Or Allocation',      pct: 20, val: '60 000',  tint: EYESPAY.yellow },
    { label: 'Actions UEMOA',      pct: 10, val: '30 000',  tint: EYESPAY.rose },
  ]

  const data = [5, 5.4, 5.8, 6.5, 7.1, 7.8, 8.2, 9.0, 9.6, 10.2, 10.8, 11.5]

  const kpis = [
    { l: 'Valeur totale', v: '300 000', unit: 'XOF', tint: accent },
    { l: 'Performance',   v: '+7,2%',   unit: 'moy.', tint: EYESPAY.greenLime },
    { l: 'Plus-value',    v: '+21 600', unit: 'XOF',  tint: EYESPAY.blue },
  ]

  return (
    <>
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
          Portefeuille diversifié
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 4 }}>
          <span style={{ fontSize: 32, fontWeight: 800, color: '#fff', letterSpacing: -1 }}>300 000</span>
          <span style={{ fontSize: 14, color: EYESPAY.textSoft, fontWeight: 700 }}>XOF</span>
          <div style={{
            marginLeft: 'auto', padding: '3px 9px', borderRadius: 999,
            background: `${accent}22`, color: accent, fontSize: 10, fontWeight: 800,
          }}>↗ +7,2% (moy.)</div>
        </div>
      </div>

      <div style={{ padding: '16px 16px 0' }}>
        <InvestChart data={data} accent={accent} />
      </div>

      <div style={{ padding: '14px 16px 0', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {kpis.map((k, i) => (
          <div key={i} style={{
            padding: 10, borderRadius: 12,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.4 }}>{k.l}</div>
            <div style={{ fontSize: 14, fontWeight: 800, color: k.tint, marginTop: 3, whiteSpace: 'nowrap' }}>{k.v}</div>
            <div style={{ fontSize: 9, color: EYESPAY.textDim, marginTop: 1 }}>{k.unit}</div>
          </div>
        ))}
      </div>

      <div style={{ padding: '16px 16px 0' }}>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
          Répartition
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {allocations.map((a, i) => (
            <div key={i} style={{
              padding: '10px 12px', borderRadius: 14,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{a.label}</span>
                <span style={{ fontSize: 12, fontWeight: 800, color: a.tint }}>{a.pct}%</span>
              </div>
              <div style={{ height: 4, borderRadius: 999, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                <div style={{
                  width: `${a.pct}%`, height: '100%', borderRadius: 999,
                  background: `linear-gradient(90deg, ${a.tint}, ${a.tint}aa)`,
                  boxShadow: `0 0 8px ${a.tint}66`,
                }} />
              </div>
              <div style={{ marginTop: 4, fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600 }}>{a.val} XOF</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: '16px 16px' }}>
        <div style={{
          padding: '12px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <Icon d="M13 2 4 14h7l-1 8 9-12h-7z" size={16} style={{ color: EYESPAY.yellow }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: '#fff', fontWeight: 700 }}>Rééquilibrage conseillé</div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>Actions UEMOA sous-pondérées ce trimestre</div>
          </div>
          <span style={{ fontSize: 11, color: accent, fontWeight: 800 }}>Voir</span>
        </div>
      </div>
    </>
  )
}

// ══════════════════════════════════════════════════════════════
// PAGE PRINCIPALE
// ══════════════════════════════════════════════════════════════
export default function Investissements() {
  const navigate = useNavigate()
  const accent = EYESPAY.greenBright
  const [investState, setInvestState] = React.useState('empty')
  const [loading, setLoading] = React.useState(true)

  React.useEffect(() => {
    const { walletId } = getSession()
    if (!walletId) { setLoading(false); return }
    api.getWalletHistory(walletId)
      .then(data => {
        const list = Array.isArray(data) ? data : (data?.data ?? [])
        if (list.length >= 10) setInvestState('active')
        else if (list.length >= 3) setInvestState('first')
        else setInvestState('empty')
      })
      .catch(() => setInvestState('empty'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div style={{
      minHeight: '100%', background: EYESPAY.bgDeep,
      color: EYESPAY.text, fontFamily: 'Inter, system-ui, sans-serif',
    }}>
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
            <div style={{ fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: -0.3 }}>
              Investir
            </div>
          </div>
          <button style={{
            width: 40, height: 40, borderRadius: '50%',
            background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', cursor: 'pointer',
          }}>{I.more}</button>
        </div>
      </div>

      <div style={{ paddingBottom: 'calc(100px + env(safe-area-inset-bottom, 0px))' }}>
        {loading ? (
          <div style={{ padding: '40px 16px', textAlign: 'center', color: EYESPAY.textMuted, fontSize: 14 }}>
            Chargement…
          </div>
        ) : (
          <>
            {investState === 'empty'  && <EmptyState accent={accent} />}
            {investState === 'first'  && <FirstState accent={accent} />}
            {investState === 'active' && <ActiveState accent={accent} />}
          </>
        )}
      </div>
    </div>
  )
}
