// Eyespay Pro — Coffres (V2 réinventé)
// L'ancienne page "Cash Drawer" devient un coffre-fort de portefeuilles :
// 5 cartes empilées en 3D, chacune avec son propre matériau, sa raison
// d'être (caisse, réserve, tontine, impôts, fournisseurs).
//
// Interaction : tap une carte → les cartes au-dessus se SOULÈVENT comme
// des fenêtres qui s'ouvrent et restent perchées en haut. La carte tapée
// vient prendre la place du dessus. Tap une carte perchée → elle
// redescend dans la pile et tout ce qui était entre elle et le sommet
// reperche.
//
// Inspirations : Apple Wallet (stack), Revolut Pockets, cartes Amex
// Centurion, cartes métal Curve — reposé dans la langue Eyespay
// (forêt + lime, Inter + JetBrains Mono, glass sombre).

// ─── Card materials ─────────────────────────────────────────
const COFFRE_MAT = {
  lime: {
    grad: 'linear-gradient(140deg, #d9f99d 0%, #a3e635 28%, #4ade80 60%, #16a34a 100%)',
    ink: '#06231a',
    sub: 'rgba(6,35,26,0.62)',
    edge: 'rgba(255,255,255,0.55)',
    sheen: 'radial-gradient(120% 80% at 100% 0%, rgba(255,255,255,0.42), transparent 55%)',
    chip: 'linear-gradient(135deg, #fde68a 0%, #f59e0b 55%, #b45309 100%)',
    chipDot: 'rgba(0,0,0,0.22)',
    halo: '#a3e63566',
  },
  forest: {
    grad: 'linear-gradient(140deg, #1b5a3c 0%, #0f4736 35%, #06241a 80%, #031711 100%)',
    ink: '#ecfccb',
    sub: 'rgba(236,252,203,0.55)',
    edge: 'rgba(163,230,53,0.38)',
    sheen: 'radial-gradient(120% 80% at 100% 0%, rgba(163,230,53,0.22), transparent 60%)',
    chip: 'linear-gradient(135deg, #fde68a 0%, #d97706 100%)',
    chipDot: 'rgba(0,0,0,0.35)',
    halo: '#0e3a2566',
  },
  rose: {
    grad: 'linear-gradient(140deg, #fda4af 0%, #fb7185 35%, #be123c 100%)',
    ink: '#1a0307',
    sub: 'rgba(26,3,7,0.6)',
    edge: 'rgba(255,255,255,0.5)',
    sheen: 'radial-gradient(120% 80% at 100% 0%, rgba(255,255,255,0.4), transparent 55%)',
    chip: 'linear-gradient(135deg, #fef3c7 0%, #f59e0b 100%)',
    chipDot: 'rgba(0,0,0,0.25)',
    halo: '#fb718566',
  },
  slate: {
    grad: 'linear-gradient(140deg, #475569 0%, #334155 40%, #0f172a 100%)',
    ink: '#e2e8f0',
    sub: 'rgba(226,232,240,0.55)',
    edge: 'rgba(255,255,255,0.35)',
    sheen: 'radial-gradient(120% 80% at 100% 0%, rgba(255,255,255,0.18), transparent 60%)',
    chip: 'linear-gradient(135deg, #cbd5e1 0%, #64748b 100%)',
    chipDot: 'rgba(0,0,0,0.4)',
    halo: '#33415566',
  },
  blue: {
    grad: 'linear-gradient(140deg, #93c5fd 0%, #3b82f6 45%, #1e3a8a 100%)',
    ink: '#0b1736',
    sub: 'rgba(11,23,54,0.62)',
    edge: 'rgba(255,255,255,0.5)',
    sheen: 'radial-gradient(120% 80% at 100% 0%, rgba(255,255,255,0.35), transparent 55%)',
    chip: 'linear-gradient(135deg, #fde68a 0%, #d97706 100%)',
    chipDot: 'rgba(0,0,0,0.28)',
    halo: '#3b82f666',
  },
};

