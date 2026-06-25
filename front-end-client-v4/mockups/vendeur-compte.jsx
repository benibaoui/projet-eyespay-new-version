// Eyespay Pro — Compte vendeur
// Screens: Portefeuille / Retirer · Profil & réglages

// =================================================================
// Portefeuille — solde, retirer, mouvements
// =================================================================
function Portefeuille() {
  const accent = EYESPAY.greenBright;
  const lime   = EYESPAY.greenLime;
  return (
    <div style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, overflowY: 'auto' }} className="device-scroll">
      <ProStatusBar />
      <PageHeader title="Portefeuille" transparent right={
        <div style={{ width: 38, height: 38, borderRadius: 12,
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>{IP.more}</div>
      } />

      {/* Hero balance card */}
      <div style={{ padding: '8px 20px 0' }}>
        <div style={{
          padding: 18, borderRadius: 24, position: 'relative', overflow: 'hidden',
          background: EP_PRO.forestHero,
          border: `1px solid ${accent}33`,
        }}>
          <div style={{
            position: 'absolute', top: -40, right: -30, width: 180, height: 180,
            borderRadius: '50%', background: `radial-gradient(circle, ${lime}55 0%, transparent 70%)`,
          }} />
          {/* topo */}
          <svg width="360" height="160" viewBox="0 0 360 160" style={{ position: 'absolute', top: 0, left: 0, opacity: 0.18 }}>
            {[...Array(5)].map((_, i) => {
              const y = 30 + i * 30;
              const pts = [...Array(7)].map((_, j) => [j * 65, y + Math.sin((i + j) * 0.8) * 14]);
              return <path key={i} d={smoothPath(pts)} fill="none" stroke="#fff" strokeWidth="1" />;
            })}
          </svg>

          <div style={{ position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 1 }}>
                Solde disponible
              </span>
              <span style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.5)' }}>👁 Masquer</span>
            </div>
            <div style={{
              marginTop: 8, fontFamily: 'JetBrains Mono', fontWeight: 700,
              fontSize: 42, color: '#fff', letterSpacing: -1.5,
              display: 'flex', alignItems: 'baseline', gap: 8, whiteSpace: 'nowrap',
            }}>
              <span>847&thinsp;250</span>
              <span style={{ fontSize: 14, fontFamily: 'Inter', color: 'rgba(255,255,255,0.55)', fontWeight: 600 }}>XOF</span>
            </div>
            <div style={{ marginTop: 4, fontSize: 11, color: 'rgba(255,255,255,0.55)', fontWeight: 600 }}>
              + 28 000 XOF en attente · libère sous 24h
            </div>

            {/* Actions row */}
            <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
              <div style={{
                flex: 1.4, padding: '12px 14px', borderRadius: 16,
                background: EP_PRO.limeSweep, color: EP_PRO.ink,
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                fontSize: 13, fontWeight: 800,
                boxShadow: `0 10px 24px ${lime}55`,
              }}>{IP.withdraw}<span>Retirer</span></div>
              <div style={{
                flex: 1, padding: '12px 14px', borderRadius: 16,
                background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.12)',
                color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                fontSize: 13, fontWeight: 700,
              }}>{IP.zap2}<span>Encaisser</span></div>
            </div>
          </div>
        </div>
      </div>

      {/* Withdraw methods */}
      <div style={{ padding: '22px 20px 0' }}>
        <SectionTitle kicker="Retirer vers" title="Mes méthodes" action="Gérer →" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            { n: 'Orange Money', sub: '+225 07 84 ••• 12', c: '#fb923c', d: 'Instantané · gratuit' },
            { n: 'MTN Money',    sub: '+225 05 47 ••• 88', c: '#facc15', d: 'Instantané · 100 XOF' },
            { n: 'Compte bancaire NSIA', sub: 'NSIA •••• 4521', c: '#60a5fa', d: '24–48h · gratuit' },
          ].map((m, i) => (
            <div key={i} style={{
              padding: 14, borderRadius: 16,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12,
                background: `${m.c}1f`, color: m.c,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 11, fontWeight: 800, fontFamily: 'JetBrains Mono',
              }}>{m.n[0]}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>{m.n}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 1 }}>{m.sub}</div>
              </div>
              <span style={{ fontSize: 10, color: EYESPAY.textSoft, fontWeight: 700 }}>{m.d}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Mouvements */}
      <div style={{ padding: '22px 20px 0' }}>
        <SectionTitle kicker="Mouvements" title="Cette semaine" action="Tout →" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {[
            { d: '9 juin', t: 'Encaissement · Fatou Soro', amt: 15000, sign: 1, c: EYESPAY.greenBright, ic: IP.scan },
            { d: '9 juin', t: 'Lien #LP-3421',             amt: 42500, sign: 1, c: EYESPAY.greenBright, ic: IP.link },
            { d: '8 juin', t: 'Retrait · Orange Money',    amt:200000, sign: -1, c: EYESPAY.rose,       ic: IP.withdraw },
            { d: '8 juin', t: 'Frais EyesPay',             amt:  3450, sign: -1, c: EYESPAY.textSoft,   ic: IP.receipt },
            { d: '7 juin', t: 'Encaissement · Adjoua K.',  amt:  8500, sign: 1, c: EYESPAY.greenBright, ic: IP.scan },
          ].map((m, i) => (
            <div key={i} style={{
              padding: '11px 14px', borderRadius: 14,
              background: 'rgba(255,255,255,0.03)',
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <div style={{
                width: 32, height: 32, borderRadius: 10,
                background: `${m.c}1a`, color: m.c,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{m.ic}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.t}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 1 }}>{m.d}</div>
              </div>
              <div style={{
                fontSize: 13, fontWeight: 800, fontFamily: 'JetBrains Mono',
                color: m.sign > 0 ? EYESPAY.greenBright : '#fff',
              }}>{m.sign > 0 ? '+' : '−'}{fmt(m.amt)}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ height: 130 }} />
      <ProDock active={4} accent={accent} />
    </div>
  );
}

