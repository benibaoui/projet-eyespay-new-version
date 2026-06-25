// Eyespay — Home V3 Plus
// Cinematic Hero direction, expanded into a full scrollable home screen.
// Sections (top → bottom):
//   1. Hero w/ balance + topo + sparkline + currency toggle
//   2. Account carousel (Wallet, Épargne, Tontine pot)
//   3. Quick actions (4 + more)
//   4. Insights bento (weekly chart + goal ring)
//   5. Tontines (featured + mini cards)
//   6. Boutiques proches (horizontal scroll)
//   7. Activité amis (social feed teaser)
//   8. Transactions récentes
//   9. Floating dock

// ── shared mini-components ────────────────────────────────────
function HeroTopo({ accent, style = 'topo' }) {
  if (style === 'minimal') {
    return null;
  }
  if (style === 'aurora') {
    return (
      <>
        <div style={{
          position: 'absolute', inset: 0,
          background: EYESPAY.auroraBright, opacity: 0.92
        }} />
        <div style={{
          position: 'absolute', top: -80, right: -60, width: 280, height: 280,
          borderRadius: '50%', background: `radial-gradient(circle, ${accent} 0%, transparent 70%)`,
          filter: 'blur(20px)'
        }} />
      </>);

  }
  // default topo
  return (
    <>
      <svg width="390" height="380" viewBox="0 0 390 380" style={{ position: 'absolute', top: 0, left: 0, opacity: 0.20 }}>
        {[...Array(8)].map((_, i) => {
          const y = 40 + i * 44;
          const pts = [...Array(8)].map((_, j) => [j * 60, y + Math.sin((i + j) * 0.7) * 18]);
          return <path key={i} d={smoothPath(pts)} fill="none" stroke="#fff" strokeWidth="1" />;
        })}
      </svg>
      <div style={{
        position: 'absolute', top: -100, right: -60, width: 260, height: 260,
        borderRadius: '50%', background: `radial-gradient(circle, ${accent}88 0%, transparent 70%)`,
        filter: 'blur(10px)'
      }} />
    </>);

}

// ── Account carousel ─────────────────────────────────────────
function AccountCarousel({ accent }) {
  const accounts = [
  { label: 'Portefeuille', sub: 'XOF · Principal', big: '2 540 800',
    tint: `linear-gradient(135deg, ${accent} 0%, ${EYESPAY.greenMid} 100%)`,
    fg: '#06231a', chip: '↗ +7,05%' },
  { label: 'Épargne Iko', sub: '62% de l\'objectif', big: '180 000',
    tint: 'linear-gradient(135deg, #facc15 0%, #f59e0b 100%)',
    fg: '#3a2308', chip: '290k · août' },
  { label: 'Cagnotte Tontine', sub: 'Famille · cycle 4/8', big: '125 000',
    tint: 'linear-gradient(135deg, #1a2e22 0%, #050a08 100%)',
    fg: '#fff', chip: 'Reçoit le 4 juin' }];

  return (
    <div className="h-scroll" style={{
      marginTop: -56, padding: '0 18px',
      display: 'flex', gap: 10, overflowX: 'auto', scrollSnapType: 'x mandatory',
      paddingBottom: 4
    }}>
      {accounts.map((a, i) =>
      <div key={i} style={{ ...{
          flexShrink: 0, width: 230, height: 82,
          borderRadius: 14, padding: 10,
          background: a.tint, color: a.fg,
          boxShadow: '0 6px 18px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.14)',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          scrollSnapAlign: 'start',
          position: 'relative', overflow: 'hidden'
        }, background: "linear-gradient(135deg, rgb(163, 230, 53) 0%, rgb(22, 163, 74) 100%) center center" }}>
          {/* decorative blur */}
          <div style={{
          position: 'absolute', top: -18, right: -18, width: 50, height: 50,
          borderRadius: '50%', background: 'rgba(255,255,255,0.16)',
          filter: 'blur(6px)'
        }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative' }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 9, opacity: 0.7, fontWeight: 700, lineHeight: 1.1 }}>{a.label}</div>
              <div style={{ fontSize: 8, opacity: 0.55, marginTop: 1, lineHeight: 1.1 }}>{a.sub}</div>
            </div>
            <div style={{
            padding: '1px 5px', borderRadius: 999,
            background: 'rgba(255,255,255,0.22)',
            fontSize: 8, fontWeight: 700, whiteSpace: 'nowrap'
          }}>{a.chip}</div>
          </div>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: -0.4, lineHeight: 1 }}>{a.big}</div>
            <div style={{ fontSize: 8, opacity: 0.6, fontWeight: 700 }}>XOF</div>
          </div>
        </div>
      )}
    </div>);

}

