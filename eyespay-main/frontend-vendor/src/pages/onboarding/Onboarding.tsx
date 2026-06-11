import { useNavigate, useParams } from 'react-router-dom';

const lime = '#a3e635';
const gold = '#f5d04a';
const blue = '#60a5fa';

/* ── Background ─────────────────────────────────────── */
function StageBg() {
  return (
    <>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(120% 80% at 50% 0%, #1f5b3b 0%, #0e3a25 35%, #06241a 60%, #040806 95%)',
      }} />
      <div style={{
        position: 'absolute', top: -80, left: '50%', transform: 'translateX(-50%)',
        width: 380, height: 380, borderRadius: '50%',
        background: `radial-gradient(circle, rgba(163,230,53,0.55) 0%, transparent 70%)`,
        filter: 'blur(12px)',
      }} />
      <svg width="100%" height="100%" viewBox="0 0 402 874" preserveAspectRatio="xMidYMid slice"
        style={{ position: 'absolute', inset: 0, opacity: 0.16, pointerEvents: 'none' }}>
        {[...Array(11)].map((_, i) => {
          const y = 80 + i * 50;
          const d = Array.from({ length: 8 }, (_, j) => `${j === 0 ? 'M' : 'L'}${j * 60},${y + Math.sin((i + j) * 0.65) * 22}`).join(' ');
          return <path key={i} d={d} fill="none" stroke="#fff" strokeWidth="1" />;
        })}
      </svg>
    </>
  );
}

/* ── Wordmark ────────────────────────────────────────── */
function Wordmark() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{
        width: 26, height: 26, borderRadius: 8,
        background: `linear-gradient(135deg, ${lime}, #86efac)`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#06231a', fontWeight: 900, fontSize: 14,
        boxShadow: `0 4px 12px ${lime}55`,
      }}>E</div>
      <div style={{ lineHeight: 0.95 }}>
        <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', letterSpacing: -0.6 }}>eyespay</div>
        <div style={{ fontSize: 6.5, fontWeight: 800, color: lime, letterSpacing: 2.5, textTransform: 'uppercase', marginTop: 1 }}>· P R O ·</div>
      </div>
    </div>
  );
}

