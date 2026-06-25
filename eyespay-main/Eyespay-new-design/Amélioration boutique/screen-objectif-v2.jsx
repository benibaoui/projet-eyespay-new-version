// Eyespay — Page Objectif V2 + Flow de création complet
// Refonte : vrai "cover" thématique, métaphore carte d'épargne premium,
// timeline verticale, contributions avec avatars, plan d'épargne lisible.
//
// + Flow de création en 6 étapes : Templates → Personnaliser → Montant
//   → Date → Plan → Succès.

// ════════════════════════════════════════════════════════════
//  THÈMES & COVERS — chaque objectif a sa vibe visuelle
// ════════════════════════════════════════════════════════════
const OBJ_TEMPLATES = [
  { key: 'voyage', emoji: '✈️', name: 'Voyage', hue: 18, suggest: 'Voyage à Dakar', targetSuggest: 290000 },
  { key: 'maison', emoji: '🏠', name: 'Maison', hue: 195, suggest: 'Caution maison', targetSuggest: 600000 },
  { key: 'voiture', emoji: '🚗', name: 'Voiture', hue: 230, suggest: 'Voiture neuve', targetSuggest: 1500000 },
  { key: 'tech',    emoji: '💻', name: 'Tech',   hue: 270, suggest: 'MacBook Air',   targetSuggest: 850000 },
  { key: 'etudes',  emoji: '🎓', name: 'Études', hue: 45,  suggest: 'Inscription école', targetSuggest: 350000 },
  { key: 'cadeau',  emoji: '🎁', name: 'Cadeau', hue: 340, suggest: 'Mariage soeur', targetSuggest: 200000 },
];

function templateOf(key) { return OBJ_TEMPLATES.find(t => t.key === key) || OBJ_TEMPLATES[0]; }

