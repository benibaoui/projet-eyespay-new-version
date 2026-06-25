// Eyespay — Page Objectif (épargne ciblée)
// Vue principale : grosse jauge circulaire, milestones, contributions, projection.
// + feuille "Ajouter à mon objectif".

function ObjectifMain({ accent }) {
  const goal = { name: 'Voyage à Dakar', emoji: '✈️', target: 290000, current: 180000, deadline: 'Août 2026', weekly: 5000 };
  const pct = goal.current / goal.target;
  const R = 110;
  const C = 2 * Math.PI * R;

  const milestones = [
    { pct: 0.25, label: '25%', amount: '72 500', done: true },
    { pct: 0.50, label: '50%', amount: '145 000', done: true },
    { pct: 0.62, label: '62%', amount: '180 000', current: true },
    { pct: 0.75, label: '75%', amount: '217 500' },
    { pct: 1.00, label: '🎯', amount: '290 000' },
  ];

  const contributions = [
    { who: 'Versement auto', when: 'Lun. 09:00', amt: 5000, kind: 'auto' },
    { who: 'Round-up café', when: 'Sam.', amt: 750, kind: 'roundup' },
    { who: 'Prime de mai', when: '1 mai', amt: 25000, kind: 'manual' },
    { who: 'Versement auto', when: 'Sem. 17', amt: 5000, kind: 'auto' },
  ];

  return (
    <DashFrame>
      {/* HERO with gradient */}
      <div style={{ position: 'relative', height: 470 }}>
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(170deg, ${EYESPAY.yellow}26 0%, transparent 50%), linear-gradient(180deg, ${EYESPAY.greenMid} 0%, #0a1a13 100%)`, overflow: 'hidden' }}>
          <svg width="390" height="470" viewBox="0 0 390 470" style={{ position: 'absolute', inset: 0, opacity: 0.18 }}>
            {[...Array(10)].map((_, i) => {
              const y = 40 + i * 44;
              const pts = [...Array(8)].map((_, j) => [j * 60, y + Math.sin((i + j) * 0.7) * 18]);
              return <path key={i} d={smoothPath(pts)} fill="none" stroke="#fff" strokeWidth="1" />;
            })}
          </svg>
          <div style={{ position: 'absolute', top: -100, left: -60, width: 280, height: 280, borderRadius: '50%', background: `radial-gradient(circle, ${EYESPAY.yellow}44 0%, transparent 70%)`, filter: 'blur(30px)' }} />
        </div>

        {/* top bar */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px 0' }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(0,0,0,0.32)', border: '1px solid rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>{I.back}</div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>Mon objectif</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', marginTop: 1 }}>{goal.emoji} {goal.name}</div>
          </div>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(0,0,0,0.32)', border: '1px solid rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>{I.more}</div>
        </div>

        {/* Big ring */}
        <div style={{ position: 'relative', marginTop: 24, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <svg width="260" height="260" viewBox="0 0 260 260">
            <defs>
              <linearGradient id="gradRing" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={accent} />
                <stop offset="100%" stopColor={EYESPAY.yellow} />
              </linearGradient>
              <filter id="glowRing"><feGaussianBlur stdDeviation="3" /></filter>
            </defs>
            {/* track */}
            <circle cx="130" cy="130" r={R} fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="14" />
            {/* progress */}
            <circle cx="130" cy="130" r={R} fill="none" stroke="url(#gradRing)" strokeWidth="14" strokeLinecap="round"
              strokeDasharray={`${C * pct} ${C}`} transform="rotate(-90 130 130)" style={{ filter: 'drop-shadow(0 0 12px rgba(74,222,128,0.5))' }} />
            {/* tick marks at milestones */}
            {[0.25, 0.5, 0.75].map((p, i) => {
              const a = (-90 + p * 360) * Math.PI / 180;
              const x1 = 130 + (R + 10) * Math.cos(a);
              const y1 = 130 + (R + 10) * Math.sin(a);
              const x2 = 130 + (R + 18) * Math.cos(a);
              const y2 = 130 + (R + 18) * Math.sin(a);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" strokeLinecap="round" />;
            })}
            {/* dot at end of progress */}
            <circle cx={130 + R * Math.cos((-90 + pct * 360) * Math.PI / 180)} cy={130 + R * Math.sin((-90 + pct * 360) * Math.PI / 180)} r="9" fill="#fff" stroke={accent} strokeWidth="3" />
          </svg>
          <div style={{ position: 'absolute', textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>Atteint</div>
            <div style={{ marginTop: 4, fontFamily: 'JetBrains Mono, monospace', fontSize: 38, fontWeight: 800, color: '#fff', letterSpacing: -1.5, lineHeight: 1 }}>{fmt(goal.current).replace(/\u202f/g, '\u00A0')}</div>
            <div style={{ marginTop: 4, fontSize: 12, color: EYESPAY.textSoft, fontWeight: 600 }}>sur {fmt(goal.target).replace(/\u202f/g, '\u00A0')} F</div>
            <div style={{ marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 10px', borderRadius: 999, background: `${accent}26`, color: accent, fontSize: 11, fontWeight: 800 }}>↗ 62%</div>
          </div>
        </div>
      </div>

      {/* Milestones strip */}
      <div style={{ padding: '8px 16px 0' }}>
        <div style={{ padding: 14, borderRadius: 20, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7 }}>Étapes</div>
            <div style={{ fontSize: 11, color: accent, fontWeight: 700 }}>{goal.deadline}</div>
          </div>
          <div style={{ position: 'relative', height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, width: `${pct * 100}%`, background: `linear-gradient(90deg, ${accent}, ${EYESPAY.yellow})`, boxShadow: `0 0 10px ${accent}88` }} />
          </div>
          <div style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between' }}>
            {milestones.map((m, i) => (
              <div key={i} style={{ textAlign: 'center', flex: 1 }}>
                <div style={{ margin: '0 auto', width: m.current ? 16 : 10, height: m.current ? 16 : 10, borderRadius: '50%', background: m.current ? accent : (m.done ? `${accent}88` : 'rgba(255,255,255,0.12)'), border: m.current ? '3px solid #fff' : 'none', boxShadow: m.current ? `0 0 10px ${accent}` : 'none' }} />
                <div style={{ marginTop: 5, fontSize: 9, fontWeight: 800, color: m.current ? accent : (m.done ? '#fff' : EYESPAY.textDim) }}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Projection */}
      <div style={{ padding: '12px 16px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <div style={{ padding: 12, borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.5 }}>Rythme</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginTop: 2, letterSpacing: -0.3 }}>+{fmt(goal.weekly).replace(/\u202f/g, '\u00A0')}<span style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600 }}> /sem</span></div>
        </div>
        <div style={{ padding: 12, borderRadius: 14, background: `${accent}10`, border: `1px solid ${accent}44` }}>
          <div style={{ fontSize: 9, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.5 }}>Atteint dans</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginTop: 2, letterSpacing: -0.3 }}>22 sem</div>
        </div>
      </div>

      {/* Boost actions */}
      <div style={{ padding: '18px 16px 0' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 8 }}>Booster</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
          {[
            { ic: I.plus, l: 'Ajouter', tint: accent, primary: true },
            { ic: I.zap, l: 'Round-up', tint: EYESPAY.yellow },
            { ic: I.users, l: 'Partager', tint: EYESPAY.blue },
          ].map((a, i) => (
            <div key={i} style={{ padding: '11px 8px', borderRadius: 14, background: a.primary ? a.tint : 'rgba(255,255,255,0.04)', border: a.primary ? 'none' : '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, boxShadow: a.primary ? `0 10px 22px ${a.tint}55` : 'none' }}>
              <div style={{ width: 30, height: 30, borderRadius: 10, background: a.primary ? '#06231a' : `${a.tint}1f`, color: a.primary ? a.tint : a.tint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{a.ic}</div>
              <span style={{ fontSize: 11, fontWeight: 800, color: a.primary ? '#06231a' : '#fff' }}>{a.l}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Contributions list */}
      <div style={{ padding: '18px 16px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7 }}>Contributions récentes</div>
          <span style={{ fontSize: 11, color: accent, fontWeight: 700 }}>Tout →</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          {contributions.map((c, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 12, background: 'rgba(255,255,255,0.03)' }}>
              <div style={{ width: 32, height: 32, borderRadius: 10, background: c.kind === 'auto' ? `${accent}1f` : (c.kind === 'roundup' ? `${EYESPAY.yellow}1f` : `${EYESPAY.blue}1f`), color: c.kind === 'auto' ? accent : (c.kind === 'roundup' ? EYESPAY.yellow : EYESPAY.blue), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {c.kind === 'auto' ? <Icon d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5" size={15} /> : c.kind === 'roundup' ? I.zap : I.plus}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: '#fff' }}>{c.who}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{c.when}</div>
              </div>
              <div style={{ fontSize: 13, fontWeight: 800, color: accent, fontFamily: 'JetBrains Mono, monospace' }}>+{fmt(c.amt).replace(/\u202f/g, '\u00A0')}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ height: 40 }} />
    </DashFrame>
  );
}

// ── Feuille « Ajouter » (bottom sheet, gros boutons rapides)
function ObjectifAddSheet({ accent }) {
  return (
    <DashFrame>
      {/* dim background sketch */}
      <div style={{ position: 'absolute', inset: 0, background: '#040806', opacity: 0.7 }} />
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }} />

      {/* Sheet */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, background: '#0a1510', borderRadius: '28px 28px 0 0', border: `1px solid ${EYESPAY.cardLine || 'rgba(255,255,255,0.08)'}`, padding: '12px 18px calc(24px + env(safe-area-inset-bottom))', boxShadow: '0 -24px 60px rgba(0,0,0,0.6)' }}>
        <div style={{ width: 40, height: 4, borderRadius: 9, background: 'rgba(255,255,255,0.22)', margin: '0 auto 16px' }} />

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: `${accent}1f`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>✈️</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>Ajouter à</div>
            <div style={{ fontSize: 15, fontWeight: 800, color: '#fff' }}>Voyage à Dakar</div>
          </div>
        </div>

        {/* Big amount */}
        <div style={{ padding: '20px 14px', borderRadius: 18, background: `linear-gradient(155deg, ${accent}1a, ${accent}05)`, border: `1px solid ${accent}33`, textAlign: 'center' }}>
          <div style={{ fontSize: 10, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}>Montant</div>
          <div style={{ marginTop: 4, display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 6 }}>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 42, fontWeight: 800, color: '#fff', letterSpacing: -1.5 }}>10 000</span>
            <span style={{ fontSize: 15, fontWeight: 700, color: EYESPAY.textSoft }}>F</span>
          </div>
          <div style={{ marginTop: 6, fontSize: 11, color: accent, fontWeight: 700 }}>62 → 65,5 % atteint</div>
        </div>

        {/* Presets */}
        <div style={{ marginTop: 14, display: 'flex', gap: 7, justifyContent: 'center', flexWrap: 'wrap' }}>
          {[2500, 5000, 10000, 25000].map(v => (
            <span key={v} style={{ padding: '7px 13px', borderRadius: 999, fontSize: 12, fontWeight: 800, background: v === 10000 ? '#fff' : 'rgba(255,255,255,0.05)', color: v === 10000 ? '#06231a' : '#fff', border: v === 10000 ? 'none' : '1px solid rgba(255,255,255,0.10)' }}>
              {v.toLocaleString('fr-FR')} F
            </span>
          ))}
        </div>

        {/* Frequency toggle */}
        <div style={{ marginTop: 18, display: 'flex', gap: 6 }}>
          {[
            { l: 'Une fois', on: true },
            { l: '🔁 Auto chaque semaine' },
            { l: 'Chaque mois' },
          ].map((f, i) => (
            <span key={i} style={{ flex: 1, padding: '10px 8px', borderRadius: 12, fontSize: 11.5, fontWeight: 800, textAlign: 'center', background: f.on ? `${accent}1a` : 'rgba(255,255,255,0.04)', color: f.on ? accent : EYESPAY.textSoft, border: f.on ? `1px solid ${accent}` : '1px solid rgba(255,255,255,0.07)' }}>{f.l}</span>
          ))}
        </div>

        {/* CTA */}
        <div style={{ marginTop: 18, padding: '15px 16px', borderRadius: 16, background: accent, color: '#06231a', fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: `0 14px 30px ${accent}55` }}>
          Verser 10 000 F <Icon d="m9 6 6 6-6 6" size={14} stroke={2.6} />
        </div>
        <div style={{ marginTop: 8, textAlign: 'center', fontSize: 10.5, color: EYESPAY.textMuted, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
          <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" size={11} style={{ color: accent }} /> Bloqué jusqu'à l'objectif (annulable)
        </div>
      </div>
    </DashFrame>
  );
}

Object.assign(window, { ObjectifMain, ObjectifAddSheet });