// ─── CoffreCard — la carte physique ────────────────────────
// 354 × 218 — ratio carte de crédit légèrement plus haut.
// La SPINE (30 px en haut) reste toujours visible : nom + montant.
// C'est ce qui dépasse quand la carte est perchée au-dessus de la pile.
function CoffreCard({ wallet }) {
  const m = COFFRE_MAT[wallet.kind];
  const W = 354, H = 218;
  return (
    <div style={{
      width: W, height: H, borderRadius: 22,
      position: 'relative', overflow: 'hidden',
      background: m.grad,
      color: m.ink,
      boxShadow: `
        0 30px 60px -10px rgba(0,0,0,0.7),
        0 12px 24px -8px rgba(0,0,0,0.5),
        inset 0 1px 0 ${m.edge},
        inset 0 -1px 0 rgba(0,0,0,0.18),
        inset 1px 0 0 rgba(255,255,255,0.08),
        inset -1px 0 0 rgba(0,0,0,0.12)
      `,
    }}>
      {/* Reflet supérieur droit */}
      <div style={{ position: 'absolute', inset: 0, background: m.sheen, pointerEvents: 'none' }} />

      {/* Guilloché */}
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}
        style={{ position: 'absolute', inset: 0, opacity: 0.13, pointerEvents: 'none' }}>
        {[...Array(9)].map((_, i) => {
          const y = 36 + i * 24;
          return (
            <path key={i}
              d={`M -20 ${y} Q 60 ${y - 10} 140 ${y} T 300 ${y} T 460 ${y}`}
              fill="none" stroke={m.ink} strokeWidth="0.75" />
          );
        })}
      </svg>

      {/* ─── SPINE — visible même quand perchée ─── */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 30,
        padding: '0 16px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: `linear-gradient(180deg, ${m.ink}1a 0%, ${m.ink}05 60%, transparent 100%)`,
        borderBottom: `1px solid ${m.edge}`,
        backdropFilter: 'blur(2px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
          <span style={{
            width: 16, height: 16, borderRadius: 5,
            background: `${m.ink}1f`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            opacity: 0.95,
          }}>{wallet.icon}</span>
          <span style={{
            fontSize: 11.5, fontWeight: 800, letterSpacing: -0.15,
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
          }}>{wallet.name}</span>
        </div>
        <span style={{
          fontSize: 11, fontWeight: 800, fontFamily: 'JetBrains Mono, monospace',
          letterSpacing: -0.2, marginLeft: 8, whiteSpace: 'nowrap',
        }}>{fmt(wallet.amount)}</span>
      </div>

      {/* Chip + Tag */}
      <div style={{
        position: 'absolute', top: 46, left: 18, right: 18,
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
      }}>
        <div style={{
          width: 42, height: 32, borderRadius: 7,
          background: m.chip,
          position: 'relative',
          boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.25), 0 1px 0 rgba(255,255,255,0.4)',
        }}>
          <div style={{
            position: 'absolute', inset: 5,
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: 'repeat(3, 1fr)',
            gap: 1.5,
          }}>
            {[...Array(9)].map((_, i) => (
              <div key={i} style={{ background: m.chipDot, borderRadius: 1 }} />
            ))}
          </div>
          <div style={{
            position: 'absolute', left: '50%', top: 5, bottom: 5, width: 1,
            background: 'rgba(0,0,0,0.18)',
          }} />
        </div>

        <div style={{
          padding: '5px 9px', borderRadius: 999,
          background: `${m.ink}1a`,
          border: `1px solid ${m.edge}`,
          color: m.ink,
          fontSize: 9, fontWeight: 800, letterSpacing: 0.6, textTransform: 'uppercase',
          backdropFilter: 'blur(2px)',
        }}>{wallet.tag}</div>
      </div>

      {/* Micro-print */}
      <div style={{
        position: 'absolute', top: 92, left: 22,
        fontSize: 8, fontWeight: 800, letterSpacing: 3,
        color: m.ink, opacity: 0.45, textTransform: 'uppercase',
        fontFamily: 'JetBrains Mono, monospace',
      }}>Eyespay · Pro</div>

      {/* Bas — sous-titre + balance massif */}
      <div style={{ position: 'absolute', bottom: 16, left: 22, right: 22 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: m.sub, lineHeight: 1.2 }}>
          {wallet.sub}
        </div>
        <div style={{
          marginTop: 6, display: 'flex', alignItems: 'baseline', gap: 6,
          fontFamily: 'JetBrains Mono, monospace', fontWeight: 700,
        }}>
          <span style={{ fontSize: 28, letterSpacing: -0.8, color: m.ink }}>
            {fmt(wallet.amount)}
          </span>
          <span style={{ fontSize: 10, fontWeight: 700, color: m.sub, fontFamily: 'Inter' }}>XOF</span>
        </div>
      </div>

      {/* Bande holo bas */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0, height: 3,
        background: `linear-gradient(90deg, transparent 0%, ${m.edge} 30%, ${m.edge} 70%, transparent 100%)`,
        pointerEvents: 'none',
      }} />
    </div>
  );
}

