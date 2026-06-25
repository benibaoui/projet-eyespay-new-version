// Eyespay — Dashboard new-user · VARIATION 3 · "Progressive · Quêtes"
// Thèse : gamification. Une barre de progression globale sticky en haut.
// Chaque section porte un badge "Étape N · +R XOF" et un état (verrouillé /
// en cours / fait). Le user comprend en un coup d'œil : "1/8 étapes faites,
// quelle est la prochaine, combien je gagne". On reste sur la même mise en
// page ; ce sont les chips + la couleur d'accent qui font tout le travail.

// ── Petite chip "Étape N · +reward"
function StepChip({ n, reward, accent, state = 'todo' }) {
  const styles = {
    done: { bg: `${accent}26`, fg: accent, border: `${accent}55`, icon: <Icon d="M5 12l4 4 10-10" size={10} stroke={3} /> },
    todo: { bg: 'rgba(255,255,255,0.06)', fg: '#fff', border: 'rgba(255,255,255,0.18)', icon: null },
    locked: { bg: 'rgba(255,255,255,0.03)', fg: EYESPAY.textDim, border: 'rgba(255,255,255,0.08)', icon: <Icon d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4" size={10} stroke={2} /> },
  }[state];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '3px 9px', borderRadius: 999,
      background: styles.bg, color: styles.fg,
      border: `1px solid ${styles.border}`,
      fontSize: 10, fontWeight: 800, letterSpacing: 0.4, textTransform: 'uppercase', whiteSpace: 'nowrap',
    }}>
      {styles.icon}
      Étape {n}
      {reward && <span style={{ opacity: 0.7 }}>· +{reward}</span>}
    </span>
  );
}

// ── Header de section avec chip d'étape
function V3SectionHead({ eyebrow, title, step, reward, state, accent }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
      <div>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>{eyebrow}</div>
        <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>{title}</div>
      </div>
      <StepChip n={step} reward={reward} state={state} accent={accent} />
    </div>
  );
}

// ── Hero — progression globale sticky
function V3Hero({ accent }) {
  const done = 1, total = 8, pct = done / total;
  return (
    <div style={{ position: 'relative' }}>
      <DashHeroBg accent={accent} />
      <DashTopBar accent={accent} />

      <div style={{ position: 'relative', padding: '26px 22px 0', color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 13, opacity: 0.78, fontWeight: 500 }}>Mon parcours</span>
          <span style={{
            padding: '3px 9px', borderRadius: 999,
            background: `${EYESPAY.yellow}26`, border: `1px solid ${EYESPAY.yellow}55`,
            fontSize: 10, fontWeight: 800, color: EYESPAY.yellow,
          }}>🔥 Jour 1</span>
        </div>

        <div style={{ marginTop: 8, display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span style={{ fontSize: 56, fontWeight: 800, letterSpacing: -2.2, lineHeight: 0.95 }}>{done}<span style={{ opacity: 0.45 }}>/{total}</span></span>
          <span style={{ fontSize: 18, opacity: 0.65, fontWeight: 700 }}>étapes</span>
        </div>

        {/* segmented progress */}
        <div style={{ marginTop: 14, display: 'flex', gap: 4 }}>
          {Array.from({ length: total }, (_, i) => (
            <div key={i} style={{
              flex: 1, height: 5, borderRadius: 999,
              background: i < done ? accent : 'rgba(255,255,255,0.16)',
              boxShadow: i < done ? `0 0 8px ${accent}88` : 'none',
            }} />
          ))}
        </div>

        <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'rgba(255,255,255,0.78)' }}>
          <Icon d="M12 8v4l3 2M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" size={12} />
          Termine pour gagner <b style={{ color: EYESPAY.yellow }}>+8 000 XOF</b>
        </div>
      </div>
      <div style={{ height: 60 }} />
    </div>
  );
}

