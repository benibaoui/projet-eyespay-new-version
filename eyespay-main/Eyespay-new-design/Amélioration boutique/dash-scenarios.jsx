// Eyespay — Dashboard new-user · SCÉNARIOS adaptatifs
// Le user arrive d'un écran "3 actions" (dépôt · tontine · vérif) où il peut
// passer 1 étape. Vérif est gérée ailleurs → 2 variables seulement :
//   hasDeposit  (oui/non)
//   hasTontine  (oui/non)
// → 3 scénarios à dashboarder. La vocabulaire : V2 (gros blocs illustrés) +
//   chips "Étape · +récompense" de V3, MAIS jamais de cadenas. Les sections
//   non remplies sont des invitations sympas, tout reste cliquable.

// ── ATOMES ───────────────────────────────────────────────────

// Chip "À FAIRE · +5 000" en haut à droite d'une section
function RewardChip({ label = 'À faire', reward, tone = 'yellow' }) {
  const tones = {
    yellow: { bg: `${EYESPAY.yellow}22`, fg: EYESPAY.yellow, border: `${EYESPAY.yellow}55` },
    green:  { bg: `${EYESPAY.greenBright}26`, fg: EYESPAY.greenBright, border: `${EYESPAY.greenBright}55` },
  };
  const t = tones[tone];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: '3px 9px', borderRadius: 999,
      background: t.bg, color: t.fg, border: `1px solid ${t.border}`,
      fontSize: 10, fontWeight: 800, letterSpacing: 0.4, textTransform: 'uppercase', whiteSpace: 'nowrap',
    }}>
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: t.fg, boxShadow: `0 0 6px ${t.fg}` }} />
      {label}{reward && <span style={{ opacity: 0.75 }}>· +{reward}</span>}
    </span>
  );
}

// En-tête de section avec chip optionnel
function ScenHead({ eyebrow, title, action, reward, rewardTone, accent }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
      <div>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>{eyebrow}</div>
        <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>{title}</div>
      </div>
      {reward
        ? <RewardChip reward={reward} tone={rewardTone || 'yellow'} />
        : (action && <span style={{ fontSize: 12, color: accent, fontWeight: 600 }}>{action} →</span>)}
    </div>
  );
}

// Bloc d'invitation illustré (V2 vibe) — pour les sections non remplies
function PromptBlock({ illus, eyebrow, title, sub, ctaLabel, ctaTone = 'light', accent, reward }) {
  return (
    <div style={{
      padding: 16, borderRadius: 22,
      background: `linear-gradient(135deg, ${accent}22, rgba(255,255,255,0.03))`,
      border: `1px solid ${accent}44`,
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', top: -30, right: -30, width: 130, height: 130, borderRadius: '50%', background: `radial-gradient(circle, ${accent}44 0%, transparent 70%)` }} />
      <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-start', gap: 14 }}>
        <div style={{ flexShrink: 0 }}>{illus}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 10, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.6 }}>{eyebrow}</span>
            {reward && <RewardChip reward={reward} tone="green" label="Bonus" />}
          </div>
          <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', letterSpacing: -0.3, marginTop: 4, lineHeight: 1.2 }}>{title}</div>
          {sub && <div style={{ marginTop: 4, fontSize: 11, color: EYESPAY.textSoft, lineHeight: 1.45 }}>{sub}</div>}
        </div>
      </div>
      <div style={{ marginTop: 14, position: 'relative' }}>
        <div style={{
          padding: '11px 16px', borderRadius: 14,
          background: ctaTone === 'green' ? accent : '#fff',
          color: '#06231a', fontWeight: 800, fontSize: 13,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          boxShadow: `0 10px 24px ${accent}40`,
        }}>{ctaLabel} <Icon d="m9 6 6 6-6 6" size={13} stroke={2.6} /></div>
      </div>
    </div>
  );
}