// =================================================================
// ProfilReglages — Pro Pass holographique + réputation + achievements
// =================================================================

// Hexagon SVG path (achievement badges)
function HexBadge({ size = 56, unlocked = true, color, icon, label }) {
  // pointy-top hexagon
  const points = '50,5 90,28 90,72 50,95 10,72 10,28';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: size + 14 }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg viewBox="0 0 100 100" width={size} height={size}
          style={{ filter: unlocked ? `drop-shadow(0 6px 14px ${color}66)` : 'none' }}>
          <defs>
            <linearGradient id={`hg-${label}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={unlocked ? color : '#1f2a25'} />
              <stop offset="1" stopColor={unlocked ? '#0e3a25' : '#0d1411'} />
            </linearGradient>
          </defs>
          <polygon points={points} fill={`url(#hg-${label})`}
            stroke={unlocked ? color : 'rgba(255,255,255,0.08)'} strokeWidth="2" />
          <polygon points={points} fill="none"
            stroke="rgba(255,255,255,0.18)" strokeWidth="1"
            transform="scale(0.78) translate(14 14)" />
        </svg>
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: unlocked ? '#fff' : 'rgba(255,255,255,0.25)',
        }}>{icon}</div>
      </div>
      <span style={{
        fontSize: 8.5, fontWeight: 800, letterSpacing: 0.4, textTransform: 'uppercase',
        color: unlocked ? 'rgba(255,255,255,0.78)' : 'rgba(255,255,255,0.35)',
        textAlign: 'center', lineHeight: 1.2,
      }}>{label}</span>
    </div>
  );
}

// Radial gauge — small score ring with center value
function ScoreRing({ value, max = 100, label, sub, color, size = 64 }) {
  const stroke = 6;
  const r = (size - stroke) / 2;
  const C = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(1, value / max));
  return (
    <div style={{
      padding: '12px 10px', borderRadius: 16,
      background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
    }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={stroke} />
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
            strokeDasharray={`${C * pct} ${C}`} strokeLinecap="round"
            transform={`rotate(-90 ${size/2} ${size/2})`}
            style={{ filter: `drop-shadow(0 0 6px ${color}88)` }} />
        </svg>
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', fontFamily: 'JetBrains Mono', lineHeight: 1 }}>{value}</div>
          <div style={{ fontSize: 7, color: 'rgba(255,255,255,0.5)', fontWeight: 700, letterSpacing: 0.3 }}>{sub}</div>
        </div>
      </div>
      <span style={{
        fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.78)',
        letterSpacing: 0.3, textTransform: 'uppercase', textAlign: 'center',
      }}>{label}</span>
    </div>
  );
}

