// Eyespay — Overlay "Plus" — 3 frames pour montrer l'animation
// Au tap sur Plus, le bouton "explose" en éventail circulaire :
// les actions secondaires apparaissent en arc autour, avec un fond flou.
// Inspirations : Apple control center × Notion floating menu.

const PLUS_ACTIONS = [
  { l: 'Demander', sub: 'Réclame un paiement', ic: I.arrowDL, tint: '#fff' },
  { l: 'Cagnotte', sub: 'À plusieurs', ic: '🎁', tint: EYESPAY.yellow },
  { l: 'Coffre', sub: 'Bloquer pour soi', ic: <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" size={18} />, tint: EYESPAY.blue },
  { l: 'QR fixe', sub: 'Code de boutique', ic: I.qr, tint: '#a78bfa' },
  { l: 'Lien', sub: 'Partage un montant', ic: <Icon d="m10 13 4 4M14 11l-4-4M9.5 8.5 6 12a3 3 0 0 0 4.2 4.2L13 14M14.5 15.5 18 12a3 3 0 0 0-4.2-4.2L11 10" size={18} />, tint: EYESPAY.greenLime },
  { l: 'Facturer', sub: 'Émettre une facture', ic: <Icon d="M4 4h16v16l-3-2-3 2-3-2-3 2-3-2-1 2z" size={18} />, tint: EYESPAY.rose },
];

// Bottom dock identique au dashboard actif (5 quick actions)
function PlusDock({ accent, plusOpen, plusPressed }) {
  const acts = [
    { l: 'Envoyer', ic: I.send, c: accent },
    { l: 'Recevoir', ic: I.arrowDL, c: EYESPAY.yellow },
    { l: 'Payer', ic: I.qr, c: EYESPAY.blue },
    { l: 'Recharger', ic: I.plus, c: EYESPAY.rose },
    { l: 'Plus', ic: I.more, c: '#a78bfa', isPlus: true },
  ];
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 30, padding: '0 22px', zIndex: 5 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 8, padding: 8, borderRadius: 22, background: 'rgba(10, 26, 19, 0.78)', backdropFilter: 'blur(24px) saturate(160%)', border: '1px solid rgba(255,255,255,0.10)', boxShadow: '0 22px 50px rgba(0,0,0,0.55)' }}>
        {acts.map((a, i) => {
          const isPlusBtn = a.isPlus;
          const scale = isPlusBtn && plusPressed ? 0.86 : 1;
          const ringScale = isPlusBtn && plusOpen ? 1.15 : 1;
          return (
            <div key={i} style={{
              padding: '10px 2px 8px', borderRadius: 16,
              background: isPlusBtn && plusOpen ? a.c : 'rgba(255,255,255,0.045)',
              border: isPlusBtn && plusOpen ? `1px solid ${a.c}` : '1px solid rgba(255,255,255,0.06)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
              transition: 'all 0.2s', transform: `scale(${scale})`,
              boxShadow: isPlusBtn && plusOpen ? `0 0 24px ${a.c}88` : 'none',
            }}>
              <div style={{ width: 30, height: 30, borderRadius: 10, background: isPlusBtn && plusOpen ? '#06231a' : `${a.c}1f`, color: isPlusBtn && plusOpen ? a.c : a.c, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', transition: 'transform 0.2s', transform: `scale(${ringScale}) rotate(${isPlusBtn && plusOpen ? 45 : 0}deg)` }}>{a.ic}</div>
              <span style={{ fontSize: 10, fontWeight: 700, color: isPlusBtn && plusOpen ? '#06231a' : 'rgba(255,255,255,0.82)' }}>{a.l}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Mini snapshot du dashboard derrière (juste pour le contexte)
function DashSnapshot({ accent, blurAmount = 0 }) {
  return (
    <div style={{ position: 'absolute', inset: 0, filter: `blur(${blurAmount}px)`, transition: 'filter 0.3s' }}>
      <DashHeroBg accent={accent} />
      <DashTopBar accent={accent} />
      <div style={{ position: 'relative', padding: '32px 26px 0', color: '#fff' }}>
        <div style={{ fontSize: 13, opacity: 0.78, fontWeight: 500 }}>Solde total <span style={{ padding: '3px 9px', borderRadius: 999, background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.18)', fontSize: 10, fontWeight: 700 }}>XOF</span></div>
        <div style={{ marginTop: 6, display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span style={{ fontSize: 56, fontWeight: 800, letterSpacing: -2.2 }}>2 540 800</span>
        </div>
      </div>
    </div>
  );
}

// ─── LIVE — animation complète en boucle sur une seule page ────
// Cycle : idle (ping) → tap (presse + ripple) → open (sheet + grid pop) → close
function PlusFrameLive({ accent }) {
  // phases: 0 idle, 1 tap, 2 open, 3 close
  const [phase, setPhase] = React.useState(0);
  React.useEffect(() => {
    const schedule = [
      { p: 0, t: 1400 }, // idle
      { p: 1, t: 350 },  // tap
      { p: 2, t: 2200 }, // open
      { p: 3, t: 500 },  // close
    ];
    let i = 0;
    let timer;
    const tick = () => {
      setPhase(schedule[i].p);
      timer = setTimeout(() => {
        i = (i + 1) % schedule.length;
        tick();
      }, schedule[i].t);
    };
    tick();
    return () => clearTimeout(timer);
  }, []);

  const isIdle = phase === 0;
  const isTap = phase === 1;
  const isOpen = phase === 2;
  const isClose = phase === 3;
  const sheetVisible = isOpen;
  const blur = isIdle ? 0 : isTap ? 4 : isOpen ? 12 : 6;
  const overlayOp = isIdle ? 0 : isTap ? 0.35 : isOpen ? 0.72 : 0.4;

  return (
    <DashFrame>
      <DashSnapshot accent={accent} blurAmount={blur} />
      <div style={{ position: 'absolute', inset: 0, background: `rgba(4,9,7,${overlayOp})`, backdropFilter: isOpen ? 'blur(8px)' : 'none', transition: 'background 0.35s, backdrop-filter 0.35s' }} />

      {/* Plus glow that grows during tap → open */}
      <div style={{
        position: 'absolute', right: 36, bottom: 60,
        width: isOpen ? 220 : isTap ? 120 : 0, height: isOpen ? 220 : isTap ? 120 : 0,
        borderRadius: '50%',
        background: `radial-gradient(circle, #a78bfa55, transparent 70%)`,
        filter: 'blur(28px)', pointerEvents: 'none',
        transition: 'width 0.35s, height 0.35s',
        transform: 'translate(50%, 50%)',
      }} />

      {/* Idle tap hint — ping ring on Plus button */}
      {isIdle && (
        <div style={{ position: 'absolute', right: 50, bottom: 110, zIndex: 6, pointerEvents: 'none' }}>
          <div style={{ width: 50, height: 50, borderRadius: '50%', border: `2px solid ${accent}`, opacity: 0.55 }} />
          <div style={{ position: 'absolute', inset: 0, width: 50, height: 50, borderRadius: '50%', border: `2px solid ${accent}`, animation: 'plusPing 1.4s infinite' }} />
        </div>
      )}

      {/* Ripple at tap moment */}
      {isTap && (
        <div style={{ position: 'absolute', right: 50, bottom: 110, width: 50, height: 50, zIndex: 6, pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', border: `2px solid #a78bfa`, animation: 'plusRipple 0.45s ease-out forwards' }} />
        </div>
      )}

      {/* Sheet — emerges from Plus button */}
      <div style={{
        position: 'absolute', left: 16, right: 16, bottom: 120, zIndex: 4,
        padding: 18, borderRadius: 28,
        background: 'rgba(10, 26, 19, 0.88)',
        backdropFilter: 'blur(28px) saturate(160%)',
        border: '1px solid rgba(255,255,255,0.10)',
        boxShadow: '0 -22px 60px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.08)',
        transformOrigin: '85% 100%',
        transform: sheetVisible ? 'scale(1) translateY(0)' : 'scale(0.6) translateY(40px)',
        opacity: sheetVisible ? 1 : 0,
        transition: 'transform 0.35s cubic-bezier(.2,.85,.25,1.05), opacity 0.25s',
        pointerEvents: sheetVisible ? 'auto' : 'none',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7 }}>Plus d'actions</div>
          <span style={{ fontSize: 11, color: '#a78bfa', fontWeight: 700 }}>Personnaliser →</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {PLUS_ACTIONS.map((a, i) => (
            <div key={`${phase}-${i}`} style={{
              padding: '14px 8px 10px', borderRadius: 18,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
              animation: sheetVisible ? `plusPop 0.32s cubic-bezier(.2,.85,.25,1.05) backwards` : 'none',
              animationDelay: `${i * 0.05}s`,
              position: 'relative',
            }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: `${a.tint}22`, color: a.tint, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, boxShadow: `0 0 14px ${a.tint}33` }}>{a.ic}</div>
              <span style={{ fontSize: 11.5, fontWeight: 800, color: '#fff', textAlign: 'center' }}>{a.l}</span>
              <span style={{ fontSize: 9.5, color: EYESPAY.textMuted, textAlign: 'center', textWrap: 'pretty', lineHeight: 1.25, maxWidth: 88 }}>{a.sub}</span>
            </div>
          ))}
        </div>
      </div>

      <PlusDock accent={accent} plusOpen={isOpen} plusPressed={isTap} />

      {/* phase indicator (subtle, top-left) */}
      <div style={{ position: 'absolute', top: 14, left: 16, zIndex: 10, display: 'flex', gap: 4 }}>
        {['Idle', 'Tap', 'Open', 'Close'].map((label, i) => (
          <span key={label} style={{
            padding: '3px 8px', borderRadius: 999, fontSize: 9, fontWeight: 800, letterSpacing: 0.4,
            background: phase === i ? `${accent}33` : 'rgba(255,255,255,0.04)',
            color: phase === i ? accent : EYESPAY.textMuted,
            border: phase === i ? `1px solid ${accent}66` : '1px solid rgba(255,255,255,0.06)',
            transition: 'all 0.25s',
          }}>{label}</span>
        ))}
      </div>

      <style>{`
        @keyframes plusPing { 0% { transform: scale(0.6); opacity: 0.9 } 100% { transform: scale(1.6); opacity: 0 } }
        @keyframes plusRipple { 0% { transform: scale(1); opacity: 0.9 } 100% { transform: scale(3.2); opacity: 0 } }
        @keyframes plusPop { 0% { transform: scale(0.6) translateY(20px); opacity: 0 } 100% { transform: scale(1) translateY(0); opacity: 1 } }
      `}</style>
    </DashFrame>
  );
}

// FRAME 1 — Fermé (état idle, dock seul)
function PlusFrame1({ accent }) {
  return (
    <DashFrame>
      <DashSnapshot accent={accent} />
      <PlusDock accent={accent} plusOpen={false} plusPressed={false} />
      {/* tap hint */}
      <div style={{ position: 'absolute', right: 50, bottom: 110, zIndex: 6 }}>
        <div style={{ width: 50, height: 50, borderRadius: '50%', border: `2px solid ${accent}`, opacity: 0.6 }} />
        <div style={{ position: 'absolute', inset: 0, width: 50, height: 50, borderRadius: '50%', border: `2px solid ${accent}`, animation: 'plusPing 1.4s infinite' }} />
      </div>
      <style>{`@keyframes plusPing { 0% { transform: scale(0.6); opacity: 0.9 } 100% { transform: scale(1.6); opacity: 0 } }`}</style>
    </DashFrame>
  );
}

// FRAME 2 — Tap (animation à mi-chemin)
function PlusFrame2({ accent }) {
  return (
    <DashFrame>
      <DashSnapshot accent={accent} blurAmount={6} />
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(4,9,7,0.55)' }} />
      {/* expanding ripple from Plus position */}
      <div style={{ position: 'absolute', right: 40, bottom: 80, width: 80, height: 80, borderRadius: '50%', background: `radial-gradient(circle, #a78bfa66, transparent 70%)`, filter: 'blur(20px)' }} />
      {/* Half-fanned actions (4 of 6 visible, mid-arc) */}
      {PLUS_ACTIONS.slice(0, 4).map((a, i) => {
        const angle = -90 + (i - 1.5) * 22; // mid spread
        const radius = 80 + i * 4;
        const x = radius * Math.cos(angle * Math.PI / 180);
        const y = radius * Math.sin(angle * Math.PI / 180);
        return (
          <div key={i} style={{
            position: 'absolute',
            right: 50, bottom: 90,
            transform: `translate(${x}px, ${y}px) scale(0.7)`,
            opacity: 0.55,
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '6px 10px 6px 6px', borderRadius: 999,
            background: 'rgba(10, 26, 19, 0.85)', backdropFilter: 'blur(14px)',
            border: '1px solid rgba(255,255,255,0.14)',
          }}>
            <div style={{ width: 26, height: 26, borderRadius: 8, background: `${a.tint}22`, color: a.tint, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>{a.ic}</div>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap' }}>{a.l}</span>
          </div>
        );
      })}
      <PlusDock accent={accent} plusOpen={false} plusPressed={true} />
    </DashFrame>
  );
}

// FRAME 3 — Ouvert : grid d'actions secondaires en bottom sheet
function PlusFrame3({ accent }) {
  return (
    <DashFrame>
      <DashSnapshot accent={accent} blurAmount={12} />
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(4,9,7,0.72)', backdropFilter: 'blur(8px)' }} />

      {/* Plus glow */}
      <div style={{ position: 'absolute', right: 36, bottom: 60, width: 200, height: 200, borderRadius: '50%', background: `radial-gradient(circle, #a78bfa44, transparent 70%)`, filter: 'blur(30px)', pointerEvents: 'none' }} />

      {/* Sheet — emerges from Plus button */}
      <div style={{
        position: 'absolute', left: 16, right: 16, bottom: 120, zIndex: 4,
        padding: 18, borderRadius: 28,
        background: 'rgba(10, 26, 19, 0.88)',
        backdropFilter: 'blur(28px) saturate(160%)',
        border: '1px solid rgba(255,255,255,0.10)',
        boxShadow: '0 -22px 60px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.08)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7 }}>Plus d'actions</div>
          <span style={{ fontSize: 11, color: '#a78bfa', fontWeight: 700 }}>Personnaliser →</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {PLUS_ACTIONS.map((a, i) => (
            <div key={i} style={{
              padding: '14px 8px 10px', borderRadius: 18,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
              animation: `plusPop 0.32s cubic-bezier(.2,.85,.25,1.05) backwards`,
              animationDelay: `${i * 0.04}s`,
              position: 'relative',
            }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: `${a.tint}22`, color: a.tint, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, boxShadow: `0 0 14px ${a.tint}33` }}>{a.ic}</div>
              <span style={{ fontSize: 11.5, fontWeight: 800, color: '#fff', textAlign: 'center' }}>{a.l}</span>
              <span style={{ fontSize: 9.5, color: EYESPAY.textMuted, textAlign: 'center', textWrap: 'pretty', lineHeight: 1.25, maxWidth: 88 }}>{a.sub}</span>
            </div>
          ))}
        </div>
      </div>
      <style>{`@keyframes plusPop { 0% { transform: scale(0.6) translateY(20px); opacity: 0 } 100% { transform: scale(1) translateY(0); opacity: 1 } }`}</style>

      <PlusDock accent={accent} plusOpen={true} plusPressed={false} />
    </DashFrame>
  );
}

Object.assign(window, { PlusFrame1, PlusFrame2, PlusFrame3, PlusFrameLive });