// ─── 3D Stack interactif ────────────────────────────────────
// 2 zones :
//   - PERCHOIR (haut) — cartes "soulevées comme une fenêtre", on ne voit
//     que la SPINE (30 px) ; idx 0 .. activeIdx-1.
//   - PILE (bas) — cartes encore au coffre ; idx activeIdx .. N-1.
//     Le sommet de la pile = activeIdx, plein cadre. Les suivantes
//     peek de 46 px avec scale décroissant.
//
// Tap dans la PILE → la pile montante : tout ce qui était au-dessus
//   monte au perchoir, la carte tapée devient le nouveau sommet.
// Tap au PERCHOIR → la pile descendante : la carte tapée redescend au
//   sommet de la pile, et les cartes intermédiaires reperchent.
function CoffreStack({ wallets, activeIdx, onSelect }) {
  const N = wallets.length;
  const PARK_PEEK = 30;     // = hauteur de la spine, peek serré au perchoir
  const STACK_PEEK = 46;    // chaque carte sous l'active peek de 46 px
  const SCALE_STEP = 0.035;
  const CARD_H = 218;
  const PARK_GAP = 14;      // espace entre perchoir et pile

  // Le perchoir occupe (activeIdx * PARK_PEEK) en haut.
  // Le sommet de la pile commence juste en dessous.
  const parkedHeight = activeIdx * PARK_PEEK;
  const stackTopY = parkedHeight + (activeIdx > 0 ? PARK_GAP : 0);
  // Hauteur totale du conteneur (toujours assez pour le cas le pire)
  const containerH = Math.max(
    PARK_GAP + CARD_H + (N - 1) * STACK_PEEK + 20,
    stackTopY + CARD_H + (N - activeIdx - 1) * STACK_PEEK + 20
  );

  return (
    <div style={{
      width: 354, height: containerH, margin: '0 auto',
      position: 'relative',
      perspective: '1600px', perspectiveOrigin: '50% 0%',
      transformStyle: 'preserve-3d',
      transition: 'height 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
    }}>
      {/* Sol — ombre douce sous la pile */}
      <div style={{
        position: 'absolute', left: '8%', right: '8%', bottom: 0, height: 24,
        background: 'radial-gradient(60% 100% at 50% 50%, rgba(0,0,0,0.7), transparent 78%)',
        filter: 'blur(8px)', pointerEvents: 'none',
      }} />

      {/* Trait séparateur entre perchoir et pile (visible quand qqch est perché) */}
      {activeIdx > 0 && (
        <div style={{
          position: 'absolute', left: 24, right: 24,
          top: parkedHeight + PARK_GAP / 2 - 0.5,
          height: 1, background: 'rgba(255,255,255,0.05)',
          pointerEvents: 'none',
          transition: 'top 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s',
        }} />
      )}

      {wallets.map((w, idx) => {
        const isParked = idx < activeIdx;
        const isActive = idx === activeIdx;

        let y, scale, rotateX, zIndex, brightness, dim;
        if (isParked) {
          // Au perchoir — empilé serré, juste la spine visible
          y = idx * PARK_PEEK;
          scale = 0.97 - (activeIdx - idx - 1) * 0.005;
          rotateX = 0;
          zIndex = 200 + idx;        // les plus hautes au-dessus
          brightness = 1 - (activeIdx - idx - 1) * 0.04;
          dim = false;
        } else {
          // Dans la pile — la 1ère en haut, peek pour les suivantes
          const order = idx - activeIdx;
          y = stackTopY + order * STACK_PEEK;
          scale = 1 - order * SCALE_STEP;
          rotateX = order === 0 ? 4 : 6 + order * 0.8;
          zIndex = 100 - order;
          brightness = 1 - order * 0.05;
          dim = order > 0;
        }

        // Délai : quand on monte (tap dans la pile), faire partir
        // l'ancienne top d'abord, puis nouveau top arrive.
        // Comme React rerender simultané : on délaie les cartes qui
        // restent dans la pile, perchoir = sans délai.
        const delay = isParked ? 0 : (isActive ? 80 : 40);

        return (
          <div key={w.id}
            onClick={() => onSelect && onSelect(idx)}
            style={{
              position: 'absolute', top: 0, left: 0, right: 0,
              display: 'flex', justifyContent: 'center',
              transform: `translateY(${y}px) scale(${scale}) rotateX(${rotateX}deg)`,
              transformOrigin: 'top center',
              transition: `transform 0.62s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms,
                           filter 0.5s ease-out ${delay}ms`,
              zIndex,
              filter: `brightness(${brightness}) saturate(${dim ? 0.9 : 1})`,
              cursor: 'pointer',
              willChange: 'transform',
            }}>
            {/* Halo sous la carte active uniquement */}
            {isActive && (
              <div style={{
                position: 'absolute', top: 60, left: '50%', transform: 'translateX(-50%)',
                width: 320, height: 180, borderRadius: 200,
                background: `radial-gradient(60% 60% at 50% 50%, ${COFFRE_MAT[w.kind].halo}, transparent 70%)`,
                filter: 'blur(28px)', pointerEvents: 'none', zIndex: -1,
                animation: 'coffreHalo 2.4s ease-in-out infinite alternate',
              }} />
            )}
            <CoffreCard wallet={w} />
          </div>
        );
      })}

      <style>{`
        @keyframes coffreHalo {
          from { opacity: 0.7; transform: translateX(-50%) scale(1); }
          to   { opacity: 1.0; transform: translateX(-50%) scale(1.05); }
        }
      `}</style>
    </div>
  );
}