/* ── Illustration 1 — Scan ──────────────────────────── */
function IlluScan() {
  return (
    <div style={{ position: 'relative', width: 340, height: 340 }}>
      <div style={{
        position: 'absolute', top: 40, left: 60, width: 220, height: 220, borderRadius: '50%',
        background: `radial-gradient(circle, ${lime}44 0%, transparent 65%)`, filter: 'blur(10px)',
      }} />
      {/* Back phone */}
      <div style={{
        position: 'absolute', top: 30, left: 20, width: 120, height: 220,
        borderRadius: 24, transform: 'rotate(-12deg)',
        background: 'linear-gradient(135deg, #1a3a28, #06120c)',
        border: '2px solid rgba(255,255,255,0.06)', opacity: 0.5, filter: 'blur(1.5px)',
      }} />
      {/* Main phone */}
      <div style={{
        position: 'absolute', top: 30, left: 96, width: 158, height: 264,
        borderRadius: 28, transform: 'rotate(-5deg)',
        background: '#06120c', border: '2px solid rgba(255,255,255,0.12)',
        boxShadow: '0 40px 80px rgba(0,0,0,0.6)', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: 8, left: '50%', transform: 'translateX(-50%)', width: 48, height: 13, borderRadius: 999, background: '#000' }} />
        <div style={{ padding: '24px 12px 8px', display: 'flex', justifyContent: 'space-between', fontSize: 8, color: '#fff', fontWeight: 700, fontFamily: 'JetBrains Mono, monospace' }}>
          <span>9:41</span><span>● ● ●</span>
        </div>
        <div style={{ padding: '0 12px 8px', display: 'flex', alignItems: 'center', gap: 5 }}>
          <div style={{ width: 16, height: 16, borderRadius: 5, background: `linear-gradient(135deg, ${lime}, #86efac)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 8, fontWeight: 800, color: '#06231a' }}>MD</div>
          <span style={{ fontSize: 8, fontWeight: 800, color: '#fff' }}>Encaisser</span>
          <div style={{ marginLeft: 'auto', width: 6, height: 6, borderRadius: 999, background: lime }} />
        </div>
        <div style={{ margin: '0 12px', padding: 8, borderRadius: 12, background: `${lime}22`, border: `1px solid ${lime}44`, display: 'flex', justifyContent: 'center' }}>
          <div style={{ padding: 5, background: '#fff', borderRadius: 6 }}>
            {/* Mini QR simulation */}
            <svg width="72" height="72" viewBox="0 0 9 9">
              {[[0,0],[1,0],[2,0],[4,0],[6,0],[7,0],[8,0],[0,1],[2,1],[4,1],[6,1],[8,1],[0,2],[1,2],[2,2],[4,2],[6,2],[7,2],[8,2],[0,4],[2,4],[3,4],[4,4],[6,4],[8,4],[0,6],[1,6],[2,6],[4,6],[6,6],[7,6],[8,6],[0,7],[2,7],[4,7],[6,7],[8,7],[0,8],[1,8],[2,8],[4,8],[6,8],[7,8],[8,8]].map(([x,y],i) => (
                <rect key={i} x={x} y={y} width={1} height={1} fill="#040806" />
              ))}
            </svg>
          </div>
        </div>
        <div style={{ margin: '8px 12px 0', textAlign: 'center' }}>
          <div style={{ fontSize: 8, fontWeight: 800, color: 'rgba(255,255,255,0.5)', letterSpacing: 0.4, textTransform: 'uppercase' }}>Reçu de Fatou S.</div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 20, fontWeight: 800, color: '#fff', letterSpacing: -0.5, marginTop: 2 }}>+15 000</div>
        </div>
        <div style={{ position: 'absolute', bottom: 12, left: 12, right: 12, padding: '7px 0', borderRadius: 10, background: `linear-gradient(135deg, ${lime}, #86efac)`, textAlign: 'center', fontSize: 9, fontWeight: 800, color: '#06231a' }}>
          Nouveau scan
        </div>
      </div>
      {/* Scanner brackets */}
      <div style={{ position: 'absolute', top: 60, right: 12, width: 88, height: 88, transform: 'rotate(6deg)' }}>
        {[
          { top: 0, left: 0, borderTop: `3px solid ${lime}`, borderLeft: `3px solid ${lime}`, borderRadius: '10px 0 0 0' },
          { top: 0, right: 0, borderTop: `3px solid ${lime}`, borderRight: `3px solid ${lime}`, borderRadius: '0 10px 0 0' },
          { bottom: 0, left: 0, borderBottom: `3px solid ${lime}`, borderLeft: `3px solid ${lime}`, borderRadius: '0 0 0 10px' },
          { bottom: 0, right: 0, borderBottom: `3px solid ${lime}`, borderRight: `3px solid ${lime}`, borderRadius: '0 0 10px 0' },
        ].map((s, i) => (
          <div key={i} style={{ position: 'absolute', width: 20, height: 20, boxShadow: `0 0 10px ${lime}55`, ...s }} />
        ))}
        <div style={{ position: 'absolute', left: 4, right: 4, top: '50%', height: 2, background: `linear-gradient(90deg, transparent, ${lime}, transparent)` }} />
      </div>
      {/* Floating chip */}
      <div style={{
        position: 'absolute', bottom: 56, left: 0, padding: '7px 11px', borderRadius: 12,
        background: 'rgba(20,35,28,0.92)', border: `1px solid ${lime}44`,
        backdropFilter: 'blur(8px)', transform: 'rotate(-3deg)',
        display: 'flex', alignItems: 'center', gap: 7,
      }}>
        <div style={{ width: 24, height: 24, borderRadius: 7, background: `${lime}22`, color: lime, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="m5 13 5 5L20 7" /></svg>
        </div>
        <div>
          <div style={{ fontSize: 10, fontWeight: 800, color: '#fff' }}>Paiement reçu</div>
          <div style={{ fontSize: 8, color: lime, fontWeight: 700, fontFamily: 'JetBrains Mono, monospace' }}>+ 15 000 XOF</div>
        </div>
      </div>
    </div>
  );
}

/* ── Illustration 2 — Boutique ──────────────────────── */
function IlluBoutique() {
  return (
    <div style={{ position: 'relative', width: 340, height: 340 }}>
      <div style={{
        position: 'absolute', top: 30, left: 60, width: 220, height: 220, borderRadius: '50%',
        background: `radial-gradient(circle, ${lime}44 0%, transparent 65%)`, filter: 'blur(10px)',
      }} />
      {/* Background cards */}
      <div style={{
        position: 'absolute', top: 40, left: 10, width: 120, height: 158,
        borderRadius: 16, transform: 'rotate(-12deg)',
        background: 'linear-gradient(135deg, #1a3a28, #06120c)',
        border: '1px solid rgba(255,255,255,0.06)', opacity: 0.8, overflow: 'hidden',
      }}>
        <div style={{ height: 90, background: 'linear-gradient(135deg, rgba(96,165,250,0.4), rgba(167,139,250,0.3))' }} />
        <div style={{ padding: '7px 9px' }}>
          <div style={{ fontSize: 8, fontWeight: 800, color: '#fff' }}>Foulard satin</div>
          <div style={{ fontSize: 10, fontWeight: 800, color: lime, marginTop: 2, fontFamily: 'JetBrains Mono, monospace' }}>8 500</div>
        </div>
      </div>
      <div style={{
        position: 'absolute', top: 28, right: 12, width: 140, height: 185,
        borderRadius: 18, transform: 'rotate(10deg)',
        background: 'linear-gradient(135deg, #2a5b3e, #0e3a25)',
        border: '1px solid rgba(255,255,255,0.10)', overflow: 'hidden',
      }}>
        <div style={{ height: 100, background: 'linear-gradient(135deg, rgba(251,146,60,0.4), rgba(245,208,74,0.2))', position: 'relative' }}>
          <span style={{ position: 'absolute', top: 5, left: 5, padding: '2px 6px', borderRadius: 999, background: gold, color: '#1a1308', fontSize: 7, fontWeight: 800 }}>Hot</span>
        </div>
        <div style={{ padding: '8px 10px' }}>
          <div style={{ fontSize: 9, fontWeight: 800, color: '#fff' }}>Boubou femme</div>
          <div style={{ fontSize: 11, fontWeight: 800, color: lime, marginTop: 3, fontFamily: 'JetBrains Mono, monospace' }}>32 000</div>
          <div style={{ marginTop: 4, display: 'flex', alignItems: 'center', gap: 3 }}>
            <span style={{ color: gold, fontSize: 8 }}>★</span>
            <span style={{ fontSize: 8, fontWeight: 700, color: 'rgba(255,255,255,0.6)' }}>4,9 · 28 vendus</span>
          </div>
        </div>
      </div>
      {/* Main storefront */}
      <div style={{
        position: 'absolute', top: 95, left: '50%', transform: 'translateX(-50%) rotate(-2deg)',
        width: 224, height: 168, borderRadius: 20,
        background: '#06120c', border: `1px solid ${lime}44`,
        boxShadow: `0 30px 60px rgba(0,0,0,0.7)`,
        padding: 13, overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 50, background: 'linear-gradient(135deg, #1f5b3b, #06241a)' }} />
        <div style={{ position: 'relative', marginTop: 28, display: 'flex', alignItems: 'flex-end', gap: 9 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: `linear-gradient(135deg, ${lime}, #86efac)`, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800, border: '2px solid #06120c', boxShadow: `0 4px 10px ${lime}44` }}>MD</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 11, fontWeight: 800, color: '#fff' }}>Maison Diallo</span>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth="3" strokeLinecap="round"><path d="m9 12 2 2 4-4M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" /></svg>
            </div>
            <div style={{ fontSize: 7, color: 'rgba(255,255,255,0.5)', fontWeight: 700, fontFamily: 'JetBrains Mono, monospace' }}>eyespay.me/maison-diallo</div>
          </div>
        </div>
        <div style={{ marginTop: 10, display: 'flex', gap: 5 }}>
          {[{ v: '4,8★', c: gold }, { v: '128 avis', c: 'rgba(255,255,255,0.8)' }, { v: '12 prod.', c: lime }].map((t, i) => (
            <span key={i} style={{ padding: '2px 7px', borderRadius: 999, fontSize: 7, fontWeight: 800, background: 'rgba(255,255,255,0.06)', color: t.c, border: '1px solid rgba(255,255,255,0.07)', fontFamily: 'JetBrains Mono, monospace' }}>{t.v}</span>
          ))}
        </div>
        <div style={{ position: 'absolute', bottom: 10, right: 10, display: 'flex', alignItems: 'center', gap: 4, padding: '2px 7px 2px 5px', borderRadius: 999, background: `${lime}22`, border: `1px solid ${lime}44` }}>
          <span style={{ width: 5, height: 5, borderRadius: 999, background: lime }} />
          <span style={{ fontSize: 7, fontWeight: 800, color: lime, textTransform: 'uppercase', letterSpacing: 0.4 }}>Ouvert</span>
        </div>
      </div>
      {/* Floating review */}
      <div style={{ position: 'absolute', bottom: 60, left: 0, width: 155, padding: 9, borderRadius: 12, background: 'rgba(20,35,28,0.92)', border: '1px solid rgba(255,255,255,0.1)', transform: 'rotate(-4deg)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <div style={{ width: 20, height: 20, borderRadius: '50%', background: '#fb923c', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 9, fontWeight: 800 }}>F</div>
          <div>
            <div style={{ fontSize: 8, fontWeight: 800, color: '#fff' }}>Fatou S.</div>
            <div style={{ display: 'flex', gap: 1, color: gold, fontSize: 7 }}>★★★★★</div>
          </div>
        </div>
        <div style={{ marginTop: 5, fontSize: 8, color: 'rgba(255,255,255,0.7)', lineHeight: 1.4 }}>"Magnifique boubou !"</div>
      </div>
    </div>
  );
}

/* ── Illustration 3 — Stats ─────────────────────────── */
function IlluStats() {
  const bars = [28, 42, 36, 60, 50, 72, 88];
  return (
    <div style={{ position: 'relative', width: 340, height: 340 }}>
      <div style={{
        position: 'absolute', top: 60, left: 60, width: 220, height: 220, borderRadius: '50%',
        background: `radial-gradient(circle, ${lime}44 0%, transparent 65%)`, filter: 'blur(10px)',
      }} />
      {/* Chart card */}
      <div style={{
        position: 'absolute', top: 50, left: '50%', transform: 'translateX(-50%) rotate(-2deg)',
        width: 265, height: 188, borderRadius: 20, padding: 13,
        background: 'rgba(20,35,28,0.85)', border: `1px solid ${lime}33`,
        backdropFilter: 'blur(12px)', boxShadow: '0 30px 60px rgba(0,0,0,0.7)', overflow: 'hidden',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 7, fontWeight: 800, color: 'rgba(255,255,255,0.5)', letterSpacing: 0.5, textTransform: 'uppercase' }}>CA · 7 jours</div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 20, fontWeight: 800, color: '#fff', letterSpacing: -0.5, marginTop: 3, whiteSpace: 'nowrap' }}>
              984 200 <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.45)', fontFamily: 'Inter, sans-serif' }}>XOF</span>
            </div>
          </div>
          <span style={{ padding: '2px 7px', borderRadius: 999, background: `${lime}22`, color: lime, fontSize: 8, fontWeight: 800 }}>↗ +18%</span>
        </div>
        <div style={{ position: 'relative', marginTop: 12, height: 96 }}>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', gap: 4 }}>
            {bars.map((h, i) => (
              <div key={i} style={{
                flex: 1, height: (h / 88) * 96, borderRadius: '5px 5px 2px 2px',
                background: i === 6 ? `linear-gradient(180deg, ${lime}, #86efac)` : 'rgba(74,222,128,0.22)',
                boxShadow: i === 6 ? `0 0 14px ${lime}77` : 'none',
              }} />
            ))}
          </div>
          <svg width="100%" height="96" viewBox="0 0 238 96" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            <path d="M17,75 L51,60 L85,65 L119,42 L153,52 L187,28 L221,18"
              fill="none" stroke={lime} strokeWidth="1.8" strokeLinecap="round"
              style={{ filter: `drop-shadow(0 0 5px ${lime}88)` }} />
            <circle cx="221" cy="18" r="3.5" fill={lime} style={{ filter: `drop-shadow(0 0 7px ${lime})` }} />
          </svg>
        </div>
        <div style={{ marginTop: 5, display: 'flex', justifyContent: 'space-between', fontSize: 7, color: 'rgba(255,255,255,0.35)', fontWeight: 700 }}>
          {['L','M','M','J','V','S','D'].map((d, i) => <span key={i}>{d}</span>)}
        </div>
      </div>
      {/* Floating KPIs */}
      <div style={{ position: 'absolute', top: 14, left: 4, padding: 9, borderRadius: 12, background: 'rgba(20,35,28,0.92)', border: `1px solid ${lime}44`, transform: 'rotate(-5deg)', backdropFilter: 'blur(8px)' }}>
        <div style={{ fontSize: 7, fontWeight: 800, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: 0.4 }}>CA jour</div>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 17, fontWeight: 800, color: '#fff', letterSpacing: -0.5 }}>142 850</div>
        <div style={{ fontSize: 7, fontWeight: 800, color: lime }}>↗ +15,2%</div>
      </div>
      <div style={{ position: 'absolute', top: 10, right: 4, padding: 9, borderRadius: 12, background: 'rgba(96,165,250,0.14)', border: `1px solid ${blue}44`, transform: 'rotate(4deg)', backdropFilter: 'blur(8px)' }}>
        <div style={{ fontSize: 7, fontWeight: 800, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: 0.4 }}>Ventes</div>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 17, fontWeight: 800, color: '#fff', letterSpacing: -0.5 }}>156</div>
        <div style={{ fontSize: 7, fontWeight: 800, color: blue }}>+8 cette sem.</div>
      </div>
      <div style={{ position: 'absolute', bottom: 50, left: 0, padding: '7px 10px', borderRadius: 12, background: 'rgba(245,208,74,0.15)', border: `1px solid ${gold}44`, transform: 'rotate(-4deg)' }}>
        <div style={{ fontSize: 7, fontWeight: 800, color: gold, textTransform: 'uppercase', letterSpacing: 0.4 }}>Panier moy.</div>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 800, color: '#fff', marginTop: 1 }}>6 312</div>
      </div>
    </div>
  );
}