// ── ILLUSTRATIONS (compactes, brand-tinted) ───────────────────
function IllusDeposit({ accent, dark }) {
  const c = dark ? '#06231a' : accent;
  const fill = dark ? 'rgba(255,255,255,0.25)' : `${accent}26`;
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="6" y="18" width="52" height="36" rx="8" fill={fill} stroke={c} strokeWidth="1.5" />
      <path d="M6 28 Q 32 18 58 28" stroke={c} strokeWidth="1.5" fill="none" opacity="0.4" />
      <circle cx="46" cy="38" r="5" fill={c} />
      <rect x="14" y="10" width="32" height="10" rx="4" fill="#fff" opacity="0.85" />
      <path d="M22 38v4M28 38v6M16 38v3" stroke={c} strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />
    </svg>
  );
}

function IllusTontine({ accent }) {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <circle cx="22" cy="24" r="9" fill={`${accent}55`} stroke={accent} strokeWidth="1.5" />
      <circle cx="42" cy="24" r="9" fill={`${accent}33`} stroke={accent} strokeWidth="1.5" />
      <circle cx="32" cy="40" r="11" fill={accent} />
      <path d="M14 56c2-8 8-12 18-12s16 4 18 12" stroke={accent} strokeWidth="1.5" fill="none" />
      <path d="M28 40l3 3 5-5" stroke="#06231a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ── HERO — solde 0 OU solde + sparkline ───────────────────────
function ScenHero({ hasDeposit, accent }) {
  return (
    <div style={{ position: 'relative' }}>
      <DashHeroBg accent={accent} />
      <DashTopBar accent={accent} />

      <div style={{ position: 'relative', padding: '32px 26px 0', color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 13, opacity: 0.78, fontWeight: 500 }}>Solde total</span>
          <span style={{ padding: '3px 9px', borderRadius: 999, background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.18)', fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.85)' }}>XOF</span>
          <div style={{ marginLeft: 'auto', width: 32, height: 32, borderRadius: '50%', background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>{I.eye}</div>
        </div>
        <div style={{ marginTop: 6, display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span style={{ fontSize: 56, fontWeight: 800, letterSpacing: -2.2, lineHeight: 0.95 }}>
            {hasDeposit ? '15 000' : '0'}
          </span>
          <span style={{ fontSize: 18, opacity: 0.65, fontWeight: 700 }}>XOF</span>
        </div>

        <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 10 }}>
          {hasDeposit ? (
            <>
              <Sparkline data={[2, 3, 4, 5, 7, 9, 12, 15]} w={56} h={18} color={EYESPAY.greenLime} />
              <span style={{ fontSize: 12, fontWeight: 700, color: EYESPAY.greenLime }}>+15 000</span>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)' }}>aujourd'hui · 🎁 bonus +5 000 inclus</span>
            </>
          ) : (
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 5,
              padding: '3px 9px', borderRadius: 999,
              background: 'rgba(0,0,0,0.32)', border: `1px solid ${EYESPAY.yellow}55`,
              fontSize: 10, fontWeight: 800, color: EYESPAY.yellow,
            }}>🎁 +5 000 quand tu déposes</span>
          )}
        </div>
      </div>
      <div style={{ height: 60 }} />
    </div>
  );
}

// ── ACCOUNT SWITCHER — reflète l'état réel ─────────────────────
function ScenAccounts({ hasDeposit, hasTontine, accent }) {
  const accs = [
    { label: 'Portefeuille', emoji: '💳', short: hasDeposit ? '15 000' : '0 XOF' },
    { label: 'Épargne',      emoji: '🌱', short: 'Créer' },
    { label: 'Tontine',      emoji: '👥', short: hasTontine ? '25 000' : 'Rejoindre' },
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
              boxShadow: active ? `0 6px 14px ${accent}40` : 'none',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ fontSize: 12 }}>{a.emoji}</span>
                <span style={{ fontSize: 10, fontWeight: 800, whiteSpace: 'nowrap' }}>{a.label}</span>
              </div>
              <span style={{ fontSize: 11, fontWeight: 800, whiteSpace: 'nowrap', opacity: active ? 1 : 0.75 }}>{a.short}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── KPIs — si pas de dépôt = bloc "1er dépôt"; sinon = chiffres
