// Shared helpers for the Eyespay onboarding journey canvas.
// All screens are designed at 380×780 to fit comfortably in a DCArtboard.

// ─── Screen frame (a single iPhone-like surface) ─────────────
function JScreen({ accent, children, dark = true, scroll = false }) {
  // MODE GALERIE V4 — plein écran réel, sans status bar ni cadre,
  // étiré bord à bord pour des captures mobile nettes.
  const fullscreen = typeof window !== 'undefined' && window.__V4_FULLSCREEN__;

  if (fullscreen) {
    return (
      <div style={{
        position: 'fixed', inset: 0, overflow: 'hidden',
        background: dark ? EYESPAY.bgDeep : '#fff',
        color: dark ? '#fff' : '#0a1410',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          overflowY: 'auto', overflowX: 'hidden',
        }} className="device-scroll">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div style={{
      width: 380, height: 780, borderRadius: 32, overflow: 'hidden',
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
        color: dark ? '#fff' : '#0a1410',
        zIndex: 30,
      }}>
        <span>9:41</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ display: 'flex', gap: 1.5, alignItems: 'flex-end' }}>
            {[3,5,7,9].map((h,i)=>(<span key={i} style={{ width:2.5, height:h, background:'currentColor', borderRadius:0.5 }} />))}
          </span>
          <svg width="13" height="9" viewBox="0 0 16 11" fill="currentColor"><path d="M8 2c2 0 4 1 5.5 2.5l1-1A8 8 0 0 0 8 1a8 8 0 0 0-6.5 2.5l1 1C4 3 6 2 8 2zM8 6c1.5 0 3 .5 4 1.5l1-1A6 6 0 0 0 8 5a6 6 0 0 0-5 1.5l1 1C5 6.5 6.5 6 8 6z"/><circle cx="8" cy="9.5" r="1.2"/></svg>
          <svg width="22" height="11" viewBox="0 0 24 11"><rect x="0.5" y="0.5" width="20" height="10" rx="2.5" fill="none" stroke="currentColor" strokeOpacity="0.45"/><rect x="2" y="2" width="17" height="7" rx="1.5" fill="currentColor"/></svg>
        </span>
      </div>

      <div style={{
        position: 'absolute', top: 38, left: 0, right: 0, bottom: 0,
        overflowY: scroll ? 'auto' : 'hidden',
        overflowX: 'hidden',
      }} className="device-scroll">
        {children}
      </div>
    </div>
  );
}

// ─── Top app bar ────────────────────────────────────────────
function JTopBar({ back, title, action, dark = true, sticky = false }) {
  const c = dark ? '#fff' : '#0a1410';
  const bg = dark ? 'rgba(255,255,255,0.05)' : 'rgba(10,20,16,0.05)';
  const border = dark ? 'rgba(255,255,255,0.10)' : 'rgba(0,0,0,0.08)';
  return (
    <div style={{
      padding: '14px 16px 0',
      display: 'flex', alignItems: 'center', gap: 10, color: c,
    }}>
      {back !== false && (
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: bg, border: `1px solid ${border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: c, flexShrink: 0,
        }}>{I.back}</div>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 17, fontWeight: 800, color: c, letterSpacing: -0.3, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {title}
        </div>
      </div>
      {action && (
        <div style={{
          width: 36, height: 36, borderRadius: '50%',
          background: bg, border: `1px solid ${border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: c, flexShrink: 0,
        }}>{action}</div>
      )}
    </div>
  );
}

// ─── Empty-state hero (large illustration + title + subtitle + CTA) ─
function JEmptyHero({ illus, eyebrow, title, subtitle, cta, secondaryCta, accent }) {
  return (
    <div style={{
      padding: '32px 22px 16px',
      display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
    }}>
      <div style={{
        width: 140, height: 140, borderRadius: 32, marginBottom: 18,
        background: `radial-gradient(circle at 50% 40%, ${accent}22 0%, rgba(255,255,255,0.03) 70%)`,
        border: `1px solid ${accent}22`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: `radial-gradient(circle at 50% 100%, ${accent}11 0%, transparent 60%)`,
        }} />
        <div style={{ position: 'relative' }}>{illus}</div>
      </div>
      {eyebrow && (
        <div style={{
          fontSize: 10, fontWeight: 800, color: accent,
          textTransform: 'uppercase', letterSpacing: 0.8,
        }}>{eyebrow}</div>
      )}
      <div style={{ marginTop: 6, fontSize: 20, fontWeight: 800, color: '#fff', letterSpacing: -0.4, textWrap: 'balance', maxWidth: 260, lineHeight: 1.2 }}>
        {title}
      </div>
      <div style={{ marginTop: 8, fontSize: 12, color: EYESPAY.textSoft, textWrap: 'pretty', maxWidth: 280, lineHeight: 1.5 }}>
        {subtitle}
      </div>
      {cta && (
        <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 8, width: '100%', maxWidth: 280 }}>
          <div style={{
            padding: '12px 18px', borderRadius: 14,
            background: `linear-gradient(135deg, ${accent}, ${EYESPAY.greenMid})`,
            color: '#06231a', fontWeight: 800, fontSize: 13,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            boxShadow: `0 14px 28px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.30)`,
          }}>
            {cta} {I.chev}
          </div>
          {secondaryCta && (
            <div style={{
              padding: '11px 18px', borderRadius: 14,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              color: '#fff', fontWeight: 700, fontSize: 12,
              textAlign: 'center',
            }}>
              {secondaryCta}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Section header inside a screen ─────────────────────────
function JSection({ eyebrow, title, action, accent, children, mt = 18, px = 16 }) {
  return (
    <div style={{ marginTop: mt, padding: `0 ${px}px` }}>
      {(title || eyebrow) && (
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 10,
        }}>
          <div>
            {eyebrow && <div style={{
              fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8,
            }}>{eyebrow}</div>}
            {title && <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', marginTop: 2 }}>{title}</div>}
          </div>
          {action && <span style={{ fontSize: 11, color: accent, fontWeight: 700 }}>{action}</span>}
        </div>
      )}
      {children}
    </div>
  );
}

// ─── Generic list row ───────────────────────────────────────
function JRow({ icon, iconTint, title, sub, right, accent, active }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '12px 14px', borderRadius: 16,
      background: active ? `${accent}14` : 'rgba(255,255,255,0.04)',
      border: active ? `1px solid ${accent}44` : '1px solid rgba(255,255,255,0.06)',
    }}>
      {icon && (
        <div style={{
          width: 38, height: 38, borderRadius: 12,
          background: `${iconTint || accent}1f`, color: iconTint || accent,
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
        }}>{icon}</div>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</div>
        {sub && <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 1 }}>{sub}</div>}
      </div>
      {right && <div style={{ flexShrink: 0 }}>{right}</div>}
    </div>
  );
}

