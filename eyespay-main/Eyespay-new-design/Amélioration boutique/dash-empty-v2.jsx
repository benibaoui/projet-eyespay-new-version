// Eyespay — Dashboard new-user · VARIATION 2 · "Audacieuse"
// Thèse : on garde la STRUCTURE mais on assume l'état vide en design. Chaque
// section devient un bloc d'action illustré, plus haut, plus contrasté. Le
// dashboard ressemble à un parcours d'intégration qui prend la forme d'un
// dashboard. Inspirations : super-app FinTech, onboarding cards Revolut/Cash.

// ── Hero — solde caché derrière un gros "Akwaba Nick"
function V2Hero({ accent }) {
  return (
    <div style={{ position: 'relative' }}>
      <DashHeroBg accent={accent} />
      <DashTopBar accent={accent} />

      <div style={{ position: 'relative', padding: '32px 26px 0', color: '#fff' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 5,
          padding: '4px 10px', borderRadius: 999,
          background: 'rgba(0,0,0,0.32)', border: `1px solid ${accent}66`,
          fontSize: 10, fontWeight: 800, color: accent, textTransform: 'uppercase', letterSpacing: 0.6,
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: accent, boxShadow: `0 0 6px ${accent}` }} />
          Compte vérifié
        </div>
        <div style={{ marginTop: 12, fontSize: 30, fontWeight: 800, letterSpacing: -1, lineHeight: 1.05 }}>
          Akwaba, Nick <span style={{ display: 'inline-block', transform: 'translateY(-2px)' }}>👋</span>
        </div>
        <div style={{ marginTop: 4, fontSize: 13, color: 'rgba(255,255,255,0.75)', maxWidth: 280, lineHeight: 1.4 }}>
          Ton portefeuille démarre à <b>0 XOF</b>. Les blocs ci-dessous te guident vers ta 1re action.
        </div>
      </div>
      <div style={{ height: 60 }} />
    </div>
  );
}

// ── Account switcher — chaque compte = "À activer"
function V2Accounts({ accent }) {
  const accs = [
    { label: 'Portefeuille', emoji: '💳', cta: 'Activer',  primary: true },
    { label: 'Épargne',      emoji: '🌱', cta: 'Créer' },
    { label: 'Tontine',      emoji: '👥', cta: 'Rejoindre' },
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
        {accs.map((a, i) => (
          <div key={a.label} style={{
            flex: 1, padding: '8px 4px', borderRadius: 14,
            background: a.primary ? accent : 'transparent',
            color: a.primary ? '#06231a' : 'rgba(255,255,255,0.75)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
            boxShadow: a.primary ? `0 6px 14px ${accent}55` : 'none',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 12 }}>{a.emoji}</span>
              <span style={{ fontSize: 10, fontWeight: 800, whiteSpace: 'nowrap' }}>{a.label}</span>
            </div>
            <span style={{ fontSize: 11, fontWeight: 800, whiteSpace: 'nowrap' }}>{a.cta}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Bloc "1er dépôt" en hero card (remplace les KPIs)
function V2Kpis({ accent }) {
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
        <div style={{ position: 'absolute', top: 14, right: 14, padding: '4px 10px', borderRadius: 999, background: '#06231a', color: accent, fontSize: 9, fontWeight: 900, letterSpacing: 0.5, textTransform: 'uppercase' }}>Étape 1</div>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', gap: 14 }}>
          {/* illus */}
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <rect x="6" y="16" width="52" height="38" rx="9" fill="rgba(255,255,255,0.25)" stroke="#06231a" strokeWidth="1.5" />
            <path d="M6 28 Q 32 16 58 28" stroke="#06231a" strokeWidth="1.5" fill="none" opacity="0.35" />
            <circle cx="46" cy="36" r="5" fill="#06231a" />
            <rect x="14" y="10" width="32" height="10" rx="4" fill="#fff" opacity="0.85" />
          </svg>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, fontWeight: 800, opacity: 0.7, letterSpacing: 0.4, textTransform: 'uppercase' }}>1er dépôt</div>
            <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.6, lineHeight: 1.1, marginTop: 2 }}>Active ton portefeuille</div>
            <div style={{ fontSize: 11, opacity: 0.75, marginTop: 4 }}>+5 000 XOF bonus dès 2 000 déposés</div>
          </div>
        </div>
        <div style={{ marginTop: 14, position: 'relative', display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ flex: 1, padding: '12px 14px', borderRadius: 14, background: '#06231a', color: accent, fontWeight: 800, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            Recharger <Icon d="m9 6 6 6-6 6" size={14} stroke={2.6} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Quick actions — la primaire est mise en avant
function V2QuickActions({ accent }) {
  const acts = [
    { l: 'Envoyer', ic: I.send, c: accent, lock: true },
    { l: 'Recevoir', ic: I.arrowDL, c: EYESPAY.yellow },
    { l: 'Payer', ic: I.qr, c: EYESPAY.blue, lock: true },
    { l: 'Plus', ic: I.more, c: '#a78bfa' },
  ];
  return (
    <div style={{ marginTop: 22, padding: '0 22px' }}>
      <DashSectionHead eyebrow="Actions rapides" title="2 disponibles sur 4" accent={accent} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
        {acts.map((a, i) => (
          <div key={i} style={{
            padding: '12px 4px 10px', borderRadius: 18,
            background: 'rgba(255,255,255,0.045)', border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
            position: 'relative', opacity: a.lock ? 0.55 : 1,
          }}>
            {a.lock && (
              <span style={{ position: 'absolute', top: 5, right: 5, color: EYESPAY.textDim }}>
                <Icon d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4" size={11} stroke={2} />
              </span>
            )}
            <div style={{ width: 34, height: 34, borderRadius: 11, background: `${a.c}1f`, color: a.c, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{a.ic}</div>
            <span style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.82)' }}>{a.l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Bento Insights → 1 carte "Comment ça marche" + 1 "Objectif"
function V2Insights({ accent }) {
  return (
    <div style={{ marginTop: 22, padding: '0 22px', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 10 }}>
      <div style={{
        padding: 14, borderRadius: 20,
        background: `linear-gradient(170deg, ${EYESPAY.blue}1a, rgba(255,255,255,0.02))`,
        border: `1px solid ${EYESPAY.blue}33`,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: '50%', background: `radial-gradient(circle, ${EYESPAY.blue}44 0%, transparent 70%)` }} />
        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: EYESPAY.blue, letterSpacing: -1.5, lineHeight: 1, fontFamily: 'JetBrains Mono, monospace', opacity: 0.75 }}>02</div>
          <div style={{ marginTop: 8, width: 32, height: 32, borderRadius: 10, background: `${EYESPAY.blue}26`, color: EYESPAY.blue, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{I.send}</div>
          <div style={{ marginTop: 10, fontSize: 13, fontWeight: 800, color: '#fff', letterSpacing: -0.2 }}>Envoie en 10s</div>
          <div style={{ marginTop: 4, fontSize: 10.5, color: EYESPAY.textSoft, lineHeight: 1.4 }}>Aux proches ou aux boutiques.</div>
        </div>
      </div>
      <div style={{
        padding: 14, borderRadius: 20,
        background: `linear-gradient(170deg, ${EYESPAY.yellow}1f, rgba(255,255,255,0.02))`,
        border: `1px solid ${EYESPAY.yellow}33`,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: '50%', background: `radial-gradient(circle, ${EYESPAY.yellow}44 0%, transparent 70%)` }} />
        <div style={{ position: 'relative' }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: EYESPAY.yellow, letterSpacing: -1.5, lineHeight: 1, fontFamily: 'JetBrains Mono, monospace', opacity: 0.75 }}>03</div>
          <div style={{ marginTop: 8, width: 32, height: 32, borderRadius: 10, background: `${EYESPAY.yellow}26`, color: EYESPAY.yellow, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{I.users}</div>
          <div style={{ marginTop: 10, fontSize: 13, fontWeight: 800, color: '#fff', letterSpacing: -0.2 }}>Épargne</div>
          <div style={{ marginTop: 4, fontSize: 10.5, color: EYESPAY.textSoft, lineHeight: 1.4 }}>En tontine.</div>
        </div>
      </div>
    </div>
  );
}

// ── Tontines — gros bloc illustration + liste de tontines à rejoindre
function V2Tontines({ accent }) {
  const tontines = [
    { name: 'Bureau Treichville', vibe: 'Pro · 8 places', amt: '25 000 XOF / mois', hue: 145 },
    { name: 'Quartier Cocody',    vibe: 'Voisins · 12 places', amt: '10 000 XOF / sem.', hue: 30 },
  ];
  return (
    <div style={{ marginTop: 22, padding: '0 22px' }}>
      <DashSectionHead eyebrow="Tontines" title="Rejoindre la communauté" action="Carte" accent={accent} />

      <div style={{
        padding: 16, borderRadius: 22,
        background: `linear-gradient(135deg, ${accent}26, rgba(255,255,255,0.03))`,
        border: `1px solid ${accent}55`,
        display: 'flex', gap: 14, alignItems: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -40, right: -40, width: 160, height: 160, borderRadius: '50%', background: `radial-gradient(circle, ${accent}44 0%, transparent 70%)` }} />
        <svg width="58" height="58" viewBox="0 0 64 64" fill="none" style={{ flexShrink: 0, position: 'relative' }}>
          <circle cx="22" cy="24" r="9" fill={`${accent}55`} stroke={accent} strokeWidth="1.5" />
          <circle cx="42" cy="24" r="9" fill={`${accent}33`} stroke={accent} strokeWidth="1.5" />
          <circle cx="32" cy="38" r="11" fill={accent} />
          <path d="M14 56c2-8 8-12 18-12s16 4 18 12" stroke={accent} strokeWidth="1.5" fill="none" />
          <path d="M28 38l3 3 5-5" stroke="#06231a" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{ flex: 1, position: 'relative' }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', letterSpacing: -0.2 }}>Ton 1er cercle d'épargne</div>
          <div style={{ marginTop: 4, fontSize: 11, color: EYESPAY.textSoft, lineHeight: 1.45 }}>Rejoins un groupe existant ou crée le tien. Les versements sont sécurisés.</div>
        </div>
      </div>

      {/* mini list of joinable tontines */}
      <div style={{ marginTop: 8, display: 'flex', flexDirection: 'column', gap: 6 }}>
        {tontines.map((t, i) => (
          <div key={i} style={{ padding: 12, borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', gap: 11 }}>
            <div style={{ width: 38, height: 38, borderRadius: 11, background: `linear-gradient(135deg, oklch(0.65 0.18 ${t.hue}), oklch(0.35 0.20 ${t.hue + 40}))`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 }}>{I.users}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12.5, fontWeight: 800, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.name}</div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, marginTop: 1 }}>{t.vibe} · {t.amt}</div>
            </div>
            <div style={{ padding: '5px 11px', borderRadius: 999, background: `${accent}26`, color: accent, fontSize: 10.5, fontWeight: 800, border: `1px solid ${accent}55` }}>Rejoindre</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Boutiques — petit explainer + h-scroll de boutiques
function V2Boutiques({ accent }) {
  const shops = [
    { name: 'Marché Akwaba', cat: 'Alimentation', km: '0.4 km', off: '-10% bienvenue', hue: 145 },
    { name: 'Coumba Café', cat: 'Restaurant', km: '0.8 km', off: '1 café offert', hue: 30 },
    { name: 'Pharmacie Plus', cat: 'Santé', km: '1.2 km', off: 'Cashback 5%', hue: 200 },
  ];
  return (
    <div style={{ marginTop: 22 }}>
      <div style={{ padding: '0 22px' }}>
        <DashSectionHead eyebrow="Près de toi" title="Premières adresses" action="Carte" accent={accent} />
      </div>
      <div style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '0 22px 4px', scrollSnapType: 'x mandatory' }}>
        {shops.map((s, i) => (
          <div key={i} style={{ flexShrink: 0, width: 200, borderRadius: 18, overflow: 'hidden', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', scrollSnapAlign: 'start' }}>
            <div style={{ height: 100, position: 'relative', background: `linear-gradient(135deg, oklch(0.65 0.18 ${s.hue}), oklch(0.35 0.20 ${s.hue + 40}))`, display: 'flex', alignItems: 'flex-end', padding: 10 }}>
              {s.off && <span style={{ padding: '4px 10px', borderRadius: 999, background: '#fff', color: '#06231a', fontSize: 10, fontWeight: 800, position: 'relative' }}>🎁 {s.off}</span>}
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

// ── Activité amis → bloc parrainage proéminent
function V2Social({ accent }) {
  return (
    <div style={{ marginTop: 22, padding: '0 22px' }}>
      <DashSectionHead eyebrow="Activité" title="Active ton cercle" accent={accent} />
      <div style={{
        padding: 18, borderRadius: 22,
        background: `linear-gradient(160deg, ${EYESPAY.yellow}1f, ${accent}10)`,
        border: `1px solid ${EYESPAY.yellow}55`,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -30, right: -30, width: 130, height: 130, borderRadius: '50%', background: `radial-gradient(circle, ${EYESPAY.yellow}44 0%, transparent 70%)` }} />
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ fontSize: 38 }}>🎁</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, color: EYESPAY.yellowSoft, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8 }}>Parrainage</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', letterSpacing: -0.3, marginTop: 2 }}>+1 000 XOF par ami</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)', marginTop: 3 }}>Crédité quand il fait son 1er dépôt.</div>
          </div>
        </div>
        <div style={{ marginTop: 14, position: 'relative', padding: '12px 14px', borderRadius: 14, background: '#fff', color: '#06231a', fontWeight: 800, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, boxShadow: `0 10px 22px ${EYESPAY.yellow}55` }}>
          Inviter <Icon d="m9 6 6 6-6 6" size={14} stroke={2.6} />
        </div>
      </div>
    </div>
  );
}

// ── Transactions → bloc "Comment ça marche" + ghost rows
function V2Transactions({ accent }) {
  return (
    <div style={{ marginTop: 22, padding: '0 22px 100px' }}>
      <DashSectionHead eyebrow="Historique" title="Transactions récentes" accent={accent} />
      <div style={{
        padding: 18, borderRadius: 18,
        background: 'rgba(255,255,255,0.04)', border: `1.5px dashed ${accent}55`,
        textAlign: 'center',
      }}>
        <div style={{
          margin: '0 auto 12px', width: 58, height: 58, borderRadius: 18,
          background: `radial-gradient(circle at 50% 40%, ${accent}26 0%, rgba(255,255,255,0.03) 70%)`,
          border: `1px solid ${accent}33`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="32" height="42" viewBox="0 0 72 92" fill="none">
            <path d="M12 6h48v76l-6-4-6 4-6-4-6 4-6-4-6 4-6-4-6 4z" fill={`${accent}22`} stroke={accent} strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M22 26h28M22 38h22M22 50h28M22 62h16" stroke={accent} strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
          </svg>
        </div>
        <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>Aucune transaction</div>
        <div style={{ marginTop: 4, fontSize: 11, color: EYESPAY.textSoft, lineHeight: 1.45, maxWidth: 260, margin: '4px auto 0' }}>
          Recharge ton portefeuille pour commencer. Tu verras chaque mouvement ici.
        </div>
        <div style={{ marginTop: 14, padding: '11px 18px', borderRadius: 12, background: accent, color: '#06231a', display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 800 }}>
          Recharger <Icon d="m9 6 6 6-6 6" size={13} stroke={2.6} />
        </div>
      </div>
    </div>
  );
}

function DashEmptyV2() {
  const accent = EYESPAY.greenBright;
  return (
    <DashFrame>
      <V2Hero accent={accent} />
      <V2Accounts accent={accent} />
      <V2Kpis accent={accent} />
      <V2QuickActions accent={accent} />
      <V2Insights accent={accent} />
      <V2Tontines accent={accent} />
      <V2Boutiques accent={accent} />
      <V2Social accent={accent} />
      <V2Transactions accent={accent} />
    </DashFrame>
  );
}

Object.assign(window, { DashEmptyV2 });