/* ── Main slide component ────────────────────────────── */
const SLIDES = [
  {
    kicker: 'Encaissement', tag: 'Live', tagText: "23 paiements reçus aujourd'hui",
    title: 'Encaisse en un scan.',
    sub: "QR, lien ou NFC — le client paie en un geste. Pas d'espèces à compter. L'argent tombe direct dans ta caisse EyesPay.",
    illustration: <IlluScan />,
  },
  {
    kicker: 'Vitrine', tag: 'Pro', tagText: 'Lien partageable WhatsApp · SMS · TikTok',
    title: 'Ta boutique partout.',
    sub: "Une vitrine en ligne avec ton logo, ton catalogue et tes avis. Partage le lien — tes clients commandent et payent sans bouger.",
    illustration: <IlluBoutique />,
  },
  {
    kicker: 'Pilotage', tag: 'Stats', tagText: 'CA, panier moyen, top produits — en direct',
    title: 'Pilote ton business.',
    sub: "Suis ton chiffre, tes meilleurs produits et tes clients fidèles. Retire vers Mobile Money ou ta banque quand tu veux.",
    illustration: <IlluStats />,
  },
];

export default function Onboarding() {
  const navigate = useNavigate();
  const { step } = useParams<{ step: string }>();
  const idx = Math.max(0, Math.min(parseInt(step || '1') - 1, 2));
  const slide = SLIDES[idx];
  const total = SLIDES.length;
  const isLast = idx === total - 1;

  const goNext = () => isLast ? navigate('/welcome') : navigate(`/onboarding/${idx + 2}`);
  const skip = () => navigate('/welcome');

  const circleLen = 2 * Math.PI * 27;
  const progress = circleLen * ((idx + 1) / total);

  return (
    <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <StageBg />

      {/* Top bar */}
      <div style={{
        position: 'relative', zIndex: 2, flexShrink: 0,
        paddingTop: 'calc(12px + env(safe-area-inset-top))',
        paddingLeft: 22, paddingRight: 22, paddingBottom: 0,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <Wordmark />
        <button onClick={skip} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 12, fontWeight: 800, color: 'rgba(255,255,255,0.5)' }}>
          Passer
        </button>
      </div>

      {/* Proof chip */}
      <div style={{ position: 'relative', zIndex: 2, flexShrink: 0, padding: '12px 22px 0' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '5px 12px 5px 6px', borderRadius: 999,
          background: 'rgba(20,35,28,0.65)', border: `1px solid ${lime}44`,
          backdropFilter: 'blur(10px)',
        }}>
          <span style={{ padding: '2px 7px', borderRadius: 999, background: lime, color: '#06231a', fontSize: 8, fontWeight: 900, letterSpacing: 0.4, textTransform: 'uppercase' }}>{slide.tag}</span>
          <span style={{ fontSize: 10, fontWeight: 700, color: '#fff' }}>{slide.tagText}</span>
        </div>
      </div>

      {/* Illustration — prend tout l'espace restant entre le chip et le panel */}
      <div style={{
        position: 'relative', zIndex: 1, flex: 1,
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        overflow: 'hidden',
        pointerEvents: 'none',
      }}>
        {slide.illustration}
      </div>

      {/* Bottom panel */}
      <div style={{
        position: 'relative', zIndex: 2, flexShrink: 0,
        paddingTop: 28, paddingLeft: 26, paddingRight: 26,
        paddingBottom: 'calc(40px + env(safe-area-inset-bottom))',
        background: 'linear-gradient(180deg, transparent 0%, rgba(4,8,6,0.94) 28%, #040806 65%)',
      }}>
        {/* Number + line + kicker */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 800, color: lime, letterSpacing: 1.5, textTransform: 'uppercase' }}>
            {String(idx + 1).padStart(2, '0')} · {String(total).padStart(2, '0')}
          </span>
          <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
          <span style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.45)', letterSpacing: 0.8, textTransform: 'uppercase' }}>{slide.kicker}</span>
        </div>

        <h1 style={{ margin: 0, fontSize: 30, fontWeight: 800, color: '#fff', letterSpacing: -1, lineHeight: 1.1 }}>{slide.title}</h1>
        <p style={{ margin: '10px 0 0', fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.62)', lineHeight: 1.55 }}>{slide.sub}</p>

        {/* Dots + circular CTA */}
        <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            {[...Array(total)].map((_, i) => (
              <div key={i} style={{
                height: 4, borderRadius: 999,
                width: i === idx ? 24 : 6,
                background: i === idx ? lime : 'rgba(255,255,255,0.18)',
                boxShadow: i === idx ? `0 0 10px ${lime}` : 'none',
                transition: 'width 0.3s',
              }} />
            ))}
          </div>

          <button onClick={goNext} style={{ position: 'relative', width: 60, height: 60, background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
            <svg width="60" height="60" viewBox="0 0 60 60" style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}>
              <circle cx="30" cy="30" r="27" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="3" />
              <circle cx="30" cy="30" r="27" fill="none" stroke={lime} strokeWidth="3"
                strokeDasharray={`${progress} ${circleLen}`} strokeLinecap="round"
                style={{ filter: `drop-shadow(0 0 8px ${lime}88)` }} />
            </svg>
            <div style={{
              position: 'absolute', inset: 7, borderRadius: '50%',
              background: `linear-gradient(135deg, ${lime}, #86efac)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 8px 20px ${lime}66`,
            }}>
              {isLast ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#06231a" strokeWidth="2.6" strokeLinecap="round"><path d="m5 13 5 5L20 7" /></svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#06231a" strokeWidth="2.6" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              )}
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