// ── Quick actions ─────────────────────────────────────────────
function QuickActions({ accent }) {
  const acts = [
  { l: 'Envoyer', ic: I.send, c: accent },
  { l: 'Recevoir', ic: I.arrowDL, c: EYESPAY.yellow },
  { l: 'Payer', ic: I.qr, c: EYESPAY.blue },
  { l: 'Recharger', ic: I.plus, c: EYESPAY.rose },
  { l: 'Plus', ic: I.more, c: '#a78bfa' }];

  return (
    <div style={{
      marginTop: 22, padding: '0 22px',
      display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 8
    }}>
      {acts.map((a, i) =>
      <div key={i} style={{
        padding: '12px 4px 10px', borderRadius: 18,
        background: 'rgba(255,255,255,0.045)', border: '1px solid rgba(255,255,255,0.08)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6
      }}>
          <div style={{
          width: 34, height: 34, borderRadius: 11,
          background: `${a.c}1f`, color: a.c,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 0 14px ${a.c}33`
        }}>{a.ic}</div>
          <span style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.82)' }}>{a.l}</span>
        </div>
      )}
    </div>);

}

// ── Insights bento ────────────────────────────────────────────
function InsightsBento({ accent }) {
  const W = 132,H = 56;
  const cur = [22, 35, 28, 48, 40, 60, 52].map((v, i) => [i / 6 * W, H - v / 60 * H * 0.85 - 4]);
  const prev = [30, 25, 32, 30, 38, 35, 42].map((v, i) => [i / 6 * W, H - v / 60 * H * 0.85 - 4]);
  return (
    <div style={{
      marginTop: 22, padding: '0 22px',
      display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 10
    }}>
      {/* weekly chart */}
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
      {/* goal ring */}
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
        <div style={{ fontSize: 11, fontWeight: 700, color: '#fff' }}>180k / 290k</div>
      </div>
    </div>);

}

// ── Tontines section ──────────────────────────────────────────
function TontinesSection({ accent }) {
  return (
    <div style={{ marginTop: 34, padding: '0 22px' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14
      }}>
        <div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Tontines</div>
          <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>3 actives</div>
        </div>
        <span style={{ fontSize: 12, color: accent, fontWeight: 600 }}>Gérer →</span>
      </div>

      {/* Featured */}
      <div style={{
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
          <div style={{ fontSize: 12, color: EYESPAY.textMuted, marginBottom: 2 }}>Tontine "Famille"</div>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>Prochain versement</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ display: 'flex' }}>
              {['Adjoua', 'Moussa', 'Awa'].map((n, i) =>
              <div key={i} style={{ marginLeft: i ? -6 : 0 }}>
                  <Avatar name={n} size={18} ring="#0a1a13" />
                </div>
              )}
            </div>
            <span style={{ fontSize: 11, color: accent, fontWeight: 600 }}>+5 · 25 000 XOF · 4j</span>
          </div>
        </div>
        <div style={{
          width: 34, height: 34, borderRadius: '50%',
          background: accent, color: '#06231a',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative'
        }}>{I.arrowUR}</div>
      </div>

      {/* Mini list */}
      <div style={{ marginTop: 8, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {[
        { name: 'Bureau', count: '6 personnes', amt: '50k', prog: 0.4 },
        { name: 'Quartier', count: '12 personnes', amt: '10k', prog: 0.75 }].
        map((t, i) =>
        <div key={i} style={{
          padding: 12, borderRadius: 16,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', gap: 10
        }}>
            <div style={{
            width: 36, height: 36, borderRadius: 11,
            background: 'rgba(74,222,128,0.10)',
            color: accent,
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>{I.users}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12, fontWeight: 700 }}>{t.name}</div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted }}>{t.count} · {t.amt}</div>
              <div style={{ marginTop: 5, height: 3, borderRadius: 999, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                <div style={{ width: `${t.prog * 100}%`, height: '100%', background: accent }} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>);

}

// ── Boutiques proches ─────────────────────────────────────────
function BoutiquesSection({ accent }) {
  const shops = [
  { name: 'Marché Akwaba', cat: 'Alimentation', km: '0.4 km', off: '-10%', hue: 145 },
  { name: 'Coumba Café', cat: 'Restauration', km: '0.8 km', off: 'Cashback', hue: 30 },
  { name: 'Pharmacie Plus', cat: 'Santé', km: '1.2 km', off: null, hue: 200 }];

  return (
    <div style={{ marginTop: 34 }}>
      <div style={{
        padding: '0 22px',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14
      }}>
        <div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Près de toi</div>
          <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>Boutiques partenaires</div>
        </div>
        <span style={{ fontSize: 12, color: accent, fontWeight: 600 }}>Carte →</span>
      </div>
      <div style={{
        display: 'flex', gap: 10, overflowX: 'auto', padding: '0 22px 4px',
        scrollSnapType: 'x mandatory'
      }}>
        {shops.map((s, i) =>
        <div key={i} style={{
          flexShrink: 0, width: 180, borderRadius: 18, overflow: 'hidden',
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
          scrollSnapAlign: 'start'
        }}>
            {/* image placeholder */}
            <div style={{
            height: 90, position: 'relative',
            background: `linear-gradient(135deg, oklch(0.65 0.18 ${s.hue}), oklch(0.35 0.20 ${s.hue + 40}))`,
            display: 'flex', alignItems: 'flex-end', padding: 8
          }}>
              <div style={{
              position: 'absolute', inset: 0,
              background: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.05) 0 4px, transparent 4px 16px)'
            }} />
              {s.off &&
            <span style={{
              padding: '3px 8px', borderRadius: 999,
              background: accent, color: '#06231a',
              fontSize: 10, fontWeight: 800,
              position: 'relative'
            }}>{s.off}</span>
            }
            </div>
            <div style={{ padding: '10px 12px' }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>{s.name}</div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 2 }}>{s.cat}</div>
              <div style={{ marginTop: 6, fontSize: 10, color: accent, fontWeight: 700 }}>● {s.km}</div>
            </div>
          </div>
        )}
      </div>
    </div>);

}

// ── Social feed teaser ────────────────────────────────────────
function SocialSection({ accent }) {
  return (
    <div style={{ marginTop: 34, padding: '0 22px' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14
      }}>
        <div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Activité</div>
          <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>Tes amis</div>
        </div>
        <span style={{ fontSize: 12, color: accent, fontWeight: 600 }}>Fil →</span>
      </div>
      <div style={{
        padding: 14, borderRadius: 18,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Avatar name="Adjoua K" size={36} ring={EYESPAY.bgDeep} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13 }}>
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
            fontSize: 11, fontWeight: 700
          }}>♥ 3</div>
        </div>
      </div>
    </div>);

}

// ── Transactions ──────────────────────────────────────────────
function TransactionsList({ accent }) {
  return (
    <div style={{ marginTop: 34, padding: '0 22px 100px' }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14
      }}>
        <div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Historique</div>
          <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>Transactions récentes</div>
        </div>
        <span style={{ fontSize: 12, color: accent, fontWeight: 600 }}>Tout →</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {[
        { who: 'Kouamé Adjoua', tag: 'Reçu', d: 'Auj. 09:12', amt: 15000, pos: true, ic: I.arrowDL },
        { who: 'Boutique Akwaba', tag: 'Paiement', d: 'Hier 18:45', amt: -7500, pos: false, ic: I.shop },
        { who: 'Tontine Famille', tag: 'Versement', d: 'Hier 09:00', amt: -25000, pos: false, ic: I.users }].
        map((t, i) =>
        <div key={i} style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '12px 14px', borderRadius: 16,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)'
        }}>
            <div style={{
            width: 38, height: 38, borderRadius: 12,
            background: t.pos ? `${accent}26` : 'rgba(255,255,255,0.07)',
            color: t.pos ? accent : 'rgba(255,255,255,0.85)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>{t.ic}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{t.who}</div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{t.tag} · {t.d}</div>
            </div>
            <div style={{
            fontSize: 14, fontWeight: 700,
            color: t.pos ? accent : '#fff'
          }}>{t.pos ? '+' : '-'}{fmt(Math.abs(t.amt))}</div>
          </div>
        )}
      </div>
    </div>);

}

// ── Hero block ────────────────────────────────────────────────
function Hero({ accent, heroStyle, currency }) {
  const [hide, setHide] = React.useState(false);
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
        <svg width="390" height="50" viewBox="0 0 390 50" style={{ position: 'absolute', bottom: -1, left: 0 }}>
          <path d="M0 50 Q 195 0 390 50 L 390 50 L 0 50 Z" fill={EYESPAY.bgDeep} />
        </svg>
      </div>

      {/* Top bar */}
      <div style={{
        position: 'relative', display: 'flex', justifyContent: 'space-between',
        padding: '56px 22px 0'
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '5px 12px 5px 5px', borderRadius: 999,
          background: 'rgba(0,0,0,0.32)', border: '1px solid rgba(255,255,255,0.15)'
        }}>
          <Avatar name="Nick Ohmy" size={26} ring="transparent" />
          <span style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>Nick</span>
          <span style={{ color: 'rgba(255,255,255,0.6)' }}>{I.chevD}</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff'
          }}>{I.search}</div>
          <div style={{
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', color: '#fff'
          }}>
            {I.bell}
            <span style={{
              position: 'absolute', top: 8, right: 9, width: 6, height: 6, borderRadius: '50%',
              background: EYESPAY.yellow, boxShadow: '0 0 6px rgba(250,204,21,0.8)'
            }} />
          </div>
        </div>
      </div>

      {/* Balance */}
      <div style={{ position: 'relative', padding: '42px 28px 0', color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 13, opacity: 0.78, fontWeight: 500 }}>Solde total</span>
          <div style={{
            display: 'inline-flex', gap: 2, padding: 2, borderRadius: 999,
            background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)'
          }}>
            {['XOF', 'EUR'].map((c) =>
            <span key={c} style={{
              fontSize: 10, fontWeight: 700,
              padding: '3px 9px', borderRadius: 999,
              background: c === currency ? '#fff' : 'transparent',
              color: c === currency ? '#0a1410' : 'rgba(255,255,255,0.65)'
            }}>{c}</span>
            )}
          </div>
          <div
            onClick={() => setHide(h => !h)}
            style={{
              marginLeft: 'auto',
              width: 32, height: 32, borderRadius: '50%',
              background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#fff', cursor: 'pointer',
            }}
          >
            {hide
              ? <Icon d="M3 3l18 18M10.5 10.5a2 2 0 0 0 3 3M9.4 5.5a10 10 0 0 1 12.6 6.5 9.8 9.8 0 0 1-3 4.2M6.6 6.6A10 10 0 0 0 2 12s4 7 10 7a9.6 9.6 0 0 0 4-1" size={16} stroke={1.6} />
              : I.eye}
          </div>
        </div>
        <div style={{
          marginTop: 4, fontSize: 56, fontWeight: 800, letterSpacing: -2.2, lineHeight: 0.95
        }}>
          {hide ? (
            <span style={{ letterSpacing: 6 }}>•••••••</span>
          ) : currency === 'XOF' ?
          <>2,540<span style={{ fontSize: 34, opacity: 0.6, fontWeight: 700 }}>.800</span></> :
          <>3,870<span style={{ fontSize: 34, opacity: 0.6, fontWeight: 700 }}>.22</span></>
          }
        </div>
        <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 12, opacity: 0.75 }}>Disponible</span>
          <div style={{ width: 1, height: 12, background: 'rgba(255,255,255,0.3)' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Sparkline data={[3, 5, 4, 6, 7, 5, 7, 8, 9, 10]} w={56} h={18} color={EYESPAY.greenLime} />
            <span style={{ fontSize: 12, fontWeight: 700, color: EYESPAY.greenLime }}>+7,05%</span>
          </div>
        </div>
      </div>

      {/* Spacer: forces Hero's natural height to match the 360px gradient bg
          so the carousel's negative margin lands on the curve, not the balance. */}
      <div style={{ height: 110 }} />
    </div>);

}

// ── Main composition ──────────────────────────────────────────
function HomeV3Plus({ tweaks }) {
  const {
    accent = EYESPAY.greenBright,
    heroStyle = 'topo',
    currency = 'XOF',
    showInsights = true,
    showTontines = true,
    showBoutiques = true,
    showSocial = true,
    showAccounts = true
  } = tweaks;

  return (
    <div style={{
      width: 390, minHeight: 1500,
      background: EYESPAY.bgDeep, fontFamily: 'Inter, system-ui, sans-serif',
      color: EYESPAY.text,
      position: 'relative'
    }}>
      <Hero accent={accent} heroStyle={heroStyle} currency={currency} />
      {showAccounts && <AccountCarousel accent={accent} />}
      <QuickActions accent={accent} />
      {showInsights && <InsightsBento accent={accent} />}
      {showTontines && <TontinesSection accent={accent} />}
      {showBoutiques && <BoutiquesSection accent={accent} />}
      {showSocial && <SocialSection accent={accent} />}
      <TransactionsList accent={accent} />
    </div>);

}

Object.assign(window, { HomeV3Plus });