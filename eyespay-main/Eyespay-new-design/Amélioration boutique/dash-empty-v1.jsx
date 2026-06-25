// Eyespay — Dashboard new-user · VARIATION 1 · "Guidée"
// Thèse : on garde la mise en page EXACTE du dashboard actif. Chaque section
// conserve son en-tête et ses dimensions. Le CONTENU de chaque section est
// remplacé par une carte d'action sobre qui imite la silhouette de la section
// active correspondante (transactions = ligne, bento = 2 colonnes, etc.).
// Le user reconnaît son dashboard, mais chaque case lui dit clairement quoi faire.

// ── Hero — solde 0 + sparkline plate + tease bonus ───────────
function V1Hero({ accent }) {
  return (
    <div style={{ position: 'relative' }}>
      <DashHeroBg accent={accent} />
      <DashTopBar accent={accent} />

      <div style={{ position: 'relative', padding: '34px 28px 0', color: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 13, opacity: 0.78, fontWeight: 500 }}>Solde total</span>
          <span style={{
            padding: '3px 9px', borderRadius: 999,
            background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.18)',
            fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.85)',
          }}>XOF</span>
          <div style={{ marginLeft: 'auto', width: 32, height: 32, borderRadius: '50%', background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>{I.eye}</div>
        </div>
        <div style={{ marginTop: 6, display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span style={{ fontSize: 56, fontWeight: 800, letterSpacing: -2.2, lineHeight: 0.95 }}>0</span>
          <span style={{ fontSize: 18, opacity: 0.65, fontWeight: 700 }}>XOF</span>
        </div>
        <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 5,
            padding: '3px 9px', borderRadius: 999,
            background: 'rgba(0,0,0,0.32)', border: `1px solid ${EYESPAY.yellow}55`,
            fontSize: 10, fontWeight: 800, color: EYESPAY.yellow,
          }}>
            🎁 +5 000 au 1er dépôt
          </span>
        </div>
      </div>
      <div style={{ height: 60 }} />
    </div>
  );
}

