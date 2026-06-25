// Eyespay — Dashboard nouveau utilisateur · ATOMES PARTAGÉS
// Reprend la structure du "Jour 7+" (home-v3-plus-v2) mais expose des shells
// vides qu'on remplit avec des blocs d'onboarding (façon parcours d'intégration).
// Dépend de : EYESPAY, I, Icon, Avatar, smoothPath, Sparkline, Illus.

// ── HERO TOPO ────────────────────────────────────────────────
// Même fond dégradé vert + lignes topographiques + curve blanche en bas
// que le hero du dashboard actif. C'est la clé pour rester "même design".
function DashHeroBg({ accent }) {
  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, height: 360,
      background: `linear-gradient(180deg, ${EYESPAY.greenMid} 0%, #0d4a2e 100%)`,
      overflow: 'hidden',
    }}>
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
        filter: 'blur(10px)',
      }} />
      <svg width="390" height="50" viewBox="0 0 390 50" style={{ position: 'absolute', bottom: -1, left: 0 }}>
        <path d="M0 50 Q 195 0 390 50 L 390 50 L 0 50 Z" fill={EYESPAY.bgDeep} />
      </svg>
    </div>
  );
}

// ── Top bar — réplique exacte de celle du dashboard actif ────
function DashTopBar({ accent }) {
  return (
    <div style={{
      position: 'relative', display: 'flex', justifyContent: 'space-between',
      padding: '56px 22px 0',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        padding: '5px 12px 5px 5px', borderRadius: 999,
        background: 'rgba(0,0,0,0.32)', border: '1px solid rgba(255,255,255,0.15)',
      }}>
        <Avatar name="Nick Ohmy" size={26} ring="transparent" />
        <span style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>Nick</span>
        <span style={{ color: 'rgba(255,255,255,0.6)' }}>{I.chevD}</span>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
        }}>{I.search}</div>
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', color: '#fff',
        }}>
          {I.bell}
          <span style={{
            position: 'absolute', top: 8, right: 9, width: 6, height: 6, borderRadius: '50%',
            background: EYESPAY.yellow, boxShadow: '0 0 6px rgba(250,204,21,0.8)',
          }} />
        </div>
      </div>
    </div>
  );
}

// ── En-tête de section identique au dashboard actif ──────────
function DashSectionHead({ eyebrow, title, action, accent }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10,
    }}>
      <div>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>{eyebrow}</div>
        <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>{title}</div>
      </div>
      {action && <span style={{ fontSize: 12, color: accent, fontWeight: 600 }}>{action} →</span>}
    </div>
  );
}

// ── Status bar iOS + scroll wrapper (380×780) ───────────────
function DashFrame({ children, dark = true }) {
  return (
    <div style={{
      width: 390, height: 850, borderRadius: 36, overflow: 'hidden',
      background: dark ? EYESPAY.bgDeep : '#fff',
      color: dark ? '#fff' : '#0a1410',
      fontFamily: 'Inter, system-ui, sans-serif',
      position: 'relative',
      boxShadow: '0 30px 60px rgba(0,0,0,0.55), inset 0 0 0 1px rgba(255,255,255,0.06)',
    }}>
      {/* status bar */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        padding: '14px 24px 4px',
        display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 700,
        color: '#fff', zIndex: 30,
      }}>
        <span>9:41</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ display: 'flex', gap: 1.5, alignItems: 'flex-end' }}>
            {[3, 5, 7, 9].map((h, i) => (<span key={i} style={{ width: 2.5, height: h, background: 'currentColor', borderRadius: 0.5 }} />))}
          </span>
          <svg width="13" height="9" viewBox="0 0 16 11" fill="currentColor"><path d="M8 2c2 0 4 1 5.5 2.5l1-1A8 8 0 0 0 8 1a8 8 0 0 0-6.5 2.5l1 1C4 3 6 2 8 2zM8 6c1.5 0 3 .5 4 1.5l1-1A6 6 0 0 0 8 5a6 6 0 0 0-5 1.5l1 1C5 6.5 6.5 6 8 6z" /><circle cx="8" cy="9.5" r="1.2" /></svg>
          <svg width="22" height="11" viewBox="0 0 24 11"><rect x="0.5" y="0.5" width="20" height="10" rx="2.5" fill="none" stroke="currentColor" strokeOpacity="0.45" /><rect x="2" y="2" width="17" height="7" rx="1.5" fill="currentColor" /></svg>
        </span>
      </div>
      <div className="dev-scroll" style={{
        position: 'absolute', top: 28, left: 0, right: 0, bottom: 0,
        overflowY: 'auto', overflowX: 'hidden',
      }}>{children}</div>
    </div>
  );
}

Object.assign(window, { DashHeroBg, DashTopBar, DashSectionHead, DashFrame });