function ScenKpis({ hasDeposit, accent }) {
  if (!hasDeposit) {
    return (
      <div style={{ padding: '14px 16px 0' }}>
        <div style={{
          padding: 16, borderRadius: 22,
          background: `linear-gradient(150deg, ${accent}, ${EYESPAY.greenMid})`,
          color: '#06231a',
          position: 'relative', overflow: 'hidden',
          boxShadow: `0 18px 40px ${accent}44, inset 0 1px 0 rgba(255,255,255,0.30)`,
        }}>
          <div style={{ position: 'absolute', top: -24, right: -24, width: 120, height: 120, borderRadius: '50%', background: 'rgba(255,255,255,0.18)' }} />
          <div style={{ position: 'absolute', top: 14, right: 14, padding: '4px 9px', borderRadius: 999, background: '#06231a', color: accent, fontSize: 9, fontWeight: 900, letterSpacing: 0.5, textTransform: 'uppercase' }}>Bonus +5 000</div>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', gap: 14 }}>
            <IllusDeposit accent={accent} dark />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, fontWeight: 800, opacity: 0.7, letterSpacing: 0.4, textTransform: 'uppercase' }}>1er dépôt</div>
              <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.6, lineHeight: 1.1, marginTop: 2 }}>Active ton portefeuille</div>
              <div style={{ fontSize: 11, opacity: 0.75, marginTop: 4 }}>À partir de 2 000 XOF · bonus crédité auto</div>
            </div>
          </div>
          <div style={{ marginTop: 14, padding: '12px 14px', borderRadius: 14, background: '#06231a', color: accent, fontWeight: 800, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, position: 'relative' }}>
            Recharger <Icon d="m9 6 6 6-6 6" size={14} stroke={2.6} />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div style={{ padding: '14px 16px 0', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
      {[
        { l: 'Reçu',  v: '+ 15 000', c: accent },
        { l: 'Envoyé', v: '0',       c: EYESPAY.textSoft },
        { l: 'Frais', v: 'Gratuit',  c: accent },
      ].map((k, i) => (
        <div key={i} style={{ padding: 10, borderRadius: 12, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ fontSize: 9, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5 }}>{k.l}</div>
          <div style={{ fontSize: 13, fontWeight: 800, color: k.c, marginTop: 2, whiteSpace: 'nowrap' }}>{k.v}</div>
        </div>
      ))}
    </div>
  );
}