// ─── Recent movement row ────────────────────────────────────
function MoveRow({ from, to, label, amount, when, kindFrom, kindTo }) {
  const matFrom = COFFRE_MAT[kindFrom];
  const matTo = COFFRE_MAT[kindTo];
  return (
    <div style={{
      padding: '12px 14px', borderRadius: 14,
      background: 'rgba(255,255,255,0.035)',
      border: '1px solid rgba(255,255,255,0.05)',
      display: 'flex', alignItems: 'center', gap: 12,
    }}>
      <div style={{ position: 'relative', width: 38, height: 30 }}>
        <div style={{
          position: 'absolute', left: 0, top: 0, width: 22, height: 22, borderRadius: 7,
          background: matFrom.grad,
          boxShadow: '0 4px 10px rgba(0,0,0,0.4)',
          border: '1px solid rgba(255,255,255,0.12)',
        }} />
        <div style={{
          position: 'absolute', right: 0, bottom: 0, width: 22, height: 22, borderRadius: 7,
          background: matTo.grad,
          boxShadow: '0 4px 10px rgba(0,0,0,0.4)',
          border: '1px solid rgba(255,255,255,0.12)',
        }} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12, fontWeight: 800, color: '#fff', letterSpacing: -0.1 }}>
          {label}
        </div>
        <div style={{
          fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 2,
          display: 'flex', alignItems: 'center', gap: 6,
        }}>
          <span>{from}</span>
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
          <span>{to}</span>
          <span style={{ opacity: 0.5 }}>·</span>
          <span>{when}</span>
        </div>
      </div>
      <div style={{
        fontSize: 13, fontWeight: 800, fontFamily: 'JetBrains Mono', color: '#fff',
      }}>{fmt(amount)}</div>
    </div>
  );
}