function ProfilReglages() {
  const accent = EYESPAY.greenBright;
  const lime   = EYESPAY.greenLime;
  const gold   = '#f5d04a';

  return (
    <div style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, overflowY: 'auto' }} className="device-scroll">
      <ProStatusBar />
      <PageHeader title="Profil" transparent right={
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{ width: 38, height: 38, borderRadius: 12,
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>{IP.share}</div>
          <div style={{ width: 38, height: 38, borderRadius: 12,
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>{IP.more}</div>
        </div>
      } />

      {/* ═══════════════════════════════════════════════════════════
          PRO PASS — holographic ID card
         ═══════════════════════════════════════════════════════════ */}
      <div style={{ padding: '4px 18px 0' }}>
        <div style={{
          position: 'relative', borderRadius: 26, overflow: 'hidden',
          padding: 18,
          background: '#06120c',
          border: '1px solid rgba(255,255,255,0.10)',
          boxShadow: '0 30px 60px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.1)',
        }}>
          {/* Holographic conic foil */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'conic-gradient(from 200deg at 30% 20%, #a3e635 0deg, #4ade80 60deg, #34d399 120deg, #f5d04a 200deg, #fb923c 260deg, #a3e635 360deg)',
            opacity: 0.22, filter: 'blur(2px)',
          }} />
          {/* Inner dark veil */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(120% 80% at 80% 100%, transparent 0%, rgba(4,8,6,0.85) 70%)',
          }} />
          {/* Grid overlay */}
          <div style={{
            position: 'absolute', inset: 0, opacity: 0.12,
            background: 'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px) 0 0/100% 18px',
          }} />
          {/* Foil sheen line */}
          <div style={{
            position: 'absolute', top: -20, right: -40, width: 200, height: 220, borderRadius: '50%',
            background: `radial-gradient(circle, ${lime}66 0%, transparent 65%)`,
            filter: 'blur(8px)',
          }} />

          {/* HEADER: tier chip + serial */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '5px 10px 5px 6px', borderRadius: 999,
              background: `linear-gradient(135deg, ${gold}, #c8941a)`,
              color: '#1a1308', fontSize: 9, fontWeight: 900, letterSpacing: 0.8, textTransform: 'uppercase',
              boxShadow: `0 8px 18px ${gold}55, inset 0 1px 0 rgba(255,255,255,0.5)`,
            }}>
              <span style={{
                width: 18, height: 18, borderRadius: '50%',
                background: '#fff8d6', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="#1a1308"><path d="M5 18h14l2-10-5 4-4-7-4 7-5-4z" /></svg>
              </span>
              Vendeur Pro · Or
            </div>
            <div style={{
              fontFamily: 'JetBrains Mono', fontSize: 9, color: 'rgba(255,255,255,0.4)',
              letterSpacing: 0.5,
            }}>EP-2K94-1248</div>
          </div>

          {/* BODY: avatar + identity */}
          <div style={{ position: 'relative', marginTop: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
            {/* Avatar with iridescent ring */}
            <div style={{ position: 'relative', width: 80, height: 80 }}>
              <div style={{
                position: 'absolute', inset: 0, borderRadius: '50%',
                background: 'conic-gradient(from 90deg, #a3e635, #4ade80, #f5d04a, #fb923c, #a3e635)',
                padding: 2.5,
              }}>
                <div style={{
                  width: '100%', height: '100%', borderRadius: '50%',
                  background: '#06120c', padding: 3,
                }}>
                  <div style={{
                    width: '100%', height: '100%', borderRadius: '50%',
                    background: EP_PRO.limeSweep, color: EP_PRO.ink,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 24, fontWeight: 800, letterSpacing: -0.5,
                  }}>AD</div>
                </div>
              </div>
              {/* Verified check */}
              <span style={{
                position: 'absolute', bottom: -2, right: -2,
                width: 24, height: 24, borderRadius: '50%',
                background: lime, color: EP_PRO.ink,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '3px solid #06120c',
                boxShadow: `0 4px 10px ${lime}88`,
              }}>
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>
              </span>
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{
                fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.4)',
                letterSpacing: 1.5, textTransform: 'uppercase',
              }}>Identité vendeur</div>
              <div style={{
                fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: -0.6, marginTop: 2,
              }}>Aïcha Diallo</div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', fontWeight: 600, marginTop: 2 }}>
                Maison Diallo · Cocody
              </div>
              {/* KYC + Since pills */}
              <div style={{ marginTop: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: 4,
                  padding: '3px 8px', borderRadius: 999,
                  background: `${lime}1a`, border: `1px solid ${lime}44`,
                  color: lime, fontSize: 8.5, fontWeight: 800, letterSpacing: 0.4, textTransform: 'uppercase',
                }}>
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 12 2 2 4-4M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" /></svg>
                  KYC vérifié
                </span>
                <span style={{
                  padding: '3px 8px', borderRadius: 999,
                  background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
                  color: 'rgba(255,255,255,0.75)', fontSize: 8.5, fontWeight: 800, letterSpacing: 0.4, textTransform: 'uppercase',
                }}>Membre depuis 2023</span>
              </div>
            </div>
          </div>

          {/* XP bar — Pro Or → Platine */}
          <div style={{ position: 'relative', marginTop: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span style={{ fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.55)', letterSpacing: 0.8, textTransform: 'uppercase' }}>
                Niveau · 2 480 XP
              </span>
              <span style={{ fontSize: 10, fontWeight: 800, color: gold, fontFamily: 'JetBrains Mono' }}>
                520 → Platine
              </span>
            </div>
            <div style={{
              height: 8, borderRadius: 999, position: 'relative', overflow: 'hidden',
              background: 'rgba(255,255,255,0.06)',
            }}>
              <div style={{
                position: 'absolute', top: 0, left: 0, height: '100%', width: '82%',
                background: `linear-gradient(90deg, ${gold}, ${lime})`,
                borderRadius: 999,
                boxShadow: `0 0 14px ${gold}88`,
              }} />
              {/* Striped sheen */}
              <div style={{
                position: 'absolute', top: 0, left: 0, height: '100%', width: '82%',
                background: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.18) 0 4px, transparent 4px 10px)',
                borderRadius: 999, mixBlendMode: 'overlay',
              }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
              <span style={{ fontSize: 8.5, color: 'rgba(255,255,255,0.4)', fontWeight: 700 }}>Or</span>
              <span style={{ fontSize: 8.5, color: 'rgba(255,255,255,0.4)', fontWeight: 700 }}>Platine</span>
            </div>
          </div>

          {/* Footer: mini QR + boutique handle */}
          <div style={{
            position: 'relative', marginTop: 16, paddingTop: 14,
            borderTop: '1px dashed rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{
              padding: 4, background: '#fff', borderRadius: 8,
              boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
            }}>
              <MiniQR size={44} color="#040806" bg="transparent" />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.5)', letterSpacing: 0.6, textTransform: 'uppercase' }}>
                Lien boutique
              </div>
              <div style={{
                fontSize: 12, fontWeight: 700, color: '#fff', fontFamily: 'JetBrains Mono', marginTop: 2,
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>eyespay.me/maison-diallo</div>
            </div>
            <div style={{
              padding: '6px 12px', borderRadius: 999,
              background: lime, color: EP_PRO.ink,
              fontSize: 10, fontWeight: 800,
            }}>Partager</div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          SCORE DE RÉPUTATION (3 rings)
         ═══════════════════════════════════════════════════════════ */}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8 }}>Score de réputation</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', marginTop: 2 }}>
              Excellent · <span style={{ color: lime, fontFamily: 'JetBrains Mono' }}>94/100</span>
            </div>
          </div>
          <span style={{ fontSize: 11, color: lime, fontWeight: 700 }}>Détails →</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          <ScoreRing value={4.8} max={5} sub="/ 5" label="Note client" color={EYESPAY.yellow} />
          <ScoreRing value={98} max={100} sub="%" label="Taux paiement" color={lime} />
          <ScoreRing value={12} max={60} sub="min" label="Délai réponse" color={EYESPAY.blue} />
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          ACCOMPLISSEMENTS (hex badges)
         ═══════════════════════════════════════════════════════════ */}
      <div style={{ padding: '20px 0 0' }}>
        <div style={{ padding: '0 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8 }}>Accomplissements</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', marginTop: 2 }}>5 sur 12 débloqués</div>
          </div>
          <span style={{ fontSize: 11, color: lime, fontWeight: 700, paddingRight: 20 }}>Tout →</span>
        </div>
        <div style={{
          display: 'flex', gap: 10, overflowX: 'auto', padding: '4px 20px 10px',
          scrollSnapType: 'x mandatory',
        }} className="device-scroll">
          {[
            { l: '1ère vente',  c: lime,  u: true,
              ic: <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 9.2 9.2 2 12l7.2 2.8L12 22l2.8-7.2L22 12l-7.2-2.8z" /></svg> },
            { l: '100 ventes',  c: gold,  u: true,
              ic: <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M5 18h14l2-10-5 4-4-7-4 7-5-4z" /></svg> },
            { l: '4,8 étoiles', c: EYESPAY.yellow, u: true,
              ic: <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.6 6 6.4.5-4.9 4.2 1.5 6.3L12 16.8 6.4 20l1.5-6.3L3 9.5 9.4 9z" /></svg> },
            { l: '30j actif',   c: EYESPAY.blue, u: true,
              ic: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18v15H3zM3 10h18M8 3v5M16 3v5" /></svg> },
            { l: 'Pro Or',      c: gold,  u: true,
              ic: <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6 6 1-4.5 4.5L18 20l-6-3-6 3 1.5-6.5L3 9l6-1z" /></svg> },
            { l: '500 ventes',  c: '#a78bfa', u: false,
              ic: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M8 12l2.5 2.5L16 9" /></svg> },
            { l: 'Top quartier', c: '#fb923c', u: false,
              ic: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-8 8-13a8 8 0 1 0-16 0c0 5 8 13 8 13zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" /></svg> },
          ].map((b, i) => (
            <div key={i} style={{ flexShrink: 0, scrollSnapAlign: 'start' }}>
              <HexBadge size={56} unlocked={b.u} color={b.c} icon={b.ic} label={b.l} />
            </div>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          BENTO — accès rapides
         ═══════════════════════════════════════════════════════════ */}
      <div style={{ padding: '20px 20px 0' }}>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>
          Accès rapide
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gridTemplateRows: 'auto auto', gap: 10 }}>
          {/* Boutique status — wide */}
          <div style={{
            gridRow: 'span 2', padding: 14, borderRadius: 20, position: 'relative', overflow: 'hidden',
            background: `linear-gradient(135deg, ${lime}1a, ${lime}06)`, border: `1px solid ${lime}33`,
          }}>
            <div style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: '50%', background: `radial-gradient(circle, ${lime}55 0%, transparent 70%)` }} />
            <div style={{ position: 'relative' }}>
              <div style={{
                width: 36, height: 36, borderRadius: 12,
                background: EP_PRO.limeSweep, color: EP_PRO.ink,
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12,
              }}>{IP.store}</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Boutique ouverte</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', fontWeight: 600, marginTop: 2, lineHeight: 1.4 }}>
                Tu reçois les paiements et les commandes
              </div>
              <div style={{
                marginTop: 14, display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '5px 10px 5px 6px', borderRadius: 999,
                background: lime, color: EP_PRO.ink,
              }}>
                <span style={{
                  width: 8, height: 8, borderRadius: 999, background: EP_PRO.ink,
                  boxShadow: `0 0 0 3px ${lime}`,
                }} />
                <span style={{ fontSize: 10, fontWeight: 800, letterSpacing: 0.5, textTransform: 'uppercase' }}>En ligne</span>
              </div>
              <div style={{ marginTop: 14, fontFamily: 'JetBrains Mono', fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>
                Ouvert depuis 03h 24m
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div style={{
            padding: 14, borderRadius: 20,
            background: 'rgba(96,165,250,0.10)', border: '1px solid rgba(96,165,250,0.25)',
          }}>
            <div style={{
              width: 30, height: 30, borderRadius: 10,
              background: 'rgba(96,165,250,0.20)', color: EYESPAY.blue,
              display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8,
            }}>{IP.bell}</div>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>Notifs</div>
            <div style={{ fontSize: 9, color: 'rgba(96,165,250,0.85)', fontWeight: 700, marginTop: 2 }}>3 nouvelles</div>
          </div>

          {/* Parrainage */}
          <div style={{
            padding: 14, borderRadius: 20,
            background: `linear-gradient(135deg, ${gold}1a, ${gold}06)`, border: `1px solid ${gold}33`,
          }}>
            <div style={{
              width: 30, height: 30, borderRadius: 10,
              background: `${gold}26`, color: gold,
              display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8,
            }}>{IP.share}</div>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>Parrainer</div>
            <div style={{ fontSize: 9, color: gold, fontWeight: 700, marginTop: 2 }}>+5 000 / amis</div>
          </div>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════
          PARAMÈTRES — list groups
         ═══════════════════════════════════════════════════════════ */}
      {[
        { kicker: 'Compte', items: [
          { ic: IP.user,     l: 'Informations personnelles', sub: 'Nom, téléphone, email', c: '#fff' },
          { ic: IP.store,    l: 'Ma boutique',               sub: 'Nom, logo, couverture', c: lime },
          { ic: IP.pkg,      l: 'Catalogue',                 sub: '24 produits · 12 actifs', c: lime },
          { ic: IP.withdraw, l: 'Méthodes de retrait',       sub: '3 méthodes configurées', c: EYESPAY.blue },
        ] },
        { kicker: 'Sécurité', items: [
          { ic: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>,
            l: 'Code PIN & Face ID', sub: 'Verrouillage app actif', c: lime },
          { ic: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>,
            l: 'Authentification à 2 facteurs', sub: 'SMS · activé', c: lime },
          { ic: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="3" /></svg>,
            l: 'Appareils connectés', sub: '2 appareils actifs', c: '#fff' },
        ] },
        { kicker: 'Préférences', items: [
          { ic: IP.bell,     l: 'Notifications',             sub: 'Push, email, SMS', c: '#fff' },
          { ic: IP.eye,      l: 'Confidentialité',           sub: 'Visibilité boutique, données', c: '#fff' },
          { ic: IP.calendar, l: 'Horaires d\'ouverture',     sub: 'Lun–Sam · 09h–19h', c: '#fff' },
          { ic: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" /></svg>,
            l: 'Langue & région', sub: 'Français · XOF', c: '#fff' },
        ] },
        { kicker: 'Aide & légal', items: [
          { ic: IP.receipt, l: 'Centre d\'aide vendeur', c: '#fff' },
          { ic: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M9.1 9a3 3 0 1 1 5.8 1c0 2-3 3-3 3M12 17v.01" /></svg>,
            l: 'Conditions & confidentialité', c: '#fff' },
        ] },
      ].map((sec) => (
        <div key={sec.kicker} style={{ padding: '22px 20px 0' }}>
          <div style={{
            fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800,
            textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8, padding: '0 4px',
          }}>{sec.kicker}</div>
          <div style={{
            borderRadius: 18, overflow: 'hidden',
            background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
          }}>
            {sec.items.map((it, i) => (
              <div key={it.l} style={{
                padding: '13px 14px',
                borderBottom: i < sec.items.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 10,
                  background: it.c === '#fff' ? 'rgba(255,255,255,0.06)' : `${it.c}1a`,
                  color: it.c,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{it.ic}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{it.l}</div>
                  {it.sub && <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 1 }}>{it.sub}</div>}
                </div>
                <div style={{ color: 'rgba(255,255,255,0.4)' }}>{IP.chev}</div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Logout + version */}
      <div style={{ padding: '22px 20px 0' }}>
        <div style={{
          padding: '14px 14px', borderRadius: 16,
          background: 'rgba(251,113,133,0.08)', border: '1px solid rgba(251,113,133,0.22)',
          color: EYESPAY.rose, fontSize: 13, fontWeight: 800,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" /></svg>
          Déconnexion
        </div>
        <div style={{ marginTop: 14, textAlign: 'center', fontSize: 9, color: EYESPAY.textDim, fontWeight: 700, fontFamily: 'JetBrains Mono', letterSpacing: 0.5 }}>
          EYESPAY PRO · v2.4.0 · Build 1248
        </div>
      </div>

      <div style={{ height: 130 }} />
      <ProDock active={4} accent={accent} />
    </div>
  );
}

Object.assign(window, { Portefeuille, ProfilReglages });