// ── QUICK ACTIONS — toujours toutes visibles, jamais lockées ──
function ScenQuickActions({ hasDeposit, accent }) {
  const acts = [
    { l: 'Envoyer', ic: I.send, c: accent },
    { l: 'Recevoir', ic: I.arrowDL, c: EYESPAY.yellow },
    { l: 'Payer', ic: I.qr, c: EYESPAY.blue },
    { l: 'Recharger', ic: I.plus, c: EYESPAY.rose, hot: !hasDeposit },
    { l: 'Plus', ic: I.more, c: '#a78bfa' },
  ];
  return (
    <div style={{ marginTop: 22, padding: '0 22px', display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 8 }}>
      {acts.map((a, i) => (
        <div key={i} style={{
          padding: '12px 4px 10px', borderRadius: 18,
          background: a.hot ? `${a.c}1f` : 'rgba(255,255,255,0.045)',
          border: a.hot ? `1px solid ${a.c}66` : '1px solid rgba(255,255,255,0.08)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
          position: 'relative',
        }}>
          {a.hot && <span style={{ position: 'absolute', top: -3, right: -3, width: 9, height: 9, borderRadius: '50%', background: a.c, boxShadow: `0 0 6px ${a.c}` }} />}
          <div style={{ width: 34, height: 34, borderRadius: 11, background: `${a.c}1f`, color: a.c, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 14px ${a.c}33` }}>{a.ic}</div>
          <span style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.82)' }}>{a.l}</span>
        </div>
      ))}
    </div>
  );
}

// ── INSIGHTS — placeholder sympa si pas de data, sinon graphique
function ScenInsights({ hasDeposit, accent }) {
  return (
    <div style={{ marginTop: 22, padding: '0 22px', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 10 }}>
      <div style={{ padding: 14, borderRadius: 20, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
          <div>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Cette semaine</div>
            <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: -0.6, marginTop: 2 }}>{hasDeposit ? '+ 15 000' : 'Démarre'}</div>
          </div>
          {hasDeposit && <div style={{ fontSize: 10, color: accent, fontWeight: 700, background: `${accent}1a`, padding: '3px 7px', borderRadius: 999 }}>↗ 1er</div>}
        </div>
        {hasDeposit ? (
          <svg width="132" height="56" viewBox="0 0 132 56">
            <path d="M0 50 L 22 48 L 44 45 L 66 40 L 88 28 L 110 18 L 132 10" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="132" cy="10" r="3" fill={accent} />
          </svg>
        ) : (
          <svg width="132" height="56" viewBox="0 0 132 56">
            <path d="M0 40 Q 33 30 66 36 T 132 22" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.6" strokeDasharray="4 4" />
          </svg>
        )}
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: EYESPAY.textDim, marginTop: 4, fontWeight: 600 }}>
          <span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span><span>D</span>
        </div>
      </div>
      <div style={{
        padding: 14, borderRadius: 20,
        background: 'linear-gradient(160deg, rgba(250,204,21,0.16), rgba(250,204,21,0.04))',
        border: '1px solid rgba(250,204,21,0.25)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ fontSize: 10, color: EYESPAY.yellowSoft, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, alignSelf: 'flex-start' }}>Objectif</div>
        <svg width="78" height="78" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(250,204,21,0.22)" strokeWidth="6" strokeDasharray={hasDeposit ? undefined : '4 5'} />
          {hasDeposit && <circle cx="40" cy="40" r="32" fill="none" stroke={EYESPAY.yellow} strokeWidth="6"
            strokeDasharray={`${2 * Math.PI * 32 * 0.06} ${2 * Math.PI * 32}`} strokeLinecap="round" transform="rotate(-90 40 40)" />}
          <text x="40" y="46" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800">{hasDeposit ? '6%' : '+'}</text>
        </svg>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#fff' }}>{hasDeposit ? '15k / 250k' : 'Définir'}</div>
      </div>
    </div>
  );
}

// ── TONTINES — invitation si 0, sinon tontine active ────────
function ScenTontines({ hasTontine, accent }) {
  if (!hasTontine) {
    return (
      <div style={{ marginTop: 22, padding: '0 22px' }}>
        <ScenHead eyebrow="Tontines" title="0 active" reward="2 000" rewardTone="green" accent={accent} />
        <PromptBlock
          illus={<IllusTontine accent={accent} />}
          eyebrow="Étape suivante"
          title="Rejoindre ta 1re tontine"
          sub="12 cercles ouverts près de Treichville. À partir de 5 000 XOF / mois."
          ctaLabel="Voir les tontines"
          accent={accent}
          reward="2 000"
        />
        <div style={{ marginTop: 8, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {[
            { name: 'Découvrir', sub: 'Cercles publics', ic: I.search, tint: EYESPAY.blue },
            { name: 'Créer', sub: 'Avec mes proches', ic: I.plus, tint: EYESPAY.yellow },
          ].map((t, i) => (
            <div key={i} style={{ padding: 12, borderRadius: 16, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 11, background: `${t.tint}22`, color: t.tint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{t.ic}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{t.name}</div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted }}>{t.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  // Joined tontine card (like the active dashboard's featured tontine)
  return (
    <div style={{ marginTop: 22, padding: '0 22px' }}>
      <ScenHead eyebrow="Tontines" title="1 active" action="Gérer" accent={accent} />
      <div style={{
        padding: 16, borderRadius: 22,
        background: 'linear-gradient(110deg, #1a2e22 0%, #0a1a13 100%)',
        border: `1px solid ${accent}33`,
        display: 'flex', alignItems: 'center', gap: 14,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -30, right: -30, width: 110, height: 110, borderRadius: '50%', background: `radial-gradient(circle, ${accent}55 0%, transparent 70%)` }} />
        <svg width="64" height="64" viewBox="0 0 64 64" style={{ position: 'relative', flexShrink: 0 }}>
          <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="5" />
          <circle cx="32" cy="32" r="26" fill="none" stroke={accent} strokeWidth="5"
            strokeDasharray={`${2 * Math.PI * 26 * 0.125} ${2 * Math.PI * 26}`}
            strokeLinecap="round" transform="rotate(-90 32 32)" />
          <text x="32" y="36" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">1/8</text>
        </svg>
        <div style={{ flex: 1, position: 'relative' }}>
          <div style={{ fontSize: 12, color: EYESPAY.textMuted, marginBottom: 2 }}>Bureau Treichville</div>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4, color: '#fff' }}>Prochain versement</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ display: 'flex' }}>
              {['Adjoua', 'Moussa', 'Awa'].map((n, i) => (
                <div key={i} style={{ marginLeft: i ? -6 : 0 }}>
                  <Avatar name={n} size={18} ring="#0a1a13" />
                </div>
              ))}
            </div>
            <span style={{ fontSize: 11, color: accent, fontWeight: 600 }}>+5 · 25 000 XOF · 4j</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── BOUTIQUES — toujours visibles ─────────────────────────────
function ScenBoutiques({ accent }) {
  const shops = [
    { name: 'Marché Akwaba', cat: 'Alimentation', km: '0.4 km', off: '-10% bienvenue', hue: 145 },
    { name: 'Coumba Café', cat: 'Restaurant', km: '0.8 km', off: '1 café offert', hue: 30 },
    { name: 'Pharmacie Plus', cat: 'Santé', km: '1.2 km', off: 'Cashback', hue: 200 },
  ];
  return (
    <div style={{ marginTop: 22 }}>
      <div style={{ padding: '0 22px' }}>
        <ScenHead eyebrow="Près de toi" title="Boutiques partenaires" action="Carte" accent={accent} />
      </div>
      <div style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '0 22px 4px', scrollSnapType: 'x mandatory' }}>
        {shops.map((s, i) => (
          <div key={i} style={{ flexShrink: 0, width: 188, borderRadius: 18, overflow: 'hidden', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', scrollSnapAlign: 'start' }}>
            <div style={{ height: 96, position: 'relative', background: `linear-gradient(135deg, oklch(0.65 0.18 ${s.hue}), oklch(0.35 0.20 ${s.hue + 40}))`, display: 'flex', alignItems: 'flex-end', padding: 10 }}>
              {s.off && <span style={{ padding: '3px 9px', borderRadius: 999, background: '#fff', color: '#06231a', fontSize: 10, fontWeight: 800, position: 'relative' }}>🎁 {s.off}</span>}
            </div>
            <div style={{ padding: '10px 12px' }}>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>{s.name}</div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 2 }}>{s.cat} · {s.km}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── ACTIVITÉ AMIS — invitation toujours douce (n'est pas dans les 3 actions onboarding)
function ScenSocial({ accent }) {
  return (
    <div style={{ marginTop: 22, padding: '0 22px' }}>
      <ScenHead eyebrow="Activité" title="Tes amis" accent={accent} />
      <div style={{
        padding: 14, borderRadius: 18,
        background: 'linear-gradient(160deg, rgba(250,204,21,0.10), rgba(255,255,255,0.03))',
        border: `1px solid ${EYESPAY.yellow}33`,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{ position: 'relative', display: 'flex' }}>
          {['?', '+', '?'].map((n, i) => (
            <div key={i} style={{ marginLeft: i ? -10 : 0, width: 30, height: 30, borderRadius: '50%', background: `oklch(0.5 0.1 ${30 + i * 60})`, border: '2px solid #0a1410', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.75)', fontWeight: 800, fontSize: 13 }}>{n}</div>
          ))}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Invite tes amis</div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 2 }}>+1 000 XOF chacun à son 1er dépôt</div>
        </div>
        <div style={{ padding: '6px 11px', borderRadius: 999, background: EYESPAY.yellow, color: '#3a2308', fontSize: 11, fontWeight: 800 }}>Inviter</div>
      </div>
    </div>
  );
}

// ── TRANSACTIONS — selon état du dépôt ────────────────────────
function ScenTransactions({ hasDeposit, hasTontine, accent }) {
  const txs = [];
  if (hasDeposit) {
    txs.push({ who: '1er dépôt', tag: 'Orange Money · Auj. 09:42', amt: 10000, pos: true, ic: I.arrowDL, tint: accent, fresh: true });
    txs.push({ who: 'Bonus de bienvenue', tag: '🎁 Eyespay · Auj. 09:42', amt: 5000, pos: true, ic: I.sparkle, tint: EYESPAY.yellow });
  }
  if (hasTontine) {
    txs.push({ who: 'Tontine Bureau', tag: 'Versement · Auj. 09:30', amt: -25000, pos: false, ic: I.users, tint: EYESPAY.blue });
  }
  return (
    <div style={{ marginTop: 22, padding: '0 22px 100px' }}>
      <ScenHead eyebrow="Historique" title="Transactions récentes" action={txs.length ? 'Tout' : null} accent={accent} />
      {txs.length ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {txs.map((t, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px', borderRadius: 16,
              background: t.fresh ? `${accent}10` : 'rgba(255,255,255,0.04)',
              border: t.fresh ? `1px solid ${accent}44` : '1px solid rgba(255,255,255,0.06)',
            }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: `${t.tint}26`, color: t.tint, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{t.ic}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{t.who}</span>
                  {t.fresh && <span style={{ padding: '1px 6px', borderRadius: 999, background: accent, color: '#06231a', fontSize: 8, fontWeight: 900 }}>NOUVEAU</span>}
                </div>
                <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 2 }}>{t.tag}</div>
              </div>
              <div style={{ fontSize: 14, fontWeight: 800, color: t.pos ? accent : '#fff' }}>
                {t.pos ? '+' : '-'}{fmt(Math.abs(t.amt))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div style={{
            padding: '14px 14px', borderRadius: 16,
            background: 'rgba(255,255,255,0.04)', border: `1.5px dashed ${accent}44`,
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{ width: 38, height: 38, borderRadius: 12, background: `${accent}1f`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{I.arrowDL}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>Ta 1re transaction apparaîtra ici</div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 2 }}>Recharge, envoie ou paie pour démarrer</div>
            </div>
          </div>
          {[0, 1].map(i => (
            <div key={i} style={{ marginTop: 6, padding: '12px 14px', borderRadius: 16, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', gap: 12, opacity: 0.5 }}>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: 'rgba(255,255,255,0.04)' }} />
              <div style={{ flex: 1 }}>
                <div style={{ height: 10, width: '60%', borderRadius: 5, background: 'rgba(255,255,255,0.08)' }} />
                <div style={{ marginTop: 4, height: 7, width: '35%', borderRadius: 5, background: 'rgba(255,255,255,0.06)' }} />
              </div>
              <div style={{ height: 12, width: 50, borderRadius: 5, background: 'rgba(255,255,255,0.08)' }} />
            </div>
          ))}
        </>
      )}
    </div>
  );
}

// ── MAIN ─────────────────────────────────────────────────────
function DashScenario({ hasDeposit, hasTontine }) {
  const accent = EYESPAY.greenBright;
  return (
    <DashFrame>
      <ScenHero hasDeposit={hasDeposit} accent={accent} />
      <ScenAccounts hasDeposit={hasDeposit} hasTontine={hasTontine} accent={accent} />
      <ScenKpis hasDeposit={hasDeposit} accent={accent} />
      <ScenQuickActions hasDeposit={hasDeposit} accent={accent} />
      <ScenInsights hasDeposit={hasDeposit} accent={accent} />
      <ScenTontines hasTontine={hasTontine} accent={accent} />
      <ScenBoutiques accent={accent} />
      <ScenSocial accent={accent} />
      <ScenTransactions hasDeposit={hasDeposit} hasTontine={hasTontine} accent={accent} />
    </DashFrame>
  );
}

Object.assign(window, { DashScenario, RewardChip, ScenHead, PromptBlock, IllusDeposit, IllusTontine });