// =================================================================
// V2 (réinventé) · COFFRES — la page principale
// =================================================================
function DashCoffres() {
  const accent = EYESPAY.greenLime;

  const wallets = [
    {
      id: 'caisse', kind: 'lime',
      name: 'Caisse principale', sub: 'Disponible · Mouvement libre',
      tag: 'Active', amount: 842500, icon: IP.cash,
    },
    {
      id: 'reserve', kind: 'forest',
      name: 'Réserve', sub: 'Sécurité · 30 jours sans toucher',
      tag: 'Verrou', amount: 1250000, icon: IP.bank,
    },
    {
      id: 'tontine', kind: 'rose',
      name: 'Tontine du marché', sub: '8 membres · Tour 4 / 8',
      tag: 'Tontine', amount: 320000, icon: IP.users,
    },
    {
      id: 'impots', kind: 'slate',
      name: 'Impôts & charges', sub: 'Provision auto · 12% du CA',
      tag: 'Auto', amount: 124000, icon: IP.receipt,
    },
    {
      id: 'fourn', kind: 'blue',
      name: 'Fournisseurs', sub: 'À régler avant le 25 juin',
      tag: 'Sortie', amount: 285000, icon: IP.bag,
    },
  ];
  const total = wallets.reduce((a, w) => a + w.amount, 0);

  const [activeIdx, setActiveIdx] = React.useState(0);
  const active = wallets[activeIdx];

  return (
    <Scroller bg="#040806">
      {/* Bloom vertical derrière le stack */}
      <div style={{
        position: 'absolute', top: 200, left: '50%', transform: 'translateX(-50%)',
        width: 460, height: 460, borderRadius: '50%',
        background: `radial-gradient(circle, ${accent}1a 0%, transparent 60%)`,
        filter: 'blur(40px)', pointerEvents: 'none', zIndex: 0,
      }} />

      <ProStatusBar />

      {/* Header */}
      <div style={{
        padding: '4px 18px 6px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'relative', zIndex: 2,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 11,
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
          }}>{IP.back}</div>
          <div>
            <div style={{
              fontSize: 9, fontWeight: 800, color: EYESPAY.textMuted,
              letterSpacing: 1.2, textTransform: 'uppercase',
            }}>Maison Diallo</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', letterSpacing: -0.3, marginTop: 1 }}>
              Coffres
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 11,
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
          }}>{IP.eye}</div>
          <div style={{
            width: 34, height: 34, borderRadius: 11,
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
          }}>{IP.more}</div>
        </div>
      </div>

      {/* Capital total */}
      <div style={{ padding: '14px 22px 0', position: 'relative', zIndex: 2 }}>
        <div style={{
          fontSize: 10, fontWeight: 800, color: EYESPAY.textMuted,
          letterSpacing: 1.4, textTransform: 'uppercase',
        }}>Capital · {wallets.length} coffres</div>
        <div style={{
          marginTop: 6, fontFamily: 'JetBrains Mono, monospace', fontWeight: 700,
          fontSize: 44, lineHeight: 1, color: '#fff', letterSpacing: -2,
          display: 'flex', alignItems: 'baseline', gap: 8, whiteSpace: 'nowrap',
        }}>
          <span>{fmt(total)}</span>
          <span style={{ fontSize: 13, color: EYESPAY.textMuted, fontFamily: 'Inter', fontWeight: 600 }}>XOF</span>
        </div>
        <div style={{ marginTop: 6, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            fontSize: 11, fontWeight: 800, color: accent,
            background: `${accent}1a`, padding: '3px 8px', borderRadius: 999,
          }}>↗ +8,4%</span>
          <span style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600 }}>
            +218&thinsp;500 cette semaine
          </span>
        </div>

        {/* Barre de répartition par matériau — la part sélectionnée s'agrandit */}
        <div style={{ marginTop: 14, display: 'flex', gap: 3, height: 5, borderRadius: 999, overflow: 'hidden' }}>
          {wallets.map((w, i) => (
            <div key={w.id}
              onClick={() => setActiveIdx(i)}
              style={{
                flex: w.amount,
                background: COFFRE_MAT[w.kind].grad,
                cursor: 'pointer',
                transform: i === activeIdx ? 'scaleY(1.6)' : 'scaleY(1)',
                transformOrigin: 'center',
                transition: 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
              }} />
          ))}
        </div>
        <div style={{
          marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: '6px 12px',
        }}>
          {wallets.map((w, i) => (
            <div key={w.id}
              onClick={() => setActiveIdx(i)}
              style={{
                display: 'flex', alignItems: 'center', gap: 5,
                cursor: 'pointer', opacity: i === activeIdx ? 1 : 0.7,
                transition: 'opacity 0.2s',
              }}>
              <span style={{
                width: 8, height: 8, borderRadius: 2.5,
                background: COFFRE_MAT[w.kind].grad,
                boxShadow: i === activeIdx ? `0 0 0 2px ${COFFRE_MAT[w.kind].halo}` : 'none',
                transition: 'box-shadow 0.3s',
              }} />
              <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.65)', fontWeight: 700 }}>
                {w.id === 'fourn' ? 'Fourn.' : w.name.split(' ')[0]}
              </span>
              <span style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600, fontFamily: 'JetBrains Mono' }}>
                {Math.round((w.amount / total) * 100)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 3D Wallet Stack — interactif */}
      <div style={{ marginTop: 26, position: 'relative', zIndex: 2 }}>
        <CoffreStack wallets={wallets} activeIdx={activeIdx} onSelect={setActiveIdx} />
      </div>

      {/* Indicateur d'interaction (hint, disparaît dès qu'on a interagi) */}
      <div style={{
        textAlign: 'center', marginTop: -4, padding: '0 22px',
        fontSize: 10, fontWeight: 700, color: EYESPAY.textMuted, letterSpacing: 0.3,
        opacity: activeIdx === 0 ? 0.7 : 0,
        transition: 'opacity 0.4s',
        position: 'relative', zIndex: 2,
      }}>
        Tape un coffre pour le faire glisser au sommet
      </div>

      {/* Actions */}
      <div style={{
        padding: '14px 22px 0', position: 'relative', zIndex: 2,
        display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', gap: 8,
      }}>
        <div style={{
          padding: '14px 16px', borderRadius: 18,
          background: EP_PRO.limeSweep, color: EP_PRO.ink,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          boxShadow: `0 14px 30px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.45)`,
        }}>
          <div>
            <div style={{
              fontSize: 9, fontWeight: 800, opacity: 0.65,
              textTransform: 'uppercase', letterSpacing: 0.8,
            }}>Mouvement</div>
            <div style={{ fontSize: 15, fontWeight: 800, marginTop: 1, letterSpacing: -0.2 }}>
              Transférer
            </div>
          </div>
          <div style={{
            width: 34, height: 34, borderRadius: 10,
            background: 'rgba(6,35,26,0.18)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{IP.swap}</div>
        </div>
        <div style={{
          padding: '14px 12px', borderRadius: 18,
          background: 'rgba(255,255,255,0.045)', border: '1px solid rgba(255,255,255,0.07)',
          color: '#fff',
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: 8,
            background: 'rgba(96,165,250,0.18)', color: EYESPAY.blue,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{IP.bank}</div>
          <div style={{ fontSize: 12, fontWeight: 800, marginTop: 8 }}>Verrouiller</div>
          <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 1 }}>
            Mettre de côté
          </div>
        </div>
        <div style={{
          padding: '14px 12px', borderRadius: 18,
          background: 'rgba(255,255,255,0.045)', border: '1px solid rgba(255,255,255,0.07)',
          color: '#fff',
        }}>
          <div style={{
            width: 28, height: 28, borderRadius: 8,
            background: 'rgba(250,204,21,0.18)', color: EYESPAY.yellow,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>{IP.plus}</div>
          <div style={{ fontSize: 12, fontWeight: 800, marginTop: 8 }}>Nouveau</div>
          <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 1 }}>
            Créer coffre
          </div>
        </div>
      </div>

      {/* Coffre en focus — dynamique selon activeIdx */}
      <div style={{ padding: '18px 22px 0', position: 'relative', zIndex: 2 }}>
        <div style={{
          padding: 14, borderRadius: 18,
          background: 'rgba(255,255,255,0.035)',
          border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', gap: 12,
          transition: 'background 0.3s',
        }}>
          <div style={{
            width: 38, height: 38, borderRadius: 11,
            background: COFFRE_MAT[active.kind].grad,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: COFFRE_MAT[active.kind].ink,
            boxShadow: '0 6px 16px rgba(0,0,0,0.4)',
            transition: 'background 0.4s',
          }}>{active.icon}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontSize: 9, color: EYESPAY.textMuted, fontWeight: 800,
              letterSpacing: 0.8, textTransform: 'uppercase',
            }}>Coffre en focus</div>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#fff', marginTop: 1 }}>
              {active.name}
            </div>
          </div>
          <div style={{
            padding: '7px 11px', borderRadius: 999,
            background: `${accent}1a`, color: accent,
            fontSize: 11, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 6,
          }}>
            <span>{active.kind === 'lime' ? 'Encaisser' : active.kind === 'forest' ? 'Renforcer' : active.kind === 'rose' ? 'Cotiser' : active.kind === 'slate' ? 'Payer' : 'Régler'}</span>
            {IP.zap2}
          </div>
        </div>
      </div>

      {/* Mouvements récents */}
      <div style={{ padding: '22px 22px 0', position: 'relative', zIndex: 2 }}>
        <SectionTitle kicker="Mouvements" title="Entre vos coffres" action="Tout →" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <MoveRow
            from="Caisse" to="Impôts"
            kindFrom="lime" kindTo="slate"
            label="Provision automatique"
            amount={17142} when="il y a 5 min"
          />
          <MoveRow
            from="Caisse" to="Réserve"
            kindFrom="lime" kindTo="forest"
            label="Mise en réserve hebdo"
            amount={120000} when="hier · 18:00"
          />
          <MoveRow
            from="Caisse" to="Tontine"
            kindFrom="lime" kindTo="rose"
            label="Cotisation tour 4"
            amount={40000} when="lun. 7 juin"
          />
          <MoveRow
            from="Fourn." to="Caisse"
            kindFrom="blue" kindTo="lime"
            label="Avoir Sory Textile"
            amount={-28500} when="dim. 6 juin"
          />
        </div>
      </div>

      <div style={{ height: 140 }} />
      <ProDock active={0} accent={accent} />
    </Scroller>
  );
}

Object.assign(window, { DashCoffres, CoffreCard, CoffreStack, COFFRE_MAT });
