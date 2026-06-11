import React from 'react'
import { useNavigate } from 'react-router-dom'
import { EYESPAY, Icon, I, Avatar, fmt, smoothPath, Sparkline, HeroTopo } from '../../shared/index.jsx'
import { api, getSession } from '../../services/api.js'

// ── Helpers ───────────────────────────────────────────────────
function formatTxDate(isoString) {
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

// ── Account switcher ─────────────────────────────────────────
function AccountSwitcher({ accent, accounts, activeIdx, onChange }) {
  return (
    <div style={{
      marginTop: -28, padding: '0 16px', position: 'relative', zIndex: 4,
    }}>
      <div style={{
        display: 'flex', gap: 4, padding: 4, borderRadius: 18,
        background: 'rgba(10, 26, 19, 0.78)',
        backdropFilter: 'blur(24px) saturate(160%)',
        border: '1px solid rgba(255,255,255,0.10)',
        boxShadow: '0 18px 40px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.08)',
      }}>
        {accounts.map((a, i) => {
          const active = i === activeIdx
          return (
            <div key={a.label}
              onClick={() => onChange(i)}
              className="clickable-action"
              style={{
                flex: 1, padding: '8px 4px', borderRadius: 14,
                background: active ? '#fff' : 'transparent',
                color: active ? '#06231a' : 'rgba(255,255,255,0.65)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
                boxShadow: active ? `0 6px 14px ${accent}40` : 'none',
                transition: 'background 0.2s',
              }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ fontSize: 14 }}>{a.emoji}</span>
                <span style={{ fontSize: 10, fontWeight: 800, whiteSpace: 'nowrap' }}>{a.label}</span>
              </div>
              <span style={{ fontSize: 14, fontWeight: 800, letterSpacing: -0.2, whiteSpace: 'nowrap', opacity: active ? 1 : 0.75 }}>
                {a.short}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ── Account KPIs ─────────────────────────────────────────────
function AccountKpis({ accent, account, isLoading }) {
  if (isLoading) {
    return (
      <div style={{ padding: '14px 16px 0', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        {[1, 2, 3].map((i) => (
          <div key={i} className="shimmer-bg" style={{
            height: 52, borderRadius: 12,
          }} />
        ))}
      </div>
    )
  }

  if (account.kind === 'wallet') {
    return (
      <div style={{ padding: '14px 16px 0', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        {[
          { l: 'Reçu', v: '+128 500', c: accent },
          { l: 'Envoyé', v: '- 86 200', c: EYESPAY.textSoft },
          { l: 'Frais', v: '1 850', c: EYESPAY.textSoft },
        ].map((k, i) => (
          <div key={i} style={{
            padding: 10, borderRadius: 12,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>{k.l}</div>
            <div style={{ fontSize: 14, fontWeight: 800, color: k.c, marginTop: 2, whiteSpace: 'nowrap' }}>
              {k.v}
            </div>
          </div>
        ))}
      </div>
    )
  }
  if (account.kind === 'savings') {
    return (
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{
          padding: '12px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: `1px solid ${accent}33`,
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
              Objectif Iko · 290 000
            </div>
            <div style={{ fontSize: 14, color: accent, fontWeight: 800 }}>62%</div>
          </div>
          <div style={{ height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
            <div style={{
              width: '62%', height: '100%',
              background: `linear-gradient(90deg, ${accent}, ${EYESPAY.greenLime})`,
              boxShadow: `0 0 8px ${accent}66`,
            }} />
          </div>
          <div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between', fontSize: 10, fontWeight: 700, color: EYESPAY.textSoft }}>
            <span>180 000 atteints</span>
            <span>+ 5 000 / sem.</span>
            <span>Août 2026</span>
          </div>
        </div>
      </div>
    )
  }
  return (
    <div style={{ padding: '14px 16px 0' }}>
      <div style={{
        padding: '12px 14px', borderRadius: 14,
        background: 'rgba(255,255,255,0.04)', border: `1px solid ${accent}33`,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <div style={{
          width: 36, height: 36, borderRadius: 11,
          background: `${accent}1f`, color: accent,
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>{I.users}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>
            Famille · cycle 4/8
          </div>
          <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', marginTop: 1 }}>
            Prochain versement dans 4 jours
          </div>
        </div>
        <span onClick={() => navigate('/send')} className="clickable-action" style={{
          padding: '4px 10px', borderRadius: 999,
          background: accent, color: '#06231a',
          fontSize: 10, fontWeight: 800, whiteSpace: 'nowrap',
        }}>Payer 25k</span>
      </div>
    </div>
  )
}

// ── Quick actions ─────────────────────────────────────────────
function QuickActions({ accent }) {
  const navigate = useNavigate()
  const [pressed, setPressed] = React.useState(null)

  const acts = [
    { l: 'Envoyer',   ic: I.send,    c: accent,          to: '/send' },
    { l: 'Recevoir',  ic: I.arrowDL, c: EYESPAY.yellow,  to: '/receive' },
    { l: 'Payer',     ic: I.qr,      c: EYESPAY.blue,    to: '/qr' },
    { l: 'Recharger', ic: I.plus,    c: EYESPAY.rose,    to: '/recharge' },
    { l: 'Investir',  ic: I.chart,   c: '#a78bfa',       to: '/investissements' },
  ]

  return (
    <div style={{
      marginTop: 24, padding: '0 16px',
      display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 8,
    }}>
      {acts.map((a, i) => (
        <div
          key={i}
          onClick={() => a.to && navigate(a.to)}
          onMouseDown={() => setPressed(i)}
          onMouseUp={() => setPressed(null)}
          onMouseLeave={() => setPressed(null)}
          onTouchStart={() => setPressed(i)}
          onTouchEnd={() => setPressed(null)}
          className="clickable-action"
          style={{
            padding: '12px 4px 10px', borderRadius: 18,
            background: 'rgba(255,255,255,0.045)', border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
            transform: pressed === i ? 'scale(0.93)' : 'scale(1)',
            opacity: pressed === i ? 0.75 : 1,
            transition: 'transform 0.12s, opacity 0.12s',
            WebkitTapHighlightColor: 'transparent',
          }}
        >
          <div style={{
            width: 34, height: 34, borderRadius: 11,
            background: `${a.c}1f`, color: a.c,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: `0 0 14px ${a.c}33`,
          }}>{a.ic}</div>
          <span style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.82)' }}>{a.l}</span>
        </div>
      ))}
    </div>
  )
}

// ── Insights bento ────────────────────────────────────────────
function InsightsBento({ accent }) {
  const W = 132, H = 56
  const cur = [22, 35, 28, 48, 40, 60, 52].map((v, i) => [i / 6 * W, H - v / 60 * H * 0.85 - 4])
  const prev = [30, 25, 32, 30, 38, 35, 42].map((v, i) => [i / 6 * W, H - v / 60 * H * 0.85 - 4])
  return (
    <div style={{
      marginTop: 24, padding: '0 16px',
      display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 10
    }}>
      <div style={{
        padding: 14, borderRadius: 20,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)'
      }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8
        }}>
          <div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Cette semaine</div>
            <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: -0.6, marginTop: 2 }}>+ 84 200</div>
          </div>
          <div style={{ fontSize: 10, color: accent, fontWeight: 700, background: `${accent}1a`, padding: '3px 7px', borderRadius: 999 }}>
            ↗ 18%
          </div>
        </div>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <path d={smoothPath(prev)} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.4" strokeDasharray="3 3" />
          <path d={smoothPath(cur)} fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: EYESPAY.textDim, marginTop: 4, fontWeight: 600 }}>
          <span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span><span>D</span>
        </div>
      </div>
      <div style={{
        padding: 14, borderRadius: 20,
        background: 'linear-gradient(160deg, rgba(250,204,21,0.16), rgba(250,204,21,0.04))',
        border: '1px solid rgba(250,204,21,0.25)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div style={{ fontSize: 10, color: EYESPAY.yellowSoft, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, alignSelf: 'flex-start' }}>Objectif</div>
        <svg width="78" height="78" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(250,204,21,0.18)" strokeWidth="6" />
          <circle cx="40" cy="40" r="32" fill="none" stroke={EYESPAY.yellow} strokeWidth="6"
          strokeDasharray={`${2 * Math.PI * 32 * 0.62} ${2 * Math.PI * 32}`}
          strokeLinecap="round" transform="rotate(-90 40 40)" />
          <text x="40" y="46" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">62%</text>
        </svg>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>180k / 290k</div>
      </div>
    </div>)
}

// ── Tontines section ──────────────────────────────────────────
function TontinesSection({ accent }) {
  const navigate = useNavigate()
  return (
    <div style={{ marginTop: 24, padding: '0 16px' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10
      }}>
        <div>
          <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Tontines</div>
          <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>3 actives</div>
        </div>
        <span onClick={() => navigate('/tontine')} className="clickable-action" style={{ fontSize: 14, color: accent, fontWeight: 600 }}>Gérer →</span>
      </div>
      <div className="clickable-action" style={{
        padding: 16, borderRadius: 22,
        background: 'linear-gradient(110deg, #1a2e22 0%, #0a1a13 100%)',
        border: `1px solid ${accent}30`,
        display: 'flex', alignItems: 'center', gap: 14,
        position: 'relative', overflow: 'hidden'
      }}>
        <div style={{
          position: 'absolute', top: -30, right: -30, width: 110, height: 110,
          borderRadius: '50%', background: `radial-gradient(circle, ${accent}55 0%, transparent 70%)`
        }} />
        <svg width="64" height="64" viewBox="0 0 64 64" style={{ position: 'relative', flexShrink: 0 }}>
          <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="5" />
          <circle cx="32" cy="32" r="26" fill="none" stroke={accent} strokeWidth="5"
          strokeDasharray={`${2 * Math.PI * 26 * 0.62} ${2 * Math.PI * 26}`}
          strokeDashoffset={2 * Math.PI * 26 * 0.25} strokeLinecap="round"
          transform="rotate(-90 32 32)" />
          <text x="32" y="36" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">4/8</text>
        </svg>
        <div style={{ flex: 1, position: 'relative' }}>
          <div style={{ fontSize: 14, color: EYESPAY.textMuted, marginBottom: 2 }}>Tontine "Famille"</div>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Prochain versement</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ display: 'flex' }}>
              {['Adjoua', 'Moussa', 'Awa'].map((n, i) =>
              <div key={i} style={{ marginLeft: i ? -6 : 0 }}>
                  <Avatar name={n} size={18} ring="#0a1a13" />
                </div>
              )}
            </div>
            <span style={{ fontSize: 14, color: accent, fontWeight: 600 }}>+5 · 25 000 XOF · 4j</span>
          </div>
        </div>
        <div onClick={() => navigate('/tontine')} className="clickable-action" style={{
          width: 34, height: 34, borderRadius: '50%',
          background: accent, color: '#06231a',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative'
        }}>{I.arrowUR}</div>
      </div>

      <div style={{ marginTop: 8, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {[
          { name: 'Bureau',   count: '6 personnes',  amt: '50k', prog: 0.4 },
          { name: 'Quartier', count: '12 personnes', amt: '10k', prog: 0.75 },
        ].map((t, i) => (
          <div key={i} className="clickable-action" style={{
            padding: 12, borderRadius: 16,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 11,
              background: `${accent}1a`, color: accent,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{I.users}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{t.name}</div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted }}>{t.count} · {t.amt}</div>
              <div style={{ marginTop: 5, height: 3, borderRadius: 999, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                <div style={{ width: `${t.prog * 100}%`, height: '100%', background: accent }} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>)
}

// ── Boutiques proches ─────────────────────────────────────────
function BoutiquesSection({ accent }) {
  const navigate = useNavigate()
  const shops = [
    { name: 'Marché Akwaba', cat: 'Alimentation', km: '0.4 km', off: '-10%', hue: 145 },
    { name: 'Coumba Café',   cat: 'Restauration', km: '0.8 km', off: 'Cashback', hue: 30 },
    { name: 'Pharmacie Plus', cat: 'Santé',        km: '1.2 km', off: null, hue: 200 },
  ]
  return (
    <div style={{ marginTop: 24 }}>
      <div style={{
        padding: '0 16px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10,
      }}>
        <div>
          <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Près de toi</div>
          <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>Boutiques partenaires</div>
        </div>
        <span onClick={() => navigate('/wallet')} className="clickable-action" style={{ fontSize: 14, color: accent, fontWeight: 600 }}>Carte →</span>
      </div>
      <div style={{
        display: 'flex', gap: 10, overflowX: 'auto', padding: '0 16px 4px',
        scrollSnapType: 'x mandatory',
        scrollbarWidth: 'none',
      }}>
        {shops.map((s, i) => (
          <div key={i} className="clickable-action" style={{
            flexShrink: 0, width: 180, borderRadius: 18, overflow: 'hidden',
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
            scrollSnapAlign: 'start',
          }}>
            <div style={{
              height: 90, position: 'relative',
              background: `linear-gradient(135deg, oklch(0.65 0.18 ${s.hue}), oklch(0.35 0.20 ${s.hue + 40}))`,
              display: 'flex', alignItems: 'flex-end', padding: 8,
            }}>
              <div style={{
                position: 'absolute', inset: 0,
                background: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.05) 0 4px, transparent 4px 16px)',
              }} />
              {s.off && (
                <span style={{
                  padding: '3px 8px', borderRadius: 999,
                  background: accent, color: '#06231a',
                  fontSize: 10, fontWeight: 800, position: 'relative',
                }}>{s.off}</span>
              )}
            </div>
            <div style={{ padding: '10px 12px' }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{s.name}</div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 2 }}>{s.cat}</div>
              <div style={{ marginTop: 6, fontSize: 10, color: accent, fontWeight: 700 }}>● {s.km}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Activité amis ─────────────────────────────────────────────
function SocialSection({ accent }) {
  const navigate = useNavigate()
  return (
    <div style={{ marginTop: 24, padding: '0 16px' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10,
      }}>
        <div>
          <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Activité</div>
          <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>Tes amis</div>
        </div>
        <span onClick={() => navigate('/messages')} className="clickable-action" style={{ fontSize: 14, color: accent, fontWeight: 600 }}>Fil →</span>
      </div>
      <div style={{
        padding: 14, borderRadius: 18,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Avatar name="Adjoua K" size={36} ring={EYESPAY.bgDeep} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14 }}>
              <strong>Adjoua</strong>
              <span style={{ color: EYESPAY.textMuted }}> a envoyé </span>
              <strong>5 000</strong>
              <span style={{ color: EYESPAY.textMuted }}> à </span>
              <strong>Moussa</strong>
            </div>
            <div style={{ fontSize: 10, color: EYESPAY.textDim, marginTop: 2 }}>il y a 12 min · Anniversaire 🎉</div>
          </div>
          <div style={{
            padding: '4px 10px', borderRadius: 999,
            background: 'rgba(255,255,255,0.06)',
            fontSize: 14, fontWeight: 700,
          }}>♥ 3</div>
        </div>
      </div>
    </div>
  )
}

// ── Transactions ──────────────────────────────────────────────
// Dates relatives à maintenant pour que "Auj." et "Hier" soient toujours vrais
function buildTxDate(offsetHours) {
  const d = new Date()
  d.setHours(d.getHours() - offsetHours)
  return d.toISOString()
}

const MOCK_TRANSACTIONS = [
  { who: 'Kouamé Adjoua',  tag: 'Reçu',       iso: buildTxDate(1),  amt: 15000,  pos: true,  ic: I.arrowDL },
  { who: 'Boutique Akwaba', tag: 'Paiement',   iso: buildTxDate(15), amt: 7500,   pos: false, ic: I.shop },
  { who: 'Tontine Famille', tag: 'Versement',  iso: buildTxDate(24), amt: 25000,  pos: false, ic: I.users },
]

function EmptyTransactions() {
  return (
    <div style={{ textAlign: 'center', padding: '32px 20px', color: EYESPAY.textMuted }}>
      <div style={{ fontSize: 32, marginBottom: 8 }}>💸</div>
      <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>Aucune transaction</div>
      <div style={{ fontSize: 14, marginTop: 4 }}>Tes mouvements apparaîtront ici</div>
    </div>
  )
}

function TransactionsList({ accent, transactions }) {
  const navigate = useNavigate()

  return (
    <div style={{ marginTop: 24, padding: '0 16px 100px' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10,
      }}>
        <div>
          <div style={{ fontSize: 14, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Historique</div>
          <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>Transactions récentes</div>
        </div>
        <span
          onClick={() => navigate('/wallet')}
          className="clickable-action"
          style={{ fontSize: 14, color: accent, fontWeight: 600 }}
        >Voir tout →</span>
      </div>
      {transactions.length === 0 ? (
        <EmptyTransactions />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {transactions.slice(0, 6).map((t, i) => (
            <div key={i} onClick={() => t.id && navigate(`/transaction/${t.id}`)} className="clickable-action" style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px', borderRadius: 16,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
              cursor: t.id ? 'pointer' : 'default',
            }}>
              <div style={{
                width: 38, height: 38, borderRadius: 12,
                background: t.pos ? `${accent}26` : 'rgba(255,255,255,0.07)',
                color: t.pos ? accent : 'rgba(255,255,255,0.85)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{t.ic}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{t.who}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>
                  {t.tag} · {formatTxDate(t.iso)}
                </div>
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, color: t.pos ? accent : '#fff' }}>
                {t.pos ? '+' : '-'}{fmt(t.amt)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Illustrations (design du parcours d'intégration) ─────────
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

// ════════════════════════════════════════════════════════════════
// HERO COMPLET NOUVEL UTILISATEUR (remplace entièrement le Hero actif)
// ════════════════════════════════════════════════════════════════
function HeroNewUser({ accent, navigate }) {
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
      {/* Fond dégradé vert */}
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
            : <Avatar name={fullName} size={26} ring="transparent" />
          }
          <span style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>{firstName}</span>
          <span style={{ color: 'rgba(255,255,255,0.6)' }}>{I.chevD}</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
          }}>{I.search}</div>
          <div onClick={() => navigate('/notifications')} style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', color: '#fff',
            cursor: 'pointer',
          }}>
            {I.bell}
            <span style={{
              position: 'absolute', top: 8, right: 9, width: 6, height: 6, borderRadius: '50%',
              background: EYESPAY.yellow, boxShadow: '0 0 6px rgba(250,204,21,0.8)',
            }} />
          </div>
        </div>
      </div>

      {/* Greeting */}
      <div style={{ position: 'relative', padding: '26px 22px 0', color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '4px 10px', borderRadius: 999,
            background: 'rgba(0,0,0,0.32)', border: '1px solid rgba(255,255,255,0.15)',
            fontSize: 10, fontWeight: 800, letterSpacing: 0.6, textTransform: 'uppercase', color: '#fff',
          }}>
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
        <div style={{
          padding: 18, borderRadius: 24,
          background: 'linear-gradient(155deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 100%)',
          border: '1px solid rgba(255,255,255,0.14)',
          backdropFilter: 'blur(20px) saturate(140%)',
          boxShadow: '0 24px 50px rgba(0,0,0,0.40), inset 0 1px 0 rgba(255,255,255,0.18)',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ position: 'absolute', top: -40, right: -40, width: 180, height: 180, borderRadius: '50%', background: `radial-gradient(circle, ${accent}55 0%, transparent 70%)`, filter: 'blur(8px)', pointerEvents: 'none' }} />
          {/* Ligne haute : brand + badge */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 26, height: 26, borderRadius: 8, background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{I.sparkle}</div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#fff', letterSpacing: -0.2 }}>Mon portefeuille</div>
                <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.55)', fontWeight: 600, marginTop: 1 }}>EYP · •••• 0058</div>
              </div>
            </div>
            <div style={{ padding: '4px 9px', borderRadius: 999, background: 'rgba(250,204,21,0.16)', border: '1px solid rgba(250,204,21,0.35)', fontSize: 9, fontWeight: 800, color: EYESPAY.yellowSoft, letterSpacing: 0.4, textTransform: 'uppercase' }}>
              À activer
            </div>
          </div>
          {/* Solde */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>Solde</span>
            <span style={{ fontSize: 16, fontWeight: 800, color: 'rgba(255,255,255,0.55)', letterSpacing: -0.3 }}>0 XOF</span>
          </div>
          {/* Carte bonus */}
          <div onClick={() => navigate('/recharge')} style={{
            position: 'relative', marginTop: 12, padding: '14px 14px', borderRadius: 16,
            background: `linear-gradient(135deg, ${accent}1f 0%, ${accent}05 100%)`,
            border: `1px solid ${accent}55`,
            display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer',
            WebkitTapHighlightColor: 'transparent',
          }}>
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

// ── Wallet bonus card (ancien — supprimé de la composition) ───
function NewUserWalletCard({ accent }) {
  return (
    <div style={{ position: 'relative', padding: '18px 16px 0' }}>
      <div style={{
        padding: 18, borderRadius: 24,
        background: 'linear-gradient(155deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.04) 100%)',
        border: '1px solid rgba(255,255,255,0.14)',
        backdropFilter: 'blur(20px) saturate(140%)',
        boxShadow: '0 24px 50px rgba(0,0,0,0.40), inset 0 1px 0 rgba(255,255,255,0.18)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -40, right: -40, width: 180, height: 180, borderRadius: '50%', background: `radial-gradient(circle, ${accent}55 0%, transparent 70%)`, filter: 'blur(8px)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 26, height: 26, borderRadius: 8, background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{I.sparkle}</div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 800, color: '#fff', letterSpacing: -0.2 }}>Mon portefeuille</div>
              <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.55)', fontWeight: 600, marginTop: 1 }}>Solde · 0 XOF</div>
            </div>
          </div>
          <div style={{ padding: '4px 9px', borderRadius: 999, background: 'rgba(250,204,21,0.16)', border: '1px solid rgba(250,204,21,0.35)', fontSize: 9, fontWeight: 800, color: EYESPAY.yellowSoft, letterSpacing: 0.4, textTransform: 'uppercase' }}>
            À activer
          </div>
        </div>
        <div style={{ position: 'relative', marginTop: 12, padding: '14px 14px', borderRadius: 16, background: `linear-gradient(135deg, ${accent}1f 0%, ${accent}05 100%)`, border: `1px solid ${accent}55`, display: 'flex', alignItems: 'center', gap: 12 }}>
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
        <div style={{ marginTop: 10, fontSize: 10, color: 'rgba(255,255,255,0.50)', display: 'flex', alignItems: 'center', gap: 6 }}>
          <Icon d="M12 8v4l3 2M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" size={11} />
          Crédité automatiquement à ton 1er dépôt de 2 000+ XOF
        </div>
      </div>
    </div>
  )
}

// ── Checklist d'activation (design officiel) ──────────────────
function OnboardChecklist({ accent }) {
  const navigate = useNavigate()
  const steps = [
    { done: true,  label: 'Compte créé',            sub: 'Bienvenue dans EyesPay',               ic: I.user,  to: null },
    { done: false, label: 'Vérifier mon identité',  sub: 'Photo + pièce d\'identité · 2 min',    ic: I.scan,  to: '/profile',  primary: true },
    { done: false, label: 'Activer mon portefeuille', sub: 'Effectuer mon 1er dépôt',            ic: I.plus,  to: '/recharge' },
    { done: false, label: 'Inviter 1 ami',           sub: '+ 1 000 XOF pour vous deux',         ic: I.users, to: null },
  ]
  const completed = steps.filter(s => s.done).length
  const pct = completed / steps.length

  return (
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
              <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>{completed}/{steps.length}</div>
              <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700 }}>étapes</div>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {steps.map((s, i) => (
            <div key={i} onClick={() => s.to && navigate(s.to)} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '11px 12px', borderRadius: 14,
              background: s.primary ? `linear-gradient(135deg, ${accent}1f, ${accent}08)` : 'rgba(255,255,255,0.03)',
              border: s.primary ? `1px solid ${accent}55` : '1px solid rgba(255,255,255,0.06)',
              cursor: s.to ? 'pointer' : 'default',
              WebkitTapHighlightColor: 'transparent',
            }}>
              <div style={{ width: 26, height: 26, borderRadius: '50%', background: s.done ? accent : 'rgba(255,255,255,0.05)', border: s.done ? 'none' : '1.5px dashed rgba(255,255,255,0.30)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#06231a', flexShrink: 0 }}>
                {s.done ? <Icon d="M5 12l4 4 10-10" size={14} stroke={3} /> : <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', fontWeight: 800 }}>{i + 1}</span>}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: s.done ? 'rgba(255,255,255,0.45)' : '#fff', textDecoration: s.done ? 'line-through' : 'none' }}>{s.label}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{s.sub}</div>
              </div>
              {!s.done && (
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: s.primary ? accent : 'rgba(255,255,255,0.08)', color: s.primary ? '#06231a' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: s.primary ? `0 6px 16px ${accent}55` : 'none' }}>
                  {I.chev}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Premiers pas CTAs ─────────────────────────────────────────
function FirstStepCTAs({ accent }) {
  const navigate = useNavigate()
  return (
    <div style={{ marginTop: 16, padding: '0 16px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
      <div onClick={() => navigate('/recharge')} className="clickable-action" style={{ padding: 14, borderRadius: 20, background: `linear-gradient(150deg, ${accent}, ${EYESPAY.greenMid})`, color: '#06231a', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 168, position: 'relative', overflow: 'hidden', boxShadow: `0 18px 40px ${accent}40, inset 0 1px 0 rgba(255,255,255,0.30)`, WebkitTapHighlightColor: 'transparent' }}>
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
  )
}

// ── Comment ça marche ─────────────────────────────────────────
function HowItWorks({ accent }) {
  const steps = [
    { n: '01', title: 'Recharge ton portefeuille', sub: 'Mobile money, carte ou agent partenaire — en moins d\'une minute.', ic: I.plus, tint: accent },
    { n: '02', title: 'Envoie & paie', sub: 'Aux proches, aux boutiques. Avec QR, NFC ou numéro EyesPay.', ic: I.send, tint: EYESPAY.blue },
    { n: '03', title: 'Épargne en tontine', sub: 'Rejoins ou crée un cercle. L\'argent t\'attend, pas l\'inverse.', ic: I.users, tint: EYESPAY.yellow },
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
function WhyEyespay({ accent }) {
  const navigate = useNavigate()
  return (
    <div style={{ marginTop: 20, padding: '0 16px 110px' }}>
      <div onClick={() => navigate('/recharge')} className="clickable-action" style={{ padding: 16, borderRadius: 20, background: 'linear-gradient(160deg, rgba(74,222,128,0.10), rgba(250,204,21,0.04))', border: `1px solid ${accent}26`, position: 'relative', overflow: 'hidden', WebkitTapHighlightColor: 'transparent' }}>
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

function BalanceSkeleton() {
  return (
    <div className="shimmer-bg" style={{
      width: 180,
      height: 56,
      borderRadius: 8,
    }} />
  )
}

// ── Hero block ────────────────────────────────────────────────
function Hero({ accent, heroStyle, account, isLoading, unreadCount, setUnreadCount }) {
  const navigate = useNavigate()
  const [hide, setHide] = React.useState(false)
  const [showMenu, setShowMenu] = React.useState(false)
  const storedUser = React.useMemo(() => {
    try { return JSON.parse(localStorage.getItem('eyespay_user') ?? '{}') } catch { return {} }
  }, [])
  const firstName = storedUser.firstName || 'Moi'
  const fullName  = storedUser.fullName || [storedUser.firstName, storedUser.lastName].filter(Boolean).join(' ') || 'Mon Compte'
  const picture   = storedUser.picture ?? null

  return (
    <div style={{ position: 'relative' }}>
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 360,
        background: heroStyle === 'minimal' ?
        '#0a1a13' :
        `linear-gradient(180deg, ${EYESPAY.greenMid} 0%, #0d4a2e 100%)`,
        overflow: 'hidden'
      }}>
        <HeroTopo accent={accent} style={heroStyle} />
        <svg width="100%" height="50" viewBox="0 0 390 50" preserveAspectRatio="none" style={{ position: 'absolute', bottom: -1, left: 0 }}>
          <path d="M0 50 Q 195 0 390 50 L 390 50 L 0 50 Z" fill={EYESPAY.bgDeep} />
        </svg>
      </div>

      <div style={{
        position: 'relative', display: 'flex', justifyContent: 'space-between',
        padding: 'calc(env(safe-area-inset-top,44px) + 14px) 16px 0'
      }}>
        <div style={{ position: 'relative' }}>
          <div
            onClick={() => setShowMenu(!showMenu)}
            className="clickable-action"
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '5px 12px 5px 5px', borderRadius: 999,
              background: 'rgba(0,0,0,0.32)', border: '1px solid rgba(255,255,255,0.15)'
            }}
          >
            {picture
              ? <img src={picture} alt={firstName} style={{ width: 26, height: 26, borderRadius: '50%', objectFit: 'cover' }} />
              : <Avatar name={fullName} size={26} ring="transparent" />
            }
            <span style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>{firstName}</span>
            <span style={{ color: 'rgba(255,255,255,0.6)', transform: showMenu ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>{I.chevD}</span>
          </div>
          {showMenu && (
            <div style={{
              position: 'absolute', top: '100%', left: 0, marginTop: 8, minWidth: 180,
              background: 'rgba(20, 35, 28, 0.95)', backdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.12)', borderRadius: 14,
              boxShadow: '0 12px 32px rgba(0,0,0,0.4)', zIndex: 1000
            }}>
              <button
                onClick={() => { navigate('/profile'); setShowMenu(false) }}
                style={{
                  width: '100%', padding: '12px 16px', border: 'none', background: 'transparent',
                  color: '#fff', fontSize: 14, fontWeight: 600, textAlign: 'left',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10,
                  borderRadius: '12px 12px 0 0'
                }}
                className="clickable-action"
              >
                {I.user} Mon profil
              </button>
              <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)' }} />
              <button
                onClick={() => { navigate('/profile'); setShowMenu(false) }}
                style={{
                  width: '100%', padding: '12px 16px', border: 'none', background: 'transparent',
                  color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: 600, textAlign: 'left',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10,
                  borderRadius: '0 0 12px 12px'
                }}
                className="clickable-action"
              >
                {I.filter} Paramètres
              </button>
            </div>
          )}
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div className="clickable-action" style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff'
          }}>{I.search}</div>
          <div
            onClick={() => { setUnreadCount(0); navigate('/notifications') }}
            className="clickable-action"
            style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', color: '#fff'
            }}>
            {I.bell}
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute', top: 8, right: 9, width: 6, height: 6, borderRadius: '50%',
                background: EYESPAY.yellow, boxShadow: '0 0 4px rgba(250,204,21,0.3)'
              }} />
            )}
          </div>
        </div>
      </div>

      <div style={{ position: 'relative', padding: '34px 16px 0', color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 14, opacity: 0.78, fontWeight: 500 }}>{account ? account.label : 'Solde total'}</span>
          <span style={{
            padding: '3px 9px', borderRadius: 999,
            background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.18)',
            fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.85)',
            whiteSpace: 'nowrap',
          }}>{account ? account.sub : 'XOF'}</span>
          <div
            onClick={() => setHide(h => !h)}
            className="clickable-action"
            style={{
              marginLeft: 'auto',
              width: 32, height: 32, borderRadius: '50%',
              background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff',
            }}
          >
            {hide
              ? <Icon d="M3 3l18 18M10.5 10.5a2 2 0 0 0 3 3M9.4 5.5a10 10 0 0 1 12.6 6.5 9.8 9.8 0 0 1-3 4.2M6.6 6.6A10 10 0 0 0 2 12s4 7 10 7a9.6 9.6 0 0 0 4-1" size={16} stroke={1.6} />
              : I.eye}
          </div>
        </div>
        <div style={{
          marginTop: 6, display: 'flex', alignItems: 'baseline', gap: 8, whiteSpace: 'nowrap',
        }}>
          {isLoading ? (
            <BalanceSkeleton />
          ) : (
            <>
              <span style={{
                fontSize: 56, fontWeight: 800, letterSpacing: -2.2, lineHeight: 0.95, whiteSpace: 'nowrap',
              }}>
                {hide ? <span style={{ letterSpacing: 6 }}>•••••••</span>
                  : (account ? account.big : '2 540 800')}
              </span>
              <span style={{ fontSize: 18, opacity: 0.65, fontWeight: 700 }}>XOF</span>
            </>
          )}
        </div>
        <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sparkline data={[3, 5, 4, 6, 7, 5, 7, 8, 9, 10]} w={56} h={18} color={EYESPAY.greenLime} />
            <span style={{ fontSize: 14, fontWeight: 700, color: EYESPAY.greenLime }}>{account ? account.delta : '+7,05%'}</span>
          </div>
        </div>
      </div>

      <div style={{ height: 60 }} />
    </div>)
}

// ── Formatage solde ────────────────────────────────────────────
function fmtBalance(n) {
  if (n == null) return '—'
  return Number(n).toLocaleString('fr-FR', { maximumFractionDigits: 0 })
}

// ── Main composition — HomeV3Plus (V2 with AccountSwitcher) ──
function HomeV3Plus({ tweaks }) {
  const {
    accent = EYESPAY.greenBright,
    heroStyle = 'topo',
    showInsights = true,
    showTontines = true,
    showBoutiques = true,
    showSocial = true,
    showAccounts = true
  } = tweaks

  const navigate = useNavigate()
  const [activeIdx,    setActiveIdx]    = React.useState(0)
  const [isLoading,    setIsLoading]    = React.useState(true)
  const [unreadCount,  setUnreadCount]  = React.useState(0)
  const [wallet,       setWallet]       = React.useState(null)
  const [transactions, setTransactions] = React.useState([])
  const [isNewUser,    setIsNewUser]    = React.useState(false)

  React.useEffect(() => {
    const { userId, walletId } = getSession()
    if (!userId) { setIsLoading(false); return }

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
            id: tx.id,
            who: tx.contrepartie?.nom ?? '—',
            tag: isReceived ? 'Reçu' : tx.type === 'PAIEMENT' ? 'Paiement' : 'Envoyé',
            iso: tx.date,
            amt: Number(tx.montant),
            pos: isReceived,
            ic:  isReceived ? I.arrowDL : I.arrowUR,
          }
        })

        const hasRealHistory = txs.length > 0
        const newUser = Number(walletData?.solde ?? 0) <= 0 && !hasRealHistory && Boolean(walletId)
        setIsNewUser(newUser)

        if (walletId && !hasRealHistory) {
          setTransactions([])
        } else {
          setTransactions(hasRealHistory ? txs : MOCK_TRANSACTIONS)
        }
      } catch {
        setTransactions(MOCK_TRANSACTIONS)
      } finally {
        setIsLoading(false)
      }
    }
    load()
  }, [])

  const balance = wallet ? fmtBalance(wallet.solde) : (isLoading ? '—' : '0')
  const devise  = wallet?.devise ?? 'XOF'

  const HOME_ACCOUNTS = [
    { kind:'wallet',  label:'Portefeuille', short:balance, big:balance, sub:devise+' · Principal', delta:'' },
    { kind:'savings', label:'Épargne',      short:'0',     big:'0',     sub:'Objectif Iko · 0%',  delta:'' },
    { kind:'tontine', label:'Tontine',      short:'0',     big:'0',     sub:'Aucune tontine',      delta:'' },
  ]

  const account = HOME_ACCOUNTS[activeIdx]

  const handleAccountChange = (idx) => {
    setActiveIdx(idx)
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 400)
  }


  return (
    <div style={{
      width: '100%', minHeight: '100%',
      background: EYESPAY.bgDeep, fontFamily: 'Inter, system-ui, sans-serif',
      color: EYESPAY.text,
      position: 'relative'
    }}>
      {isNewUser ? (
        <>
          <HeroNewUser accent={accent} navigate={navigate} />
          <OnboardChecklist accent={accent} />
          <FirstStepCTAs accent={accent} />
          <HowItWorks accent={accent} />
          <DiscoverTontines accent={accent} />
          <TrustStrip accent={accent} />
          <WhyEyespay accent={accent} />
        </>
      ) : (
        <>
          <Hero
            accent={accent}
            heroStyle={heroStyle}
            account={account}
            isLoading={isLoading}
            unreadCount={unreadCount}
            setUnreadCount={setUnreadCount}
          />
          {showAccounts && (
            <AccountSwitcher
              accent={accent}
              accounts={HOME_ACCOUNTS}
              activeIdx={activeIdx}
              onChange={handleAccountChange}
            />
          )}
          <AccountKpis accent={accent} account={account} isLoading={isLoading} />
          <QuickActions accent={accent} />
          {showInsights && <InsightsBento accent={accent} />}
          {showTontines && <TontinesSection accent={accent} />}
          {showBoutiques && <BoutiquesSection accent={accent} />}
          {showSocial && <SocialSection accent={accent} />}
          <TransactionsList accent={accent} transactions={transactions} />
        </>
      )}
    </div>)
}

export default function HomeWrapper() {
  return <HomeV3Plus tweaks={{}} />
}