// ── Account switcher (Wallet / Épargne / Tontine) – tous vides
function V1Accounts({ accent }) {
  const accs = [
    { label: 'Portefeuille', emoji: '💳', short: '0 XOF' },
    { label: 'Épargne',      emoji: '🌱', short: 'Configurer' },
    { label: 'Tontine',      emoji: '👥', short: 'Rejoindre' },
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
              <span style={{ fontSize: 11, fontWeight: 800, whiteSpace: 'nowrap', opacity: active ? 1 : 0.75 }}>
                {a.short}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── KPIs row → mini carte action "Activer mon portefeuille" ──
function V1Kpis({ accent }) {
  return (
    <div style={{ padding: '14px 16px 0' }}>
      <div style={{
        padding: '12px 14px', borderRadius: 14,
        background: `linear-gradient(135deg, ${accent}1f, rgba(255,255,255,0.03))`,
        border: `1px solid ${accent}44`,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{ width: 36, height: 36, borderRadius: 11, background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{I.plus}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 10, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.6 }}>Étape 1</div>
          <div style={{ fontSize: 13, fontWeight: 800, color: '#fff', marginTop: 1 }}>Activer mon portefeuille</div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>1er dépôt · à partir de 2 000 XOF</div>
        </div>
        <div style={{ padding: '6px 12px', borderRadius: 999, background: '#fff', color: '#06231a', fontSize: 11, fontWeight: 800, whiteSpace: 'nowrap' }}>Recharger</div>
      </div>
    </div>
  );
}

// ── Quick actions — visibles mais marqués "à configurer" ────
function V1QuickActions({ accent }) {
  const acts = [
    { l: 'Envoyer', ic: I.send, c: accent },
    { l: 'Recevoir', ic: I.arrowDL, c: EYESPAY.yellow },
    { l: 'Payer', ic: I.qr, c: EYESPAY.blue },
    { l: 'Recharger', ic: I.plus, c: EYESPAY.rose, hot: true },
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

// ── Bento Insights → 2 colonnes : "Stats à venir" + "Objectif"
function V1Insights({ accent }) {
  return (
    <div style={{ marginTop: 22, padding: '0 22px', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 10 }}>
      <div style={{
        padding: 14, borderRadius: 20,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>Cette semaine</div>
          <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: -0.3, marginTop: 2, color: '#fff' }}>Aucune activité</div>
        </div>
        {/* dashed empty chart */}
        <svg width="132" height="56" viewBox="0 0 132 56" style={{ marginTop: 8 }}>
          <path d="M0 40 Q 33 30 66 36 T 132 22" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1.6" strokeDasharray="4 4" />
        </svg>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9, color: EYESPAY.textDim, marginTop: 4, fontWeight: 600 }}>
          <span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span><span>D</span>
        </div>
      </div>
      <div style={{
        padding: 14, borderRadius: 20,
        background: 'linear-gradient(160deg, rgba(250,204,21,0.16), rgba(250,204,21,0.04))',
        border: '1px solid rgba(250,204,21,0.25)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between',
        textAlign: 'center',
      }}>
        <div style={{ fontSize: 10, color: EYESPAY.yellowSoft, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, alignSelf: 'flex-start' }}>Objectif</div>
        <svg width="78" height="78" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(250,204,21,0.22)" strokeWidth="6" strokeDasharray="4 5" />
          <text x="40" y="46" textAnchor="middle" fill="#fff" fontSize="18" fontWeight="800">+</text>
        </svg>
        <div style={{ fontSize: 11, fontWeight: 700, color: EYESPAY.yellow }}>Définir</div>
      </div>
    </div>
  );
}

// ── Tontines — silhouette « featured » mais en CTA Rejoindre
function V1Tontines({ accent }) {
  return (
    <div style={{ marginTop: 22, padding: '0 22px' }}>
      <DashSectionHead eyebrow="Tontines" title="0 active" action="Voir" accent={accent} />
      <div style={{
        padding: 16, borderRadius: 22,
        background: 'linear-gradient(110deg, #1a2e22 0%, #0a1a13 100%)',
        border: `1px solid ${accent}30`,
        display: 'flex', alignItems: 'center', gap: 14,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', top: -30, right: -30, width: 110, height: 110,
          borderRadius: '50%', background: `radial-gradient(circle, ${accent}55 0%, transparent 70%)`,
        }} />
        <div style={{
          width: 64, height: 64, borderRadius: 18,
          background: `${accent}22`, border: `1px dashed ${accent}88`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: accent, flexShrink: 0, position: 'relative',
        }}>{I.users}</div>
        <div style={{ flex: 1, position: 'relative' }}>
          <div style={{ fontSize: 12, color: EYESPAY.textMuted, marginBottom: 2 }}>Communauté</div>
          <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4, color: '#fff' }}>Rejoindre ma 1re tontine</div>
          <div style={{ fontSize: 11, color: accent, fontWeight: 600 }}>12 tontines ouvertes près de toi</div>
        </div>
        <div style={{
          padding: '6px 11px', borderRadius: 999,
          background: accent, color: '#06231a',
          fontSize: 11, fontWeight: 800,
        }}>Voir →</div>
      </div>
      <div style={{ marginTop: 8, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        {[
          { name: 'Découvrir', sub: 'Cercles publics', ic: I.search, tint: EYESPAY.blue },
          { name: 'Créer', sub: 'Avec mes proches', ic: I.plus, tint: EYESPAY.yellow },
        ].map((t, i) => (
          <div key={i} style={{
            padding: 12, borderRadius: 16,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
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

// ── Boutiques — vraie liste préchargée + carte d'amorçage ───
function V1Boutiques({ accent }) {
  const shops = [
    { name: 'Marché Akwaba', cat: 'Alimentation', km: '0.4 km', off: '-10%', hue: 145 },
    { name: 'Coumba Café', cat: 'Restauration', km: '0.8 km', off: 'Cashback', hue: 30 },
    { name: 'Pharmacie Plus', cat: 'Santé', km: '1.2 km', off: null, hue: 200 },
  ];
  return (
    <div style={{ marginTop: 22 }}>
      <div style={{ padding: '0 22px' }}>
        <DashSectionHead eyebrow="Près de toi" title="Boutiques partenaires" action="Carte" accent={accent} />
      </div>
      <div style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '0 22px 4px', scrollSnapType: 'x mandatory' }}>
        {shops.map((s, i) => (
          <div key={i} style={{ flexShrink: 0, width: 180, borderRadius: 18, overflow: 'hidden', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', scrollSnapAlign: 'start' }}>
            <div style={{ height: 90, position: 'relative', background: `linear-gradient(135deg, oklch(0.65 0.18 ${s.hue}), oklch(0.35 0.20 ${s.hue + 40}))`, display: 'flex', alignItems: 'flex-end', padding: 8 }}>
              {s.off && <span style={{ padding: '3px 8px', borderRadius: 999, background: accent, color: '#06231a', fontSize: 10, fontWeight: 800, position: 'relative' }}>{s.off}</span>}
            </div>
            <div style={{ padding: '10px 12px' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{s.name}</div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 2 }}>{s.cat}</div>
              <div style={{ marginTop: 6, fontSize: 10, color: accent, fontWeight: 700 }}>● {s.km}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Activité amis → carte d'invitation
function V1Social({ accent }) {
  return (
    <div style={{ marginTop: 22, padding: '0 22px' }}>
      <DashSectionHead eyebrow="Activité" title="Tes amis" accent={accent} />
      <div style={{
        padding: 14, borderRadius: 18,
        background: 'linear-gradient(160deg, rgba(250,204,21,0.12), rgba(255,255,255,0.03))',
        border: '1px solid rgba(250,204,21,0.30)',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{ position: 'relative', display: 'flex' }}>
          {['?', '?', '?'].map((n, i) => (
            <div key={i} style={{ marginLeft: i ? -10 : 0, width: 32, height: 32, borderRadius: '50%', background: `oklch(0.5 0.1 ${30 + i * 60})`, border: '2px solid #0a1a13', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.65)', fontWeight: 800, fontSize: 13 }}>{n}</div>
          ))}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12.5, fontWeight: 800, color: '#fff' }}>Invite tes amis sur Eyespay</div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 2 }}>+ 1 000 XOF pour toi · + 1 000 pour ton ami</div>
        </div>
        <div style={{ padding: '6px 11px', borderRadius: 999, background: EYESPAY.yellow, color: '#3a2308', fontSize: 11, fontWeight: 800 }}>Inviter</div>
      </div>
    </div>
  );
}

// ── Transactions → empty state qui imite la silhouette des rows
function V1Transactions({ accent }) {
  return (
    <div style={{ marginTop: 22, padding: '0 22px 100px' }}>
      <DashSectionHead eyebrow="Historique" title="Transactions récentes" accent={accent} />
      <div style={{
        padding: '14px 14px', borderRadius: 16,
        background: 'rgba(255,255,255,0.04)', border: `1.5px dashed ${accent}44`,
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <div style={{ width: 38, height: 38, borderRadius: 12, background: `${accent}1f`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{I.arrowDL}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>Ta 1re transaction apparaîtra ici</div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 2 }}>Envoie, reçois ou paie pour démarrer</div>
        </div>
        <div style={{ fontSize: 14, fontWeight: 700, color: EYESPAY.textDim }}>—</div>
      </div>
      {/* ghost rows */}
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
    </div>
  );
}

function DashEmptyV1() {
  const accent = EYESPAY.greenBright;
  return (
    <DashFrame>
      <V1Hero accent={accent} />
      <V1Accounts accent={accent} />
      <V1Kpis accent={accent} />
      <V1QuickActions accent={accent} />
      <V1Insights accent={accent} />
      <V1Tontines accent={accent} />
      <V1Boutiques accent={accent} />
      <V1Social accent={accent} />
      <V1Transactions accent={accent} />
    </DashFrame>
  );
}

Object.assign(window, { DashEmptyV1 });