// Cover thématique (dégradé + scène SVG abstraite par thème)
function ObjCover({ template, height = 220, dim = 0 }) {
  const t = templateOf(template);
  const hue = t.hue;
  return (
    <div style={{ position: 'absolute', inset: 0, height, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(165deg, oklch(0.62 0.18 ${hue}) 0%, oklch(0.32 0.16 ${hue + 22}) 100%)` }} />
      {/* Scène stylisée */}
      <svg width="100%" height={height} viewBox={`0 0 390 ${height}`} preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0 }}>
        {/* sun / glow */}
        <defs>
          <radialGradient id={`sun-${hue}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.7" />
            <stop offset="60%" stopColor="#fff" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="290" cy="60" r="80" fill={`url(#sun-${hue})`} />
        {/* horizon lines */}
        {[0.45, 0.55, 0.66, 0.78].map((p, i) => (
          <path key={i} d={`M0 ${height * p} Q 195 ${height * (p - 0.02)} 390 ${height * p}`} fill="none" stroke="#fff" strokeWidth="0.6" opacity={0.12} />
        ))}
        {/* template-specific silhouette */}
        {template === 'voyage' && (
          <g opacity="0.8">
            {/* palm */}
            <path d="M50 220 Q 52 170 56 130 Q 30 130 16 145 Q 36 135 48 145 Q 26 110 20 90 Q 38 105 50 130 Q 50 95 65 80 Q 60 110 55 130 Q 78 115 95 100 Q 80 125 65 140 Q 90 150 110 160 Q 80 150 60 150" fill="#000" opacity="0.55" />
            {/* trunk */}
            <path d="M50 220 Q 55 180 58 140" stroke="#000" strokeWidth="3" fill="none" opacity="0.7" />
          </g>
        )}
        {template === 'maison' && (
          <g opacity="0.6">
            <path d={`M 80 ${height - 30} L 80 ${height - 110} L 160 ${height - 160} L 240 ${height - 110} L 240 ${height - 30} Z`} fill="#000" opacity="0.55" />
            <rect x="120" y={height - 80} width="30" height="50" fill="#000" opacity="0.7" />
            <rect x="180" y={height - 95} width="20" height="20" fill="#000" opacity="0.4" />
          </g>
        )}
        {template === 'voiture' && (
          <g opacity="0.55">
            <rect x="40" y={height - 80} width="280" height="30" rx="14" fill="#000" opacity="0.6" />
            <path d={`M 70 ${height - 80} Q 130 ${height - 120} 200 ${height - 120} L 250 ${height - 80} Z`} fill="#000" opacity="0.6" />
            <circle cx="100" cy={height - 50} r="20" fill="#000" opacity="0.8" />
            <circle cx="280" cy={height - 50} r="20" fill="#000" opacity="0.8" />
          </g>
        )}
        {template === 'tech' && (
          <g opacity="0.45">
            {[0, 1, 2, 3, 4].map(i => (
              <g key={i}>
                <line x1={50 + i * 70} y1="60" x2={50 + i * 70} y2={height - 40} stroke="#fff" strokeWidth="0.6" />
                <circle cx={50 + i * 70} cy={80 + i * 25} r="3" fill="#fff" />
              </g>
            ))}
            <rect x="120" y={height - 100} width="150" height="80" rx="6" fill="#000" opacity="0.6" />
            <rect x="125" y={height - 95} width="140" height="60" rx="3" fill="#fff" opacity="0.1" />
          </g>
        )}
        {template === 'etudes' && (
          <g opacity="0.55">
            <path d={`M 80 ${height - 60} L 200 ${height - 100} L 320 ${height - 60} L 200 ${height - 30} Z`} fill="#000" opacity="0.6" />
            <line x1="200" y1={height - 100} x2="200" y2={height - 30} stroke="#000" strokeWidth="1.5" opacity="0.5" />
            <circle cx="200" cy={height - 100} r="8" fill="#000" opacity="0.7" />
          </g>
        )}
        {template === 'cadeau' && (
          <g opacity="0.55">
            <rect x="140" y={height - 100} width="120" height="80" rx="6" fill="#000" opacity="0.6" />
            <rect x="190" y={height - 100} width="20" height="80" fill="#000" opacity="0.8" />
            <rect x="140" y={height - 65} width="120" height="6" fill="#000" opacity="0.8" />
            <path d="M200 -100 c -20 -10 -20 -30 0 -30 z" transform={`translate(0 ${height - 5})`} fill="#000" opacity="0.6" />
          </g>
        )}
      </svg>
      {/* bottom fade */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 80, background: `linear-gradient(0deg, ${EYESPAY.bgDeep}, transparent)` }} />
      {dim > 0 && <div style={{ position: 'absolute', inset: 0, background: `rgba(0,0,0,${dim})` }} />}
    </div>
  );
}

// ════════════════════════════════════════════════════════════
//  PAGE OBJECTIF V2 — Vue principale (premium)
// ════════════════════════════════════════════════════════════
function ObjectifMainV2({ accent, template = 'voyage' }) {
  const t = templateOf(template);
  const goal = { name: 'Voyage à Dakar', target: 290000, current: 180000, deadline: 'Août 2026', weekly: 5000, streak: 12, contributors: [['You', 1], ['Adjoua', 0.18], ['Moussa', 0.07]] };
  const pct = goal.current / goal.target;

  const timeline = [
    { kind: 'milestone', label: '🎯 Objectif atteint', amount: 290000, eta: 'Août 2026', pct: 1, future: true },
    { kind: 'milestone', label: 'Cap 75%', amount: 217500, eta: 'Sep. 2025', pct: 0.75, future: true },
    { kind: 'contrib', who: 'Versement auto', when: 'Lun 09:00', amt: 5000, kind2: 'auto' },
    { kind: 'contrib', who: 'Round-up café', when: 'Sam.', amt: 750, kind2: 'roundup' },
    { kind: 'milestone', label: '✓ Mi-parcours', amount: 145000, eta: 'Avr. 2025', pct: 0.5, done: true },
    { kind: 'contrib', who: 'Prime de mai', when: '1 mai', amt: 25000, kind2: 'manual' },
    { kind: 'milestone', label: '✓ Cap 25%', amount: 72500, eta: 'Jan. 2025', pct: 0.25, done: true },
  ];

  return (
    <DashFrame>
      {/* Hero cover */}
      <div style={{ position: 'relative', height: 380 }}>
        <ObjCover template={template} height={380} dim={0.12} />

        {/* Top bar */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px 0', zIndex: 5 }}>
          <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(0,0,0,0.32)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>{I.back}</div>
          <div style={{ display: 'flex', gap: 8 }}>
            <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(0,0,0,0.32)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
              <Icon d="M4 12v8h16v-8M16 6l-4-4-4 4M12 2v14" size={16} />
            </div>
            <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(0,0,0,0.32)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>{I.more}</div>
          </div>
        </div>

        {/* HUGE focus area */}
        <div style={{ position: 'absolute', left: 22, right: 22, bottom: 28, zIndex: 5 }}>
          {/* Streak + deadline pills */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 10px', borderRadius: 999, background: 'rgba(0,0,0,0.40)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.16)', fontSize: 11, fontWeight: 800, color: '#fff' }}>
              🔥 {goal.streak} semaines
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '5px 10px', borderRadius: 999, background: 'rgba(0,0,0,0.40)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.16)', fontSize: 11, fontWeight: 800, color: '#fff' }}>
              <Icon d="M12 8v4l3 2M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" size={11} /> {goal.deadline}
            </span>
          </div>

          {/* Title */}
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.78)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.7, textShadow: '0 1px 4px rgba(0,0,0,0.4)' }}>
            {t.emoji} {t.name}
          </div>
          <div style={{ marginTop: 2, fontSize: 30, fontWeight: 800, color: '#fff', letterSpacing: -0.8, lineHeight: 1.1, textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
            {goal.name}
          </div>

          {/* HUGE amount */}
          <div style={{ marginTop: 18, display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 52, fontWeight: 800, color: '#fff', letterSpacing: -2.2, lineHeight: 0.9, textShadow: '0 2px 12px rgba(0,0,0,0.4)' }}>{fmt(goal.current).replace(/\u202f/g, '\u00A0')}</span>
            <span style={{ fontSize: 16, fontWeight: 700, color: 'rgba(255,255,255,0.65)' }}>F</span>
          </div>
          <div style={{ marginTop: 2, fontSize: 12, color: 'rgba(255,255,255,0.65)', fontWeight: 600 }}>
            sur <b style={{ color: '#fff' }}>{fmt(goal.target).replace(/\u202f/g, '\u00A0')} F</b> · reste {fmt(goal.target - goal.current).replace(/\u202f/g, '\u00A0')} F
          </div>

          {/* Progress bar with avatars */}
          <div style={{ marginTop: 16, position: 'relative' }}>
            <div style={{ height: 8, borderRadius: 999, background: 'rgba(255,255,255,0.18)', overflow: 'visible', position: 'relative' }}>
              <div style={{ position: 'absolute', left: 0, top: 0, height: '100%', width: `${pct * 100}%`, borderRadius: 999, background: `linear-gradient(90deg, ${accent}, ${EYESPAY.yellow})`, boxShadow: `0 0 10px ${accent}aa` }} />
              {/* head dot */}
              <div style={{ position: 'absolute', left: `calc(${pct * 100}% - 9px)`, top: -5, width: 18, height: 18, borderRadius: '50%', background: '#fff', border: `3px solid ${accent}`, boxShadow: `0 4px 10px ${accent}88` }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 7 }}>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)', fontWeight: 700 }}>0%</span>
              <span style={{ fontSize: 14, color: '#fff', fontWeight: 800 }}>{Math.round(pct * 100)}%</span>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)', fontWeight: 700 }}>100%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div style={{ padding: '14px 16px 0', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        {[
          { l: 'Rythme', v: `${fmt(goal.weekly).replace(/\u202f/g, '\u00A0')}`, sub: '/ sem', c: '#fff' },
          { l: 'Atteint dans', v: '22', sub: 'semaines', c: accent },
          { l: 'Sources', v: '3', sub: 'actives', c: EYESPAY.yellow },
        ].map((s, i) => (
          <div key={i} style={{ padding: 12, borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.5 }}>{s.l}</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 2 }}>
              <span style={{ fontSize: 18, fontWeight: 800, color: s.c, fontFamily: 'JetBrains Mono, monospace', letterSpacing: -0.6 }}>{s.v}</span>
              <span style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700 }}>{s.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Contributors */}
      <div style={{ padding: '16px 16px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7 }}>Contributeurs</div>
          <span style={{ fontSize: 11, color: accent, fontWeight: 700 }}>Inviter →</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {goal.contributors.map(([name, share], i) => (
            <div key={i} style={{ flex: 1, padding: '10px 8px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: i === 0 ? `1px solid ${accent}55` : '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <Avatar name={name} size={34} ring={EYESPAY.bgDeep} />
              <div style={{ fontSize: 11, fontWeight: 700, color: '#fff' }}>{name === 'You' ? 'Moi' : name}</div>
              <div style={{ fontSize: 10, fontWeight: 800, color: accent, fontFamily: 'JetBrains Mono, monospace' }}>{Math.round(share * 100)}%</div>
            </div>
          ))}
          <div style={{ width: 44, padding: '10px 4px', borderRadius: 14, background: 'rgba(255,255,255,0.03)', border: `1.5px dashed rgba(255,255,255,0.18)`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: EYESPAY.textMuted }}>
            {I.plus}
          </div>
        </div>
      </div>

      {/* Vertical timeline */}
      <div style={{ padding: '20px 16px 0' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 12 }}>Parcours</div>
        <div style={{ position: 'relative', paddingLeft: 28 }}>
          {/* vertical line */}
          <div style={{ position: 'absolute', left: 12, top: 12, bottom: 12, width: 2, background: 'linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0.04))' }} />
          {timeline.map((e, i) => {
            const isMilestone = e.kind === 'milestone';
            const tints = { auto: accent, roundup: EYESPAY.yellow, manual: EYESPAY.blue };
            const c = isMilestone ? (e.done ? accent : EYESPAY.textDim) : tints[e.kind2];
            return (
              <div key={i} style={{ position: 'relative', marginBottom: 12 }}>
                <div style={{ position: 'absolute', left: -28, top: 6, width: 24, height: 24, borderRadius: '50%', background: isMilestone ? (e.done ? accent : 'rgba(255,255,255,0.06)') : `${c}26`, border: isMilestone && !e.done ? `1.5px dashed ${EYESPAY.textDim}` : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', color: isMilestone && e.done ? '#06231a' : c, fontSize: 12 }}>
                  {isMilestone ? (e.done ? <Icon d="M5 12l4 4 10-10" size={11} stroke={3} /> : (e.future ? <Icon d="M5 12h14" size={10} stroke={2.6} /> : null)) : (e.kind2 === 'auto' ? <Icon d="M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5" size={10} /> : (e.kind2 === 'roundup' ? I.zap : I.plus))}
                </div>
                {isMilestone ? (
                  <div style={{ padding: '8px 12px', borderRadius: 12, background: e.done ? `${accent}10` : 'rgba(255,255,255,0.03)', border: e.done ? `1px solid ${accent}33` : '1px dashed rgba(255,255,255,0.10)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 12, fontWeight: 800, color: e.done ? '#fff' : EYESPAY.textSoft }}>{e.label}</span>
                      <span style={{ fontSize: 11, color: e.done ? accent : EYESPAY.textMuted, fontWeight: 800, fontFamily: 'JetBrains Mono, monospace' }}>{fmt(e.amount).replace(/\u202f/g, '\u00A0')}</span>
                    </div>
                    <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{e.eta}</div>
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 0' }}>
                    <div>
                      <div style={{ fontSize: 12.5, fontWeight: 700, color: '#fff' }}>{e.who}</div>
                      <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{e.when}</div>
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 800, color: accent, fontFamily: 'JetBrains Mono, monospace' }}>+{fmt(e.amt).replace(/\u202f/g, '\u00A0')}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ height: 110 }} />

      {/* Floating dock */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 16px calc(20px + env(safe-area-inset-bottom))', background: 'linear-gradient(0deg, rgba(4,8,6,0.95) 60%, transparent)', display: 'flex', gap: 8 }}>
        <div style={{ width: 50, height: 50, borderRadius: 16, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 }}>{I.zap}</div>
        <div style={{ flex: 1, height: 50, borderRadius: 16, background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, fontWeight: 800, fontSize: 15, boxShadow: `0 14px 28px ${accent}66` }}>
          {I.plus} Ajouter de l'argent
        </div>
        <div style={{ width: 50, height: 50, borderRadius: 16, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 }}>{I.users}</div>
      </div>
    </DashFrame>
  );
}

// ════════════════════════════════════════════════════════════
//  FLOW DE CRÉATION (6 ÉTAPES)
// ════════════════════════════════════════════════════════════

function ObjCreateTopBar({ step, total, onBack, title }) {
  return (
    <div style={{ padding: '14px 16px 0', position: 'relative', zIndex: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
          {step === 1 ? <Icon d="M18 6 6 18M6 6l12 12" size={16} stroke={2.4} /> : I.back}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, letterSpacing: 0.5, textTransform: 'uppercase' }}>Nouvel objectif</div>
          <div style={{ fontSize: 13, fontWeight: 800, color: '#fff', marginTop: 1 }}>{title}</div>
        </div>
        <span style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, fontFamily: 'JetBrains Mono, monospace' }}>{step}/{total}</span>
      </div>
      <div style={{ marginTop: 12, display: 'flex', gap: 4 }}>
        {Array.from({ length: total }, (_, i) => (
          <div key={i} style={{ flex: 1, height: 3, borderRadius: 999, background: i < step ? EYESPAY.greenBright : 'rgba(255,255,255,0.10)', boxShadow: i < step ? `0 0 6px ${EYESPAY.greenBright}88` : 'none' }} />
        ))}
      </div>
    </div>
  );
}

// ─── ÉTAPE 1 · CHOIX DU MODÈLE ────────────────────────────────
function ObjCreate1Templates({ accent, selectedKey = 'voyage' }) {
  return (
    <DashFrame>
      <ObjCreateTopBar step={1} total={5} title="Quel objectif ?" />

      <div style={{ padding: '20px 16px 0' }}>
        <div style={{ fontSize: 24, fontWeight: 800, color: '#fff', letterSpacing: -0.6, lineHeight: 1.2, textWrap: 'balance' }}>
          Pour quoi tu veux <span style={{ color: accent }}>épargner</span> ?
        </div>
        <div style={{ marginTop: 6, fontSize: 12.5, color: EYESPAY.textSoft, lineHeight: 1.5, textWrap: 'pretty' }}>
          Choisis une catégorie ou crée la tienne. Tu pourras tout changer après.
        </div>
      </div>

      {/* Gallery 2-col */}
      <div style={{ padding: '20px 16px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {OBJ_TEMPLATES.map(t => {
          const selected = t.key === selectedKey;
          return (
            <div key={t.key} style={{
              height: 150, borderRadius: 22, overflow: 'hidden', position: 'relative',
              border: selected ? `2px solid ${accent}` : '1px solid rgba(255,255,255,0.08)',
              boxShadow: selected ? `0 14px 30px ${accent}33, 0 0 0 4px ${accent}1a` : 'none',
              transition: 'all 0.18s',
            }}>
              <ObjCover template={t.key} height={150} />
              <div style={{ position: 'absolute', inset: 0, padding: 12, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ width: 38, height: 38, borderRadius: 12, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{t.emoji}</div>
                  {selected && (
                    <div style={{ width: 22, height: 22, borderRadius: '50%', background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 4px 10px ${accent}88` }}>
                      <Icon d="M5 12l4 4 10-10" size={11} stroke={3} />
                    </div>
                  )}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', textShadow: '0 1px 4px rgba(0,0,0,0.4)' }}>{t.name}</div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.78)', marginTop: 1, textShadow: '0 1px 3px rgba(0,0,0,0.4)' }}>{t.suggest}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Custom row */}
      <div style={{ padding: '10px 16px 0' }}>
        <div style={{ padding: '14px 16px', borderRadius: 18, background: 'rgba(255,255,255,0.04)', border: '1.5px dashed rgba(255,255,255,0.20)', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(255,255,255,0.08)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{I.plus}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Objectif personnalisé</div>
            <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, marginTop: 1 }}>Définis tout depuis zéro</div>
          </div>
          <Icon d="m9 6 6 6-6 6" size={15} style={{ color: EYESPAY.textDim }} />
        </div>
      </div>

      <div style={{ padding: '20px 16px 30px' }}>
        <div style={{ padding: '14px 16px', borderRadius: 16, background: accent, color: '#06231a', fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: `0 16px 32px ${accent}55` }}>
          Continuer avec « Voyage » <Icon d="m9 6 6 6-6 6" size={15} stroke={2.6} />
        </div>
      </div>
    </DashFrame>
  );
}

// ─── ÉTAPE 2 · PERSONNALISER ──────────────────────────────────
function ObjCreate2Customize({ accent, template = 'voyage', name = 'Voyage à Dakar', emoji = '✈️' }) {
  const emojis = ['✈️', '🏖️', '🌴', '🗺️', '🎒', '📷', '🏝️', '🚂'];
  return (
    <DashFrame>
      <ObjCreateTopBar step={2} total={5} title="Personnaliser" />

      {/* Live preview cover */}
      <div style={{ padding: '16px 16px 0' }}>
        <div style={{ height: 160, borderRadius: 22, overflow: 'hidden', position: 'relative', border: `1px solid ${accent}55`, boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
          <ObjCover template={template} height={160} dim={0.05} />
          <div style={{ position: 'absolute', inset: 0, padding: 16, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
            <div style={{ display: 'inline-flex', alignSelf: 'flex-start', width: 44, height: 44, borderRadius: 14, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{emoji}</div>
            <div style={{ marginTop: 10, fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: -0.5, textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>{name}</div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div style={{ padding: '20px 16px 0' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 7 }}>Nom de l'objectif</div>
        <div style={{ padding: '14px 16px', borderRadius: 14, background: 'rgba(255,255,255,0.05)', border: `1.5px solid ${accent}88`, boxShadow: `0 0 0 4px ${accent}1a`, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ flex: 1, fontSize: 15, fontWeight: 700, color: '#fff' }}>{name}<span style={{ width: 2, height: 20, marginLeft: 1, background: accent, display: 'inline-block', verticalAlign: 'middle', animation: 'searchCaret 1s steps(2) infinite' }} /></span>
          <span style={{ fontSize: 10, color: EYESPAY.textMuted, fontFamily: 'JetBrains Mono, monospace' }}>{name.length}/40</span>
        </div>
      </div>

      <div style={{ padding: '18px 16px 0' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 9 }}>Icône</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 6 }}>
          {emojis.map(e => (
            <div key={e} style={{ aspectRatio: '1 / 1', borderRadius: 12, background: e === emoji ? accent : 'rgba(255,255,255,0.05)', border: e === emoji ? 'none' : '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, boxShadow: e === emoji ? `0 6px 14px ${accent}55` : 'none' }}>{e}</div>
          ))}
        </div>
      </div>

      <div style={{ padding: '18px 16px 0' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 9 }}>Couleur</div>
        <div style={{ display: 'flex', gap: 8 }}>
          {OBJ_TEMPLATES.map((t, i) => (
            <div key={t.key} style={{ width: 40, height: 40, borderRadius: '50%', background: `linear-gradient(135deg, oklch(0.65 0.18 ${t.hue}), oklch(0.4 0.16 ${t.hue + 22}))`, border: i === 0 ? '3px solid #fff' : '2px solid rgba(255,255,255,0.10)', cursor: 'pointer', boxShadow: i === 0 ? `0 6px 14px oklch(0.65 0.18 ${t.hue} / 50%)` : 'none' }} />
          ))}
        </div>
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 16px calc(20px + env(safe-area-inset-bottom))', background: 'linear-gradient(0deg, #040806 60%, transparent)' }}>
        <div style={{ padding: '14px 16px', borderRadius: 16, background: accent, color: '#06231a', fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: `0 16px 32px ${accent}55` }}>
          Continuer <Icon d="m9 6 6 6-6 6" size={15} stroke={2.6} />
        </div>
      </div>
    </DashFrame>
  );
}

// ─── ÉTAPE 3 · MONTANT ────────────────────────────────────────
function ObjCreate3Amount({ accent, template = 'voyage', amount = 290000 }) {
  const presets = [100000, 250000, 500000, 1000000];
  const keypad = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '000', '0', '⌫'];
  return (
    <DashFrame>
      <ObjCreateTopBar step={3} total={5} title="Combien ?" />

      {/* Mini preview chip */}
      <div style={{ padding: '14px 16px 0', display: 'flex', justifyContent: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 12px 5px 5px', borderRadius: 999, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)' }}>
          <div style={{ width: 24, height: 24, borderRadius: 7, background: `linear-gradient(135deg, oklch(0.65 0.18 ${templateOf(template).hue}), oklch(0.35 0.16 ${templateOf(template).hue + 22}))`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>{templateOf(template).emoji}</div>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>Voyage à Dakar</span>
        </div>
      </div>

      {/* Big amount */}
      <div style={{ padding: '36px 22px 0', textAlign: 'center', position: 'relative' }}>
        <div style={{ position: 'absolute', top: -40, left: '50%', transform: 'translateX(-50%)', width: 320, height: 320, borderRadius: '50%', background: `radial-gradient(circle, ${accent}26 0%, transparent 70%)`, filter: 'blur(30px)' }} />
        <div style={{ position: 'relative', fontSize: 11, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}>Combien tu vises ?</div>
        <div style={{ marginTop: 10, display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 8, position: 'relative' }}>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 52, fontWeight: 800, color: '#fff', letterSpacing: -2.4, lineHeight: 0.9 }}>{amount.toLocaleString('fr-FR')}</span>
          <span style={{ fontSize: 18, fontWeight: 700, color: EYESPAY.textSoft }}>F</span>
        </div>
        <div style={{ marginTop: 12, fontSize: 11.5, color: EYESPAY.textSoft, position: 'relative' }}>
          ≈ <b style={{ color: '#fff' }}>525 €</b> · soit <b style={{ color: '#fff' }}>5 800 F / mois</b> sur 12 mois
        </div>
      </div>

      {/* Presets */}
      <div style={{ padding: '22px 14px 0', display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
        {presets.map(v => (
          <span key={v} style={{ padding: '7px 12px', borderRadius: 999, fontSize: 11.5, fontWeight: 800, background: v === amount ? '#fff' : 'rgba(255,255,255,0.05)', color: v === amount ? '#06231a' : '#fff', border: v === amount ? 'none' : '1px solid rgba(255,255,255,0.10)' }}>
            {v >= 1000000 ? '1M F' : `${v / 1000}k F`}
          </span>
        ))}
      </div>

      {/* Keypad */}
      <div style={{ padding: '22px 24px 0', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
        {keypad.map((k, i) => (
          <div key={i} style={{ aspectRatio: '1.8 / 1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 700, color: '#fff', fontFamily: 'JetBrains Mono, monospace', borderRadius: 16, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.06)' }}>
            {k === '⌫' ? <Icon d="M21 19H8l-5-7 5-7h13zM12 9l6 6M18 9l-6 6" size={20} stroke={2} /> : k}
          </div>
        ))}
      </div>

      <div style={{ padding: '16px 16px 26px' }}>
        <div style={{ padding: '14px', borderRadius: 16, background: accent, color: '#06231a', fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: `0 16px 32px ${accent}55` }}>
          Continuer <Icon d="m9 6 6 6-6 6" size={15} stroke={2.6} />
        </div>
      </div>
    </DashFrame>
  );
}

// ─── ÉTAPE 4 · DATE LIMITE ────────────────────────────────────
function ObjCreate4Deadline({ accent, template = 'voyage' }) {
  const presets = [
    { l: '3 mois', sub: '~23k / sem', selected: false },
    { l: '6 mois', sub: '~11k / sem', selected: false },
    { l: '1 an', sub: '~5,5k / sem', selected: true },
    { l: '2 ans', sub: '~2,8k / sem', selected: false },
  ];

  // mini calendar grid
  const days = Array.from({ length: 35 }, (_, i) => i - 3); // offset for first row
  const selectedDay = 27;
  return (
    <DashFrame>
      <ObjCreateTopBar step={4} total={5} title="Quand ?" />

      <div style={{ padding: '16px 16px 0', textAlign: 'center' }}>
        <div style={{ fontSize: 24, fontWeight: 800, color: '#fff', letterSpacing: -0.6, lineHeight: 1.2 }}>Tu veux y arriver <span style={{ color: accent }}>quand</span> ?</div>
        <div style={{ marginTop: 6, fontSize: 12.5, color: EYESPAY.textSoft }}>On calcule le rythme d'épargne idéal pour toi.</div>
      </div>

      {/* Big projected card */}
      <div style={{ padding: '20px 16px 0' }}>
        <div style={{ padding: 18, borderRadius: 22, background: `linear-gradient(155deg, ${accent}22, rgba(255,255,255,0.03))`, border: `1px solid ${accent}55`, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -40, right: -40, width: 180, height: 180, borderRadius: '50%', background: `radial-gradient(circle, ${accent}44 0%, transparent 70%)`, filter: 'blur(15px)' }} />
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 10, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7 }}>Date d'arrivée</div>
              <div style={{ marginTop: 4, fontSize: 28, fontWeight: 800, color: '#fff', letterSpacing: -0.6 }}>27 Mai 2027</div>
              <div style={{ marginTop: 4, fontSize: 11.5, color: EYESPAY.textSoft }}>Dans <b style={{ color: accent }}>52 semaines</b></div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.5 }}>Pour y arriver</div>
              <div style={{ marginTop: 2, fontFamily: 'JetBrains Mono, monospace', fontSize: 16, fontWeight: 800, color: '#fff' }}>5 500 F</div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>par semaine</div>
            </div>
          </div>
        </div>
      </div>

      {/* Presets */}
      <div style={{ padding: '18px 16px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 7 }}>
          {presets.map((p, i) => (
            <div key={i} style={{ padding: '11px 6px', borderRadius: 14, background: p.selected ? '#fff' : 'rgba(255,255,255,0.04)', color: p.selected ? '#06231a' : '#fff', border: p.selected ? 'none' : '1px solid rgba(255,255,255,0.08)', textAlign: 'center', boxShadow: p.selected ? `0 8px 18px rgba(255,255,255,0.18)` : 'none' }}>
              <div style={{ fontSize: 12.5, fontWeight: 800 }}>{p.l}</div>
              <div style={{ fontSize: 9.5, marginTop: 2, opacity: 0.65, fontWeight: 700 }}>{p.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Calendar */}
      <div style={{ padding: '18px 16px 0' }}>
        <div style={{ padding: 14, borderRadius: 18, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <Icon d="m15 18-6-6 6-6" size={16} style={{ color: EYESPAY.textSoft }} />
            <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Mai 2027</div>
            <Icon d="m9 18 6-6-6-6" size={16} style={{ color: EYESPAY.textSoft }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 4 }}>
            {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => <div key={i} style={{ fontSize: 9, fontWeight: 700, color: EYESPAY.textMuted, textAlign: 'center', padding: 4 }}>{d}</div>)}
            {days.map(d => {
              const valid = d > 0 && d <= 31;
              const isSel = d === selectedDay;
              return (
                <div key={d} style={{ aspectRatio: '1 / 1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: isSel ? 800 : 600, color: isSel ? '#06231a' : (valid ? '#fff' : EYESPAY.textDim), background: isSel ? accent : 'transparent', borderRadius: '50%', boxShadow: isSel ? `0 4px 10px ${accent}66` : 'none' }}>
                  {valid ? d : ''}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 16px calc(20px + env(safe-area-inset-bottom))', background: 'linear-gradient(0deg, #040806 60%, transparent)' }}>
        <div style={{ padding: '14px', borderRadius: 16, background: accent, color: '#06231a', fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: `0 16px 32px ${accent}55` }}>
          Continuer <Icon d="m9 6 6 6-6 6" size={15} stroke={2.6} />
        </div>
      </div>
    </DashFrame>
  );
}

// ─── ÉTAPE 5 · PLAN D'ÉPARGNE ─────────────────────────────────
function ObjCreate5Plan({ accent, template = 'voyage' }) {
  return (
    <DashFrame>
      <ObjCreateTopBar step={5} total={5} title="Plan d'épargne" />

      <div style={{ padding: '16px 16px 0', textAlign: 'center' }}>
        <div style={{ fontSize: 24, fontWeight: 800, color: '#fff', letterSpacing: -0.6, lineHeight: 1.2 }}>Comment tu veux <span style={{ color: accent }}>épargner</span> ?</div>
      </div>

      {/* Frequency */}
      <div style={{ padding: '20px 16px 0' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 9 }}>Versement auto</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 7 }}>
          {[
            { l: 'Chaque semaine', sub: '5 500 F', selected: true },
            { l: 'Chaque mois', sub: '24 000 F' },
            { l: 'Manuel', sub: 'Quand tu veux' },
          ].map((p, i) => (
            <div key={i} style={{ padding: '12px 6px', borderRadius: 14, background: p.selected ? `${accent}1a` : 'rgba(255,255,255,0.04)', border: p.selected ? `1.5px solid ${accent}` : '1px solid rgba(255,255,255,0.06)', textAlign: 'center', boxShadow: p.selected ? `0 0 0 4px ${accent}1a` : 'none' }}>
              <div style={{ fontSize: 11.5, fontWeight: 800, color: p.selected ? accent : '#fff' }}>{p.l}</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#fff', marginTop: 4, fontFamily: 'JetBrains Mono, monospace' }}>{p.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Sources */}
      <div style={{ padding: '20px 16px 0' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 9 }}>Source des versements</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          {[
            { l: 'Portefeuille Eyespay', sub: 'Solde : 240 800 F', on: true, ic: <Icon d="M2 7h20v13H2zM2 7l4-4h12l4 4M8 13h2" size={18} />, tint: accent },
            { l: 'Round-up (arrondi)', sub: 'Arrondit chaque dépense', on: true, ic: I.zap, tint: EYESPAY.yellow },
            { l: 'Orange Money', sub: 'Auto-débit mensuel', on: false, ic: <span style={{ fontFamily: 'JetBrains Mono, monospace', fontWeight: 800 }}>OM</span>, tint: '#ff7a00' },
          ].map((s, i) => (
            <div key={i} style={{ padding: '12px 13px', borderRadius: 14, background: s.on ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: `${s.tint}1f`, color: s.tint, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13 }}>{s.ic}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>{s.l}</div>
                <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, marginTop: 1 }}>{s.sub}</div>
              </div>
              {/* iOS toggle */}
              <div style={{ width: 46, height: 28, borderRadius: 999, background: s.on ? accent : 'rgba(255,255,255,0.10)', position: 'relative', transition: 'background 0.2s', flexShrink: 0 }}>
                <div style={{ position: 'absolute', top: 2, left: s.on ? 20 : 2, width: 24, height: 24, borderRadius: '50%', background: '#fff', boxShadow: '0 2px 6px rgba(0,0,0,0.3)', transition: 'left 0.2s' }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Protection */}
      <div style={{ padding: '20px 16px 0' }}>
        <div style={{ padding: '14px', borderRadius: 16, background: `linear-gradient(135deg, ${accent}1a, rgba(255,255,255,0.02))`, border: `1px solid ${accent}33`, display: 'flex', alignItems: 'center', gap: 12 }}>
          <Icon d="M12 2 4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6z" size={22} style={{ color: accent, flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Coffre verrouillé</div>
            <div style={{ fontSize: 10.5, color: EYESPAY.textSoft, marginTop: 1, lineHeight: 1.4 }}>L'argent reste bloqué jusqu'à la date d'objectif (déblocage anticipé 24h).</div>
          </div>
          <div style={{ width: 46, height: 28, borderRadius: 999, background: accent, position: 'relative' }}>
            <div style={{ position: 'absolute', top: 2, left: 20, width: 24, height: 24, borderRadius: '50%', background: '#fff', boxShadow: '0 2px 6px rgba(0,0,0,0.3)' }} />
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 16px calc(20px + env(safe-area-inset-bottom))', background: 'linear-gradient(0deg, #040806 60%, transparent)' }}>
        <div style={{ padding: '14px', borderRadius: 16, background: accent, color: '#06231a', fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: `0 16px 32px ${accent}55` }}>
          Lancer mon objectif <Icon d="m9 6 6 6-6 6" size={15} stroke={2.6} />
        </div>
      </div>
    </DashFrame>
  );
}

// ─── ÉTAPE 6 · SUCCÈS ────────────────────────────────────────
function ObjCreate6Success({ accent, template = 'voyage' }) {
  return (
    <DashFrame>
      {/* Cover */}
      <div style={{ position: 'relative', height: 440 }}>
        <ObjCover template={template} height={440} dim={0.1} />

        {/* Confetti */}
        <svg width="100%" height="400" viewBox="0 0 390 400" style={{ position: 'absolute', top: 0, left: 0 }}>
          {[...Array(28)].map((_, i) => {
            const x = (i * 53 + 17) % 380;
            const y = 30 + ((i * 91) % 360);
            const c = ['#fff', accent, EYESPAY.yellow, '#ff9b87', '#a78bfa'][i % 5];
            const r = i % 5 === 0 ? 4 : 2;
            return <circle key={i} cx={x} cy={y} r={r} fill={c} opacity={0.7 + (i % 3) * 0.1} />;
          })}
        </svg>

        {/* Big check badge */}
        <div style={{ position: 'absolute', left: '50%', top: 110, transform: 'translateX(-50%)' }}>
          <div style={{ width: 96, height: 96, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 22px 60px ${accent}88` }}>
            <Icon d="M5 12l4 4 10-10" size={48} stroke={3.2} style={{ color: accent }} />
          </div>
        </div>

        <div style={{ position: 'absolute', left: 22, right: 22, bottom: 28, textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.9)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1, textShadow: '0 1px 4px rgba(0,0,0,0.5)' }}>C'est parti</div>
          <div style={{ marginTop: 6, fontSize: 28, fontWeight: 800, color: '#fff', letterSpacing: -0.6, lineHeight: 1.1, textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}>Voyage à Dakar est lancé 🎉</div>
        </div>
      </div>

      {/* Recap */}
      <div style={{ padding: '20px 16px 0' }}>
        <div style={{ padding: 14, borderRadius: 18, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
          {[
            { l: 'Objectif', v: '290 000 F' },
            { l: 'Date d\'arrivée', v: '27 Mai 2027' },
            { l: 'Versement auto', v: '5 500 F / sem.' },
            { l: 'Sources', v: 'Portefeuille + Round-up' },
            { l: 'Coffre verrouillé', v: '✓ Activé', tint: accent },
          ].map((r, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 0', borderTop: i > 0 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
              <span style={{ fontSize: 12, color: EYESPAY.textMuted, fontWeight: 600 }}>{r.l}</span>
              <span style={{ fontSize: 13, color: r.tint || '#fff', fontWeight: 800, fontFamily: r.v.includes('F') ? 'JetBrains Mono, monospace' : 'inherit' }}>{r.v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quests */}
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.7, marginBottom: 8 }}>Premiers pas</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          {[
            { ic: I.plus, l: 'Faire le 1er versement', s: 'Démarrer fort · facultatif', tint: accent },
            { ic: I.users, l: 'Inviter un proche', s: 'Pour épargner ensemble', tint: EYESPAY.yellow },
          ].map((a, i) => (
            <div key={i} style={{ padding: '11px 13px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 11 }}>
              <div style={{ width: 36, height: 36, borderRadius: 11, background: `${a.tint}1f`, color: a.tint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{a.ic}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 12.5, fontWeight: 800, color: '#fff' }}>{a.l}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{a.s}</div>
              </div>
              <Icon d="m9 6 6 6-6 6" size={14} style={{ color: EYESPAY.textDim }} />
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, padding: '14px 16px calc(20px + env(safe-area-inset-bottom))', background: 'linear-gradient(0deg, #040806 60%, transparent)' }}>
        <div style={{ padding: '14px', borderRadius: 16, background: '#fff', color: '#06231a', fontWeight: 800, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: '0 16px 32px rgba(255,255,255,0.2)' }}>
          Voir mon objectif <Icon d="m9 6 6 6-6 6" size={15} stroke={2.6} />
        </div>
      </div>
    </DashFrame>
  );
}

Object.assign(window, {
  OBJ_TEMPLATES, templateOf, ObjCover, ObjectifMainV2,
  ObjCreate1Templates, ObjCreate2Customize, ObjCreate3Amount, ObjCreate4Deadline, ObjCreate5Plan, ObjCreate6Success,
});