// ── Account switcher — pastille d'état sur chaque
function V3Accounts({ accent }) {
  const accs = [
    { label: 'Portefeuille', emoji: '💳', state: 'À activer', dot: EYESPAY.yellow },
    { label: 'Épargne',      emoji: '🌱', state: '+500',      dot: 'rgba(255,255,255,0.3)' },
    { label: 'Tontine',      emoji: '👥', state: '+1k',       dot: 'rgba(255,255,255,0.3)' },
  ];
  return (
    <div style={{ marginTop: -28, padding: '0 16px', position: 'relative', zIndex: 4 }}>
      <div style={{
        display: 'flex', gap: 4, padding: 4, borderRadius: 18,
        background: 'rgba(10, 26, 19, 0.78)',
        backdropFilter: 'blur(24px) saturate(160%)',
        border: '1px solid rgba(255,255,255,0.10)',
        boxShadow: '0 18px 40px rgba(0,0,0,0.45)',
      }}>
        {accs.map((a, i) => {
          const active = i === 0;
          return (
            <div key={a.label} style={{
              flex: 1, padding: '8px 4px', borderRadius: 14,
              background: active ? '#fff' : 'transparent',
              color: active ? '#06231a' : 'rgba(255,255,255,0.65)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
              position: 'relative',
              boxShadow: active ? `0 6px 14px ${accent}40` : 'none',
            }}>
              <span style={{ position: 'absolute', top: 5, right: 7, width: 6, height: 6, borderRadius: '50%', background: a.dot }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ fontSize: 12 }}>{a.emoji}</span>
                <span style={{ fontSize: 10, fontWeight: 800, whiteSpace: 'nowrap' }}>{a.label}</span>
              </div>
              <span style={{ fontSize: 11, fontWeight: 800, whiteSpace: 'nowrap', opacity: active ? 1 : 0.75 }}>{a.state}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── KPIs → étape "Activer mon portefeuille" + reward visible
function V3Kpis({ accent }) {
  return (
    <div style={{ padding: '14px 16px 0' }}>
      <div style={{
        padding: 14, borderRadius: 16,
        background: `linear-gradient(135deg, ${accent}1f, rgba(255,255,255,0.03))`,
        border: `1.5px solid ${accent}`,
        boxShadow: `0 0 0 4px ${accent}1a`,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{ width: 40, height: 40, borderRadius: 12, background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{I.plus}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <StepChip n={2} reward="5 000" state="todo" accent={accent} />
          </div>
          <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', marginTop: 5 }}>Active ton portefeuille</div>
          <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, marginTop: 1 }}>1er dépôt 2 000+ XOF · bonus crédité auto</div>
        </div>
        <div style={{ padding: '8px 12px', borderRadius: 999, background: '#fff', color: '#06231a', fontSize: 11.5, fontWeight: 800, whiteSpace: 'nowrap' }}>Commencer</div>
      </div>
    </div>
  );
}

// ── Quick actions — chacune porte sa chip d'étape
function V3QuickActions({ accent }) {
  return (
    <div style={{ marginTop: 22, padding: '0 22px' }}>
      <V3SectionHead eyebrow="Actions rapides" title="Tes 1res missions" step={3} reward="1 000" state="locked" accent={accent} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
        {[
          { l: 'Envoyer', ic: I.send, c: accent, locked: true, r: '+500' },
          { l: 'Recevoir', ic: I.arrowDL, c: EYESPAY.yellow, r: '+200' },
          { l: 'Payer', ic: I.qr, c: EYESPAY.blue, locked: true, r: '+300' },
          { l: 'Recharger', ic: I.plus, c: EYESPAY.rose, hot: true, r: '+5k' },
        ].map((a, i) => (
          <div key={i} style={{
            padding: '12px 4px 8px', borderRadius: 16,
            background: a.hot ? `${a.c}1f` : 'rgba(255,255,255,0.045)',
            border: a.hot ? `1px solid ${a.c}88` : '1px solid rgba(255,255,255,0.08)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
            position: 'relative', opacity: a.locked ? 0.5 : 1,
          }}>
            {a.locked && (
              <span style={{ position: 'absolute', top: 5, right: 5, color: EYESPAY.textDim }}>
                <Icon d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4" size={11} stroke={2} />
              </span>
            )}
            <div style={{ width: 32, height: 32, borderRadius: 11, background: `${a.c}1f`, color: a.c, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{a.ic}</div>
            <span style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.82)' }}>{a.l}</span>
            <span style={{ fontSize: 9, fontWeight: 800, color: a.c, fontFamily: 'JetBrains Mono, monospace' }}>{a.r}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Bento Insights → 2 mini-quêtes
function V3Insights({ accent }) {
  return (
    <div style={{ marginTop: 22, padding: '0 22px', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 10 }}>
      <div style={{ padding: 14, borderRadius: 20, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', position: 'relative', overflow: 'hidden' }}>
        <StepChip n={4} reward="500" state="locked" accent={accent} />
        <div style={{ marginTop: 10, fontSize: 13, fontWeight: 800, color: '#fff', letterSpacing: -0.2 }}>Recharge & dépense</div>
        <div style={{ marginTop: 4, fontSize: 10.5, color: EYESPAY.textSoft, lineHeight: 1.4 }}>Tu débloques ton graphique d'activité dès la 1re semaine.</div>
        <svg width="132" height="36" viewBox="0 0 132 36" style={{ marginTop: 8 }}>
          <path d="M0 30 Q 33 24 66 26 T 132 14" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.6" strokeDasharray="4 4" />
        </svg>
      </div>
      <div style={{
        padding: 14, borderRadius: 20,
        background: 'linear-gradient(160deg, rgba(250,204,21,0.16), rgba(250,204,21,0.04))',
        border: '1px solid rgba(250,204,21,0.30)',
        position: 'relative', textAlign: 'center',
      }}>
        <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
          <StepChip n={5} reward="1k" state="locked" accent={accent} />
        </div>
        <svg width="60" height="60" viewBox="0 0 80 80" style={{ marginTop: 8 }}>
          <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(250,204,21,0.25)" strokeWidth="6" strokeDasharray="4 5" />
          <text x="40" y="46" textAnchor="middle" fill={EYESPAY.yellow} fontSize="18" fontWeight="800">+</text>
        </svg>
        <div style={{ fontSize: 11, fontWeight: 800, color: EYESPAY.yellow, marginTop: 4 }}>Objectif</div>
      </div>
    </div>
  );
}

// ── Tontines → étape "Rejoindre la 1re" avec liste compacte
function V3Tontines({ accent }) {
  return (
    <div style={{ marginTop: 22, padding: '0 22px' }}>
      <V3SectionHead eyebrow="Tontines" title="Rejoindre une tontine" step={6} reward="2 000" state="todo" accent={accent} />

      <div style={{
        padding: 14, borderRadius: 18,
        background: `linear-gradient(135deg, ${accent}22, rgba(255,255,255,0.03))`,
        border: `1px solid ${accent}55`,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: `${accent}26`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{I.users}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>12 tontines ouvertes</div>
          <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, marginTop: 1 }}>Près de Treichville · à partir de 5 000 XOF</div>
        </div>
        <div style={{ padding: '6px 11px', borderRadius: 999, background: accent, color: '#06231a', fontSize: 11, fontWeight: 800 }}>Voir</div>
      </div>

      <div style={{ marginTop: 8, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {[
          { name: 'Découvrir', tint: EYESPAY.blue, ic: I.search },
          { name: 'Créer', tint: EYESPAY.yellow, ic: I.plus },
        ].map((t, i) => (
          <div key={i} style={{ padding: 12, borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: `${t.tint}22`, color: t.tint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{t.ic}</div>
            <div style={{ flex: 1, fontSize: 12, fontWeight: 800, color: '#fff' }}>{t.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Boutiques → liste + étape "1er paiement"
function V3Boutiques({ accent }) {
  const shops = [
    { name: 'Marché Akwaba', cat: 'Alimentation', km: '0.4 km', off: '-10%', hue: 145 },
    { name: 'Coumba Café', cat: 'Resto', km: '0.8 km', off: 'Cashback', hue: 30 },
    { name: 'Pharmacie Plus', cat: 'Santé', km: '1.2 km', off: null, hue: 200 },
  ];
  return (
    <div style={{ marginTop: 22 }}>
      <div style={{ padding: '0 22px' }}>
        <V3SectionHead eyebrow="Près de toi" title="1er paiement boutique" step={7} reward="1 000" state="locked" accent={accent} />
      </div>
      <div style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '0 22px 4px', scrollSnapType: 'x mandatory' }}>
        {shops.map((s, i) => (
          <div key={i} style={{ flexShrink: 0, width: 180, borderRadius: 18, overflow: 'hidden', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', scrollSnapAlign: 'start', opacity: 0.7 }}>
            <div style={{ height: 90, position: 'relative', background: `linear-gradient(135deg, oklch(0.65 0.18 ${s.hue}), oklch(0.35 0.20 ${s.hue + 40}))`, display: 'flex', alignItems: 'flex-end', padding: 8 }}>
              {s.off && <span style={{ padding: '3px 8px', borderRadius: 999, background: accent, color: '#06231a', fontSize: 10, fontWeight: 800, position: 'relative' }}>{s.off}</span>}
            </div>
            <div style={{ padding: '10px 12px' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{s.name}</div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 2 }}>{s.cat} · {s.km}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Activité amis → étape parrainage
function V3Social({ accent }) {
  return (
    <div style={{ marginTop: 22, padding: '0 22px' }}>
      <V3SectionHead eyebrow="Activité" title="Active ton cercle" step={8} reward="1 000" state="todo" accent={accent} />
      <div style={{
        padding: 14, borderRadius: 18,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{ position: 'relative', display: 'flex' }}>
          {['?', '+', '?'].map((n, i) => (
            <div key={i} style={{ marginLeft: i ? -10 : 0, width: 32, height: 32, borderRadius: '50%', background: `oklch(0.45 0.1 ${30 + i * 60})`, border: '2px solid #0a1410', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.7)', fontWeight: 800, fontSize: 13 }}>{n}</div>
          ))}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12.5, fontWeight: 800, color: '#fff' }}>Inviter un ami</div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>+1 000 chacun à son 1er dépôt</div>
        </div>
        <div style={{ padding: '6px 11px', borderRadius: 999, background: 'rgba(255,255,255,0.08)', color: '#fff', fontSize: 11, fontWeight: 800 }}>Inviter</div>
      </div>
    </div>
  );
}

// ── Transactions → carte récompense finale + ghost rows
function V3Transactions({ accent }) {
  return (
    <div style={{ marginTop: 22, padding: '0 22px 110px' }}>
      <DashSectionHead eyebrow="Récompense" title="À la fin du parcours" accent={accent} />
      <div style={{
        padding: 16, borderRadius: 20,
        background: `linear-gradient(135deg, ${EYESPAY.yellow}26, ${accent}1a)`,
        border: `1.5px dashed ${EYESPAY.yellow}88`,
        display: 'flex', alignItems: 'center', gap: 14,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -30, right: -30, width: 130, height: 130, borderRadius: '50%', background: `radial-gradient(circle, ${EYESPAY.yellow}44 0%, transparent 70%)` }} />
        <div style={{ fontSize: 36, position: 'relative' }}>🏆</div>
        <div style={{ flex: 1, position: 'relative' }}>
          <div style={{ fontSize: 10, color: EYESPAY.yellowSoft, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8 }}>Bonus final</div>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', letterSpacing: -0.3, marginTop: 2 }}>+8 000 XOF</div>
          <div style={{ fontSize: 10.5, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>Quand tu termines les 8 étapes du parcours</div>
        </div>
      </div>

      {/* ghost transactions hint */}
      <div style={{ marginTop: 12, fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>Historique</div>
      {[0, 1, 2].map(i => (
        <div key={i} style={{ marginTop: 6, padding: '12px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', gap: 12, opacity: 0.45 }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: 'rgba(255,255,255,0.05)' }} />
          <div style={{ flex: 1 }}>
            <div style={{ height: 9, width: '55%', borderRadius: 5, background: 'rgba(255,255,255,0.08)' }} />
            <div style={{ marginTop: 4, height: 7, width: '30%', borderRadius: 5, background: 'rgba(255,255,255,0.06)' }} />
          </div>
        </div>
      ))}
    </div>
  );
}

function DashEmptyV3() {
  const accent = EYESPAY.greenBright;
  return (
    <DashFrame>
      <V3Hero accent={accent} />
      <V3Accounts accent={accent} />
      <V3Kpis accent={accent} />
      <V3QuickActions accent={accent} />
      <V3Insights accent={accent} />
      <V3Tontines accent={accent} />
      <V3Boutiques accent={accent} />
      <V3Social accent={accent} />
      <V3Transactions accent={accent} />
    </DashFrame>
  );
}

Object.assign(window, { DashEmptyV3 });