// ─── Progress bar ───────────────────────────────────────────
function JProgress({ pct, accent }) {
  return (
    <div style={{ height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
      <div style={{
        width: `${Math.max(0, Math.min(1, pct)) * 100}%`, height: '100%',
        background: `linear-gradient(90deg, ${accent}, ${EYESPAY.greenLime})`,
        boxShadow: `0 0 8px ${accent}66`,
        transition: 'width 0.4s',
      }} />
    </div>
  );
}

// ─── Stage badge (Jour 0 / Jour 1 / Jour 7) ─────────────────
function JStageBadge({ stage, accent }) {
  return (
    <div style={{
      position: 'absolute', top: 50, right: 14, zIndex: 40,
      padding: '4px 9px', borderRadius: 999,
      background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(12px)',
      border: `1px solid ${accent}66`,
      fontSize: 9, fontWeight: 800, color: accent,
      textTransform: 'uppercase', letterSpacing: 0.6, whiteSpace: 'nowrap',
    }}>
      {stage}
    </div>
  );
}

// ─── Illustrations (inline SVG, accent-tinted) ──────────────
const Illus = {
  envelope: (accent) => (
    <svg width="84" height="84" viewBox="0 0 84 84" fill="none">
      <rect x="10" y="22" width="64" height="44" rx="8" fill={`${accent}22`} stroke={accent} strokeWidth="1.5" />
      <path d="M10 26l32 22 32-22" stroke={accent} strokeWidth="1.5" fill="none" />
      <circle cx="62" cy="20" r="8" fill={accent} />
      <text x="62" y="25" textAnchor="middle" fill="#06231a" fontSize="12" fontWeight="900">!</text>
    </svg>
  ),
  bell: (accent) => (
    <svg width="84" height="84" viewBox="0 0 84 84" fill="none">
      <path d="M22 38a20 20 0 1 1 40 0v16l5 8H17l5-8z" fill={`${accent}22`} stroke={accent} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M36 66a6 6 0 0 0 12 0" stroke={accent} strokeWidth="1.5" fill="none" />
      <text x="62" y="32" textAnchor="middle" fill={accent} fontSize="16" fontWeight="900" opacity="0.55">z</text>
      <text x="70" y="22" textAnchor="middle" fill={accent} fontSize="11" fontWeight="900" opacity="0.35">z</text>
    </svg>
  ),
  chart: (accent) => (
    <svg width="100" height="84" viewBox="0 0 100 84" fill="none">
      <rect x="8" y="14" width="84" height="58" rx="8" fill={`${accent}14`} stroke={accent} strokeWidth="1.5" strokeDasharray="3 4" />
      <path d="M14 60 L 30 48 L 44 54 L 60 32 L 76 38 L 86 22" stroke={accent} strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="86" cy="22" r="4" fill={accent} />
    </svg>
  ),
  receipt: (accent) => (
    <svg width="72" height="92" viewBox="0 0 72 92" fill="none">
      <path d="M12 6h48v76l-6-4-6 4-6-4-6 4-6-4-6 4-6-4-6 4z" fill={`${accent}22`} stroke={accent} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M22 26h28M22 38h22M22 50h28M22 62h16" stroke={accent} strokeWidth="1.5" strokeLinecap="round" opacity="0.55" />
    </svg>
  ),
  user: (accent) => (
    <svg width="80" height="84" viewBox="0 0 84 84" fill="none">
      <circle cx="42" cy="32" r="14" fill={`${accent}22`} stroke={accent} strokeWidth="1.5" />
      <path d="M14 78a28 28 0 0 1 56 0" fill={`${accent}22`} stroke={accent} strokeWidth="1.5" />
      <circle cx="62" cy="22" r="9" fill={accent} />
      <path d="M58 22l3 3 5-5" stroke="#06231a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  party: (accent) => (
    <svg width="92" height="84" viewBox="0 0 92 84" fill="none">
      <path d="M16 70 L 36 28 L 60 44 L 76 22" stroke={accent} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {[[16,70],[36,28],[60,44],[76,22]].map(([x,y],i)=>(<circle key={i} cx={x} cy={y} r="4" fill={accent} />))}
      <circle cx="76" cy="22" r="9" fill={`${accent}44`} />
      <path d="M82 8l-2 4M88 18l-4 0M82 24l-2-4" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
};

Object.assign(window, { JScreen, JTopBar, JEmptyHero, JSection, JRow, JProgress, JStageBadge, Illus });
