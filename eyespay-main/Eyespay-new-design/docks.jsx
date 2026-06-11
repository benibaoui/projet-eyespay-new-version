// Eyespay — Floating dock explorations
// 6 concepts to handle "too many pages". Loaded after shared.jsx.
// Each dock exports a single component used inside a PhoneStage.

// ════════════════════════════════════════════════════════════
// Shared chrome — a faded phone stage so docks always sit on
// believable Eyespay content (status bar + balance preview).
// ════════════════════════════════════════════════════════════
const DOCK_W = 360;
const DOCK_H = 720;

function PhoneStage({ children, screen = 'home', dim = 0.55, note }) {
  return (
    <div style={{
      position: 'relative', width: DOCK_W, height: DOCK_H,
      borderRadius: 44, overflow: 'hidden',
      background: EYESPAY.bgDeep, color: '#fff',
      boxShadow: '0 30px 60px rgba(0,0,0,0.35), 0 0 0 1px rgba(0,0,0,0.08)',
      fontFamily: 'Inter, sans-serif',
    }}>
      {/* faded screen behind */}
      <PhoneScreen screen={screen} dim={dim} />
      {/* dock zone */}
      {children}
      {/* corner note */}
      {note && (
        <div style={{
          position: 'absolute', top: 56, left: 18, right: 18,
          display: 'flex', justifyContent: 'space-between',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 10, color: 'rgba(255,255,255,0.55)',
          letterSpacing: 1.2, textTransform: 'uppercase',
        }}>
          <span style={{
            padding: '4px 9px', borderRadius: 999,
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}>{note}</span>
        </div>
      )}
    </div>
  );
}

function PhoneScreen({ screen, dim }) {
  // Pick a believable background per page
  const bg = {
    home:    { hue: 145, label: 'Solde · Aurore',     amount: '147 250', icon: 'home' },
    avis:    { hue: 350, label: 'Avis & Achats',       amount: '32 avis',  icon: 'shop' },
    tontine: { hue: 215, label: 'Tontine Famille',    amount: '8 / 12',   icon: 'users' },
  }[screen] || { hue: 145, label: '', amount: '' };

  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      {/* Aurora gradient */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `
          radial-gradient(80% 55% at 50% -8%, oklch(0.62 0.18 ${bg.hue})66 0%, transparent 65%),
          radial-gradient(70% 50% at 8% 100%, oklch(0.38 0.14 ${bg.hue})4d 0%, transparent 70%),
          ${EYESPAY.bgDeep}`,
      }} />
      {/* status bar */}
      <div style={{
        position: 'absolute', top: 14, left: 26, right: 26,
        display: 'flex', justifyContent: 'space-between',
        fontSize: 13.5, fontWeight: 600, color: '#fff',
      }}>
        <span>9:41</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ display: 'flex', gap: 1.5, alignItems: 'flex-end' }}>
            {[3, 5, 7, 9].map((h, i) => (<span key={i} style={{ width: 2.4, height: h, background: '#fff', borderRadius: 0.5 }} />))}
          </span>
          <svg width="20" height="10" viewBox="0 0 24 11"><rect x="0.5" y="0.5" width="20" height="10" rx="2.5" fill="none" stroke="#fff" strokeOpacity="0.45" /><rect x="2" y="2" width="17" height="7" rx="1.5" fill="#fff" /></svg>
        </span>
      </div>

      {/* Page content — heavily abstracted so dock is the star */}
      <div style={{ position: 'absolute', inset: 0, opacity: dim }}>
        <PhoneContent screen={screen} bg={bg} />
      </div>
    </div>
  );
}

function PhoneContent({ screen, bg }) {
  if (screen === 'avis') {
    return (
      <div style={{ position: 'absolute', inset: 0, padding: '95px 18px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase' }}>Avis & Achats</div>
            <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, letterSpacing: -0.6 }}>Pour toi</div>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {[{ h: 140, hue: 28 }, { h: 110, hue: 215 }, { h: 100, hue: 350 }, { h: 130, hue: 45 }, { h: 120, hue: 165 }, { h: 105, hue: 320 }].map((t, i) => (
            <div key={i} style={{
              height: t.h, borderRadius: 14,
              background: `linear-gradient(150deg, oklch(0.6 0.18 ${t.hue}), oklch(0.32 0.12 ${t.hue}))`,
              border: '1px solid rgba(255,255,255,0.08)',
            }} />
          ))}
        </div>
      </div>
    );
  }
  if (screen === 'tontine') {
    return (
      <div style={{ position: 'absolute', inset: 0, padding: '95px 18px 0' }}>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase' }}>Tontine</div>
        <div style={{ fontSize: 22, fontWeight: 800, marginTop: 4, letterSpacing: -0.6 }}>Mes tontines</div>
        {[1, 2, 3].map(i => (
          <div key={i} style={{
            marginTop: 12, padding: 14, borderRadius: 18,
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.07)',
            height: 80,
          }} />
        ))}
      </div>
    );
  }
  // home (default)
  return (
    <div style={{ position: 'absolute', inset: 0, padding: '90px 22px 0' }}>
      <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase' }}>Solde principal</div>
      <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -2, marginTop: 4 }}>
        147 250<span style={{ fontSize: 18, opacity: 0.45, marginLeft: 6 }}>XOF</span>
      </div>
      <div style={{
        marginTop: 18, height: 138, borderRadius: 22,
        background: 'linear-gradient(135deg, #16a34a, #4ade80)',
        boxShadow: '0 20px 40px rgba(74,222,128,0.25)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: 14, left: 16, fontSize: 11, fontWeight: 700, opacity: 0.8, letterSpacing: 1.2 }}>EYESPAY · CARTE</div>
        <div style={{ position: 'absolute', bottom: 14, left: 16, fontFamily: 'JetBrains Mono, monospace', fontSize: 14, letterSpacing: 2 }}>•••• 4582</div>
      </div>
      <div style={{ marginTop: 18 }}>
        {[1, 2, 3].map(i => (
          <div key={i} style={{
            marginTop: 8, padding: 14, borderRadius: 14,
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.05)',
            height: 48,
          }} />
        ))}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// Dock primitives
// ════════════════════════════════════════════════════════════
const glassFill = 'rgba(12, 22, 18, 0.55)';
const glassBorder = '1px solid rgba(255,255,255,0.12)';
const glassShadow = '0 18px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.10)';

function DockIcon({ icon, active, accent = EYESPAY.greenBright, size = 44, label }) {
  return (
    <div style={{
      position: 'relative',
      height: size, minWidth: size,
      padding: active && label ? '0 16px 0 12px' : 0,
      borderRadius: 999,
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
      background: active
        ? `linear-gradient(140deg, #fff, oklch(0.94 0.12 145))`
        : 'transparent',
      color: active ? '#06231a' : 'rgba(255,255,255,0.72)',
      boxShadow: active ? `0 8px 20px ${accent}55, inset 0 0 0 2px ${accent}44` : 'none',
      transition: 'all .3s cubic-bezier(.3,.8,.3,1)',
      flexShrink: 0,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: size, height: size }}>
        {icon}
      </div>
      {active && label && (
        <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: -0.2, paddingRight: 2 }}>{label}</span>
      )}
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 01 · LIQUID PILL — refined classic, active label deploys
// ════════════════════════════════════════════════════════════
function DockLiquidPill({ accent = EYESPAY.greenBright, activeIdx = 0 }) {
  const items = [
    { key: 'home', icon: I.home, label: 'Wallet' },
    { key: 'avis', icon: I.shop, label: 'Avis' },
    { key: 'tontine', icon: I.users, label: 'Tontine' },
    { key: 'msg', icon: I.bell, label: 'Inbox' },
    { key: 'more', icon: I.more, label: 'Plus' },
  ];
  return (
    <div style={{
      position: 'absolute', left: '50%', bottom: 28, transform: 'translateX(-50%)',
      display: 'flex', alignItems: 'center', gap: 4, padding: 6,
      background: glassFill, backdropFilter: 'blur(28px) saturate(160%)',
      WebkitBackdropFilter: 'blur(28px) saturate(160%)',
      border: glassBorder, borderRadius: 999, boxShadow: glassShadow,
    }}>
      {items.map((it, i) => (
        <DockIcon key={it.key} icon={it.icon} label={it.label} active={i === activeIdx} accent={accent} />
      ))}
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 02 · SPLIT FAB — hero center action, 2 pills around
// ════════════════════════════════════════════════════════════
function DockSplitFAB({ accent = EYESPAY.greenBright }) {
  const left = [{ icon: I.home, active: true }, { icon: I.shop }];
  const right = [{ icon: I.users }, { icon: I.user }];
  const pillStyle = {
    display: 'flex', alignItems: 'center', gap: 4, padding: 5,
    background: glassFill, backdropFilter: 'blur(28px) saturate(160%)',
    WebkitBackdropFilter: 'blur(28px) saturate(160%)',
    border: glassBorder, borderRadius: 999, boxShadow: glassShadow,
  };
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 28,
      display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8,
    }}>
      <div style={pillStyle}>
        {left.map((it, i) => (<DockIcon key={i} icon={it.icon} active={it.active} accent={accent} />))}
      </div>
      {/* center FAB */}
      <div style={{
        width: 72, height: 72, borderRadius: '50%',
        background: `linear-gradient(140deg, ${EYESPAY.greenLime}, ${accent})`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#06231a',
        boxShadow: `0 0 0 6px ${accent}1c, 0 18px 36px ${accent}66, inset 0 1px 0 rgba(255,255,255,0.4)`,
        position: 'relative',
      }}>
        <Icon d="M5 12h14M13 5l7 7-7 7" size={28} stroke={2.8} />
        <span style={{
          position: 'absolute', top: -10, right: -4,
          padding: '2px 6px', borderRadius: 999,
          background: EYESPAY.rose, color: '#fff',
          fontSize: 9, fontWeight: 800, letterSpacing: 0.3,
        }}>PAYER</span>
      </div>
      <div style={pillStyle}>
        {right.map((it, i) => (<DockIcon key={i} icon={it.icon} active={it.active} accent={accent} />))}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 03 · BOUQUET — 3 icons + "+", expanded radial fan
// ════════════════════════════════════════════════════════════
function DockBouquet({ accent = EYESPAY.greenBright, expanded = false }) {
  const items = [
    { icon: I.shop, label: 'Avis', angle: -170 },
    { icon: I.users, label: 'Tontine', angle: -148 },
    { icon: I.card, label: 'Cartes', angle: -126 },
    { icon: I.chart, label: 'Stats', angle: -98 },
    { icon: I.calendar, label: 'Agenda', angle: -82 },
    { icon: I.bank, label: 'Banque', angle: -54 },
    { icon: I.bell, label: 'Alertes', angle: -32 },
    { icon: I.user, label: 'Profil', angle: -10 },
  ];
  const R = 132; // fan radius
  return (
    <>
      {/* expanded scrim + bouquet */}
      {expanded && (
        <>
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(60% 50% at 50% 95%, rgba(4,8,6,0.85) 0%, rgba(4,8,6,0.3) 60%, transparent 100%)',
            backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
            zIndex: 5,
          }} />
          {items.map((it, i) => {
            const x = Math.cos(it.angle * Math.PI / 180) * R;
            const y = Math.sin(it.angle * Math.PI / 180) * R;
            return (
              <div key={i} style={{
                position: 'absolute', left: '50%', bottom: 60, zIndex: 7,
                transform: `translate(calc(-50% + ${x}px), ${-y}px)`,
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
              }}>
                <div style={{
                  width: 54, height: 54, borderRadius: '50%',
                  background: 'rgba(255,255,255,0.95)', color: '#06231a',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: `0 12px 24px rgba(0,0,0,0.4), 0 0 0 1px ${accent}22`,
                }}>{it.icon}</div>
                <span style={{ fontSize: 10, fontWeight: 700, color: '#fff', textShadow: '0 1px 4px rgba(0,0,0,0.6)' }}>{it.label}</span>
              </div>
            );
          })}
        </>
      )}

      {/* resting dock */}
      <div style={{
        position: 'absolute', left: '50%', bottom: 28, transform: 'translateX(-50%)',
        display: 'flex', alignItems: 'center', gap: 4, padding: 6,
        background: glassFill, backdropFilter: 'blur(28px) saturate(160%)',
        WebkitBackdropFilter: 'blur(28px) saturate(160%)',
        border: glassBorder, borderRadius: 999, boxShadow: glassShadow,
        zIndex: 10,
      }}>
        <DockIcon icon={I.home} active={!expanded} label={!expanded ? 'Wallet' : null} accent={accent} />
        <DockIcon icon={I.send} />
        <DockIcon icon={I.qr} />
        {/* the + button (rotates when open) */}
        <div style={{
          width: 50, height: 50, borderRadius: '50%',
          background: expanded ? '#fff' : `linear-gradient(140deg, ${EYESPAY.greenLime}, ${accent})`,
          color: '#06231a',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: expanded ? '0 6px 14px rgba(0,0,0,0.4)' : `0 8px 20px ${accent}66`,
          transform: expanded ? 'rotate(45deg)' : 'none',
          transition: 'all .35s cubic-bezier(.3,.8,.3,1)',
        }}>
          <Icon d="M12 5v14M5 12h14" size={22} stroke={2.6} />
        </div>
      </div>
    </>
  );
}

// ════════════════════════════════════════════════════════════
// 04 · ADAPTIVE — same chrome, items morph per page
// ════════════════════════════════════════════════════════════
function DockAdaptive({ accent = EYESPAY.greenBright, ctx = 'home' }) {
  const sets = {
    home:    { label: 'Wallet',  items: [{ icon: I.home, active: true }, { icon: I.swap }, { icon: I.card }, { icon: I.chart }, { icon: I.bell }] },
    avis:    { label: 'Avis',    items: [{ icon: I.grid }, { icon: I.sparkle, active: true }, { icon: I.search }, { icon: I.shop }, { icon: I.user }] },
    tontine: { label: 'Tontine', items: [{ icon: I.users, active: true }, { icon: I.calendar }, { icon: I.plus }, { icon: I.bank }, { icon: I.bell }] },
  };
  const s = sets[ctx];
  return (
    <div style={{
      position: 'absolute', left: '50%', bottom: 28, transform: 'translateX(-50%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
    }}>
      {/* context badge above the dock */}
      <div style={{
        padding: '4px 10px 4px 8px', borderRadius: 999,
        background: glassFill, backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        border: glassBorder, color: accent,
        fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 700,
        letterSpacing: 1, textTransform: 'uppercase',
        display: 'flex', alignItems: 'center', gap: 6,
      }}>
        <span style={{
          width: 6, height: 6, borderRadius: '50%', background: accent,
          boxShadow: `0 0 8px ${accent}`,
        }} />
        {s.label}
      </div>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 4, padding: 6,
        background: glassFill, backdropFilter: 'blur(28px) saturate(160%)',
        WebkitBackdropFilter: 'blur(28px) saturate(160%)',
        border: glassBorder, borderRadius: 999, boxShadow: glassShadow,
      }}>
        {s.items.map((it, i) => (
          <DockIcon key={i} icon={it.icon} active={it.active} accent={accent} />
        ))}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 05 · SWIPE STRIP — horizontal scroll, peek of next
// ════════════════════════════════════════════════════════════
function DockSwipeStrip({ accent = EYESPAY.greenBright }) {
  const items = [
    { icon: I.home, label: 'Wallet', active: true },
    { icon: I.shop, label: 'Avis' },
    { icon: I.users, label: 'Tontine' },
    { icon: I.card, label: 'Cartes' },
    { icon: I.send, label: 'Envoyer' },
    { icon: I.chart, label: 'Stats' },
    { icon: I.bell, label: 'Alertes' },
    { icon: I.user, label: 'Profil' },
  ];
  return (
    <div style={{
      position: 'absolute', left: 12, right: 12, bottom: 28,
      padding: '6px 6px',
      background: glassFill, backdropFilter: 'blur(28px) saturate(160%)',
      WebkitBackdropFilter: 'blur(28px) saturate(160%)',
      border: glassBorder, borderRadius: 32, boxShadow: glassShadow,
      overflow: 'hidden', position: 'absolute',
    }}>
      <div style={{
        display: 'flex', gap: 4,
        // Show first 5, peek 6th, hide the rest
        transform: 'translateX(0)',
        WebkitMaskImage: 'linear-gradient(90deg, #000 0, #000 88%, transparent 100%)',
        maskImage: 'linear-gradient(90deg, #000 0, #000 88%, transparent 100%)',
      }}>
        {items.map((it, i) => (
          <div key={i} style={{
            flex: '0 0 auto',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1,
            width: 58, paddingTop: 4, paddingBottom: 4,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 14,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: it.active ? `linear-gradient(140deg, #fff, oklch(0.94 0.12 145))` : 'transparent',
              color: it.active ? '#06231a' : 'rgba(255,255,255,0.72)',
              boxShadow: it.active ? `0 6px 16px ${accent}55` : 'none',
            }}>
              {React.cloneElement(it.icon, { ...it.icon.props, size: 18 })}
            </div>
            <span style={{
              fontSize: 9, fontWeight: 700, letterSpacing: 0.2,
              color: it.active ? '#fff' : 'rgba(255,255,255,0.55)',
            }}>{it.label}</span>
          </div>
        ))}
      </div>
      {/* page dots under the dock */}
      <div style={{
        position: 'absolute', left: '50%', bottom: -14, transform: 'translateX(-50%)',
        display: 'flex', gap: 4,
      }}>
        {[0, 1].map(i => (
          <span key={i} style={{
            width: i === 0 ? 16 : 6, height: 4, borderRadius: 999,
            background: i === 0 ? accent : 'rgba(255,255,255,0.25)',
          }} />
        ))}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 06 · BENTO TRAY — pull-up reveals full bento grid
// ════════════════════════════════════════════════════════════
function DockBentoTray({ accent = EYESPAY.greenBright, expanded = false }) {
  const tiles = [
    { icon: I.home, label: 'Wallet', sub: '147 250 XOF', span: 2, hue: 145, active: true },
    { icon: I.send, label: 'Envoyer', sub: 'rapide', hue: 145 },
    { icon: I.qr, label: 'Recevoir', sub: 'QR / lien', hue: 165 },
    { icon: I.shop, label: 'Avis & Achats', sub: '12 nouveaux', span: 2, hue: 350 },
    { icon: I.users, label: 'Tontine', sub: '3 actives', hue: 215 },
    { icon: I.card, label: 'Cartes', sub: '2', hue: 45 },
    { icon: I.chart, label: 'Stats', sub: 'mois', hue: 165 },
    { icon: I.bell, label: 'Alertes', sub: '3', hue: 28 },
    { icon: I.user, label: 'Profil', sub: 'KYC ✓', hue: 280 },
  ];
  return (
    <>
      {expanded && (
        <>
          <div style={{
            position: 'absolute', inset: 0,
            background: 'rgba(4,8,6,0.78)',
            backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
            zIndex: 5,
          }} />
          <div style={{
            position: 'absolute', left: 14, right: 14, bottom: 14,
            padding: 14, paddingTop: 18,
            background: 'rgba(20, 32, 26, 0.78)',
            border: '1px solid rgba(255,255,255,0.10)',
            borderRadius: 30, boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
            backdropFilter: 'blur(40px) saturate(180%)',
            WebkitBackdropFilter: 'blur(40px) saturate(180%)',
            zIndex: 6,
          }}>
            <div style={{
              position: 'absolute', top: 6, left: '50%', transform: 'translateX(-50%)',
              width: 40, height: 4, borderRadius: 999,
              background: 'rgba(255,255,255,0.25)',
            }} />
            {/* spotlight search */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '9px 12px', borderRadius: 14, marginBottom: 12,
              background: 'rgba(0,0,0,0.3)',
              border: '1px solid rgba(255,255,255,0.06)',
              color: EYESPAY.textSoft, fontSize: 13,
            }}>
              {React.cloneElement(I.search, { ...I.search.props, size: 16 })}
              <span>Rechercher une page, un contact…</span>
              <span style={{ marginLeft: 'auto', fontFamily: 'JetBrains Mono, monospace', fontSize: 10, padding: '2px 5px', borderRadius: 5, background: 'rgba(255,255,255,0.08)' }}>⌘K</span>
            </div>
            <div style={{
              display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8,
            }}>
              {tiles.map((t, i) => (
                <div key={i} style={{
                  gridColumn: t.span === 2 ? 'span 2' : 'span 1',
                  padding: 12, height: 84, borderRadius: 18,
                  background: t.active
                    ? `linear-gradient(140deg, oklch(0.5 0.18 ${t.hue}), oklch(0.3 0.12 ${t.hue}))`
                    : 'rgba(255,255,255,0.04)',
                  border: t.active ? `1px solid ${accent}55` : '1px solid rgba(255,255,255,0.06)',
                  display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                  position: 'relative', overflow: 'hidden',
                }}>
                  <div style={{
                    width: 30, height: 30, borderRadius: 9,
                    background: t.active ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.08)',
                    color: t.active ? '#fff' : EYESPAY.textSoft,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>{React.cloneElement(t.icon, { ...t.icon.props, size: 15 })}</div>
                  <div>
                    <div style={{ fontSize: 12.5, fontWeight: 800, letterSpacing: -0.2 }}>{t.label}</div>
                    <div style={{ fontSize: 10, color: t.active ? 'rgba(255,255,255,0.7)' : EYESPAY.textMuted, marginTop: 1 }}>{t.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* resting handle dock */}
      {!expanded && (
        <div style={{
          position: 'absolute', left: '50%', bottom: 28, transform: 'translateX(-50%)',
          display: 'flex', alignItems: 'center', gap: 4, padding: 6,
          background: glassFill, backdropFilter: 'blur(28px) saturate(160%)',
          WebkitBackdropFilter: 'blur(28px) saturate(160%)',
          border: glassBorder, borderRadius: 999, boxShadow: glassShadow,
        }}>
          <DockIcon icon={I.home} active={true} label="Wallet" accent={accent} />
          <DockIcon icon={I.send} />
          <DockIcon icon={I.bell} />
          {/* bento handle */}
          <div style={{
            width: 46, height: 46, borderRadius: 14,
            background: 'rgba(255,255,255,0.10)',
            border: '1px solid rgba(255,255,255,0.14)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'rgba(255,255,255,0.85)',
          }}>{React.cloneElement(I.grid, { ...I.grid.props, size: 18 })}</div>
        </div>
      )}
    </>
  );
}

// ════════════════════════════════════════════════════════════
// LIVE wrappers — interactive variants (own state + animations)
// ════════════════════════════════════════════════════════════

function DockBouquetLive({ accent = EYESPAY.greenBright }) {
  const [open, setOpen] = React.useState(false);
  const items = [
    { icon: I.shop, label: 'Avis', angle: -170, hue: 350 },
    { icon: I.users, label: 'Tontine', angle: -148, hue: 215 },
    { icon: I.card, label: 'Cartes', angle: -126, hue: 45 },
    { icon: I.chart, label: 'Stats', angle: -98, hue: 165 },
    { icon: I.calendar, label: 'Agenda', angle: -82, hue: 280 },
    { icon: I.bank, label: 'Banque', angle: -54, hue: 145 },
    { icon: I.bell, label: 'Alertes', angle: -32, hue: 28 },
    { icon: I.user, label: 'Profil', angle: -10, hue: 320 },
  ];
  const R = 132;
  return (
    <>
      {/* scrim — fades in */}
      <div
        onClick={() => setOpen(false)}
        style={{
          position: 'absolute', inset: 0, zIndex: 4, cursor: open ? 'pointer' : 'default',
          background: 'radial-gradient(60% 50% at 50% 95%, rgba(4,8,6,0.85) 0%, rgba(4,8,6,0.3) 60%, transparent 100%)',
          backdropFilter: open ? 'blur(12px)' : 'blur(0px)',
          WebkitBackdropFilter: open ? 'blur(12px)' : 'blur(0px)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity .35s, backdrop-filter .35s, -webkit-backdrop-filter .35s',
        }}
      />

      {/* bouquet items — fan out from dock center */}
      {items.map((it, i) => {
        const x = Math.cos(it.angle * Math.PI / 180) * R;
        const y = Math.sin(it.angle * Math.PI / 180) * R;
        const delay = i * 28;
        return (
          <div key={i}
            onClick={() => setOpen(false)}
            style={{
              position: 'absolute', left: '50%', bottom: 60, zIndex: 7,
              transform: open
                ? `translate(calc(-50% + ${x}px), ${-y}px) scale(1)`
                : 'translate(-50%, 0) scale(0.4)',
              opacity: open ? 1 : 0,
              pointerEvents: open ? 'auto' : 'none',
              cursor: 'pointer',
              transition: `transform .42s cubic-bezier(.34,1.56,.64,1) ${delay}ms, opacity .3s ${delay}ms`,
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
            }}>
            <div style={{
              width: 54, height: 54, borderRadius: '50%',
              background: `linear-gradient(140deg, oklch(0.78 0.16 ${it.hue}), oklch(0.55 0.18 ${it.hue}))`,
              color: '#fff',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 12px 24px rgba(0,0,0,0.45), 0 0 0 1.5px rgba(255,255,255,0.12)`,
            }}>{it.icon}</div>
            <span style={{ fontSize: 10, fontWeight: 700, color: '#fff', textShadow: '0 1px 4px rgba(0,0,0,0.7)', letterSpacing: 0.2 }}>{it.label}</span>
          </div>
        );
      })}

      {/* resting dock — always visible, the + button toggles */}
      <div style={{
        position: 'absolute', left: '50%', bottom: 28, transform: 'translateX(-50%)',
        display: 'flex', alignItems: 'center', gap: 4, padding: 6,
        background: glassFill, backdropFilter: 'blur(28px) saturate(160%)',
        WebkitBackdropFilter: 'blur(28px) saturate(160%)',
        border: glassBorder, borderRadius: 999, boxShadow: glassShadow,
        zIndex: 10,
      }}>
        <DockIcon icon={I.home} active={!open} label={!open ? 'Wallet' : null} accent={accent} />
        <DockIcon icon={I.send} />
        <DockIcon icon={I.qr} />
        <div onClick={() => setOpen(o => !o)} style={{
          width: 50, height: 50, borderRadius: '50%', cursor: 'pointer',
          background: open ? '#fff' : `linear-gradient(140deg, ${EYESPAY.greenLime}, ${accent})`,
          color: '#06231a',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: open ? '0 6px 14px rgba(0,0,0,0.4)' : `0 8px 20px ${accent}66`,
          transform: open ? 'rotate(45deg)' : 'none',
          transition: 'all .35s cubic-bezier(.3,.8,.3,1)',
        }}>
          <Icon d="M12 5v14M5 12h14" size={22} stroke={2.6} />
        </div>
      </div>

      {/* hint when closed */}
      {!open && <LiveHint label="Tape le + pour voir la magie" />}
    </>
  );
}

function DockBentoTrayLive({ accent = EYESPAY.greenBright }) {
  const [open, setOpen] = React.useState(false);
  const tiles = [
    { icon: I.home, label: 'Wallet', sub: '147 250 XOF', span: 2, hue: 145, active: true },
    { icon: I.send, label: 'Envoyer', sub: 'rapide', hue: 145 },
    { icon: I.qr, label: 'Recevoir', sub: 'QR / lien', hue: 165 },
    { icon: I.shop, label: 'Avis & Achats', sub: '12 nouveaux', span: 2, hue: 350 },
    { icon: I.users, label: 'Tontine', sub: '3 actives', hue: 215 },
    { icon: I.card, label: 'Cartes', sub: '2', hue: 45 },
    { icon: I.chart, label: 'Stats', sub: 'mois', hue: 165 },
    { icon: I.bell, label: 'Alertes', sub: '3', hue: 28 },
    { icon: I.user, label: 'Profil', sub: 'KYC ✓', hue: 280 },
  ];
  return (
    <>
      {/* scrim */}
      <div
        onClick={() => setOpen(false)}
        style={{
          position: 'absolute', inset: 0, zIndex: 5,
          background: 'rgba(4,8,6,0.78)',
          backdropFilter: open ? 'blur(16px)' : 'blur(0px)',
          WebkitBackdropFilter: open ? 'blur(16px)' : 'blur(0px)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity .35s, backdrop-filter .35s, -webkit-backdrop-filter .35s',
          cursor: open ? 'pointer' : 'default',
        }}
      />

      {/* bento sheet */}
      <div style={{
        position: 'absolute', left: 14, right: 14, bottom: 14,
        padding: 14, paddingTop: 18,
        background: 'rgba(20, 32, 26, 0.82)',
        border: '1px solid rgba(255,255,255,0.10)',
        borderRadius: 30, boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
        backdropFilter: 'blur(40px) saturate(180%)',
        WebkitBackdropFilter: 'blur(40px) saturate(180%)',
        zIndex: 6,
        transform: open ? 'translateY(0)' : 'translateY(108%)',
        opacity: open ? 1 : 0,
        transition: 'transform .42s cubic-bezier(.3,.9,.3,1), opacity .3s',
      }}>
        <div style={{
          position: 'absolute', top: 6, left: '50%', transform: 'translateX(-50%)',
          width: 40, height: 4, borderRadius: 999,
          background: 'rgba(255,255,255,0.25)',
        }} />
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '9px 12px', borderRadius: 14, marginBottom: 12,
          background: 'rgba(0,0,0,0.3)',
          border: '1px solid rgba(255,255,255,0.06)',
          color: EYESPAY.textSoft, fontSize: 13,
        }}>
          {React.cloneElement(I.search, { ...I.search.props, size: 16 })}
          <span>Rechercher une page, un contact…</span>
          <span style={{ marginLeft: 'auto', fontFamily: 'JetBrains Mono, monospace', fontSize: 10, padding: '2px 5px', borderRadius: 5, background: 'rgba(255,255,255,0.08)' }}>⌘K</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {tiles.map((t, i) => (
            <div key={i} style={{
              gridColumn: t.span === 2 ? 'span 2' : 'span 1',
              padding: 12, height: 84, borderRadius: 18, cursor: 'pointer',
              background: t.active
                ? `linear-gradient(140deg, oklch(0.5 0.18 ${t.hue}), oklch(0.3 0.12 ${t.hue}))`
                : 'rgba(255,255,255,0.04)',
              border: t.active ? `1px solid ${accent}55` : '1px solid rgba(255,255,255,0.06)',
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              transform: open ? 'translateY(0)' : 'translateY(20px)',
              opacity: open ? 1 : 0,
              transition: `transform .4s cubic-bezier(.34,1.4,.64,1) ${80 + i * 35}ms, opacity .3s ${80 + i * 35}ms`,
            }}>
              <div style={{
                width: 30, height: 30, borderRadius: 9,
                background: t.active ? 'rgba(255,255,255,0.18)' : 'rgba(255,255,255,0.08)',
                color: t.active ? '#fff' : EYESPAY.textSoft,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{React.cloneElement(t.icon, { ...t.icon.props, size: 15 })}</div>
              <div>
                <div style={{ fontSize: 12.5, fontWeight: 800, letterSpacing: -0.2, color: '#fff' }}>{t.label}</div>
                <div style={{ fontSize: 10, color: t.active ? 'rgba(255,255,255,0.7)' : EYESPAY.textMuted, marginTop: 1 }}>{t.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* resting dock */}
      <div style={{
        position: 'absolute', left: '50%', bottom: 28, transform: 'translateX(-50%)',
        display: 'flex', alignItems: 'center', gap: 4, padding: 6,
        background: glassFill, backdropFilter: 'blur(28px) saturate(160%)',
        WebkitBackdropFilter: 'blur(28px) saturate(160%)',
        border: glassBorder, borderRadius: 999, boxShadow: glassShadow,
        zIndex: 10,
        opacity: open ? 0 : 1,
        transition: 'opacity .25s',
        pointerEvents: open ? 'none' : 'auto',
      }}>
        <DockIcon icon={I.home} active={true} label="Wallet" accent={accent} />
        <DockIcon icon={I.send} />
        <DockIcon icon={I.bell} />
        <div onClick={() => setOpen(true)} style={{
          width: 46, height: 46, borderRadius: 14, cursor: 'pointer',
          background: 'rgba(255,255,255,0.10)',
          border: '1px solid rgba(255,255,255,0.14)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'rgba(255,255,255,0.95)',
          transition: 'all .2s',
        }}>{React.cloneElement(I.grid, { ...I.grid.props, size: 18 })}</div>
      </div>

      {!open && <LiveHint label="Tape le carré pour ouvrir le tray" />}
    </>
  );
}

// ════════════════════════════════════════════════════════════
// 07 · FUSION — Bouquet x Bento. Minimal pill at rest, a bento
// bloom anchored to the dock when opened.
// ════════════════════════════════════════════════════════════
function DockFusionLive({ accent = EYESPAY.greenBright }) {
  const [open, setOpen] = React.useState(false);
  const tiles = [
    { icon: I.shop, label: 'Avis & Achats', sub: '12 nouveaux', span: 2, hue: 350 },
    { icon: I.users, label: 'Tontine', sub: '3 actives', hue: 215 },
    { icon: I.card, label: 'Cartes', sub: 'visa · 2', hue: 45 },
    { icon: I.chart, label: 'Stats', sub: 'ce mois', hue: 165 },
    { icon: I.bank, label: 'Banque', sub: 'lié', hue: 145 },
    { icon: I.bell, label: 'Alertes', sub: '3', hue: 28 },
    { icon: I.user, label: 'Profil', sub: 'KYC ✓', hue: 280 },
  ];
  return (
    <>
      {/* scrim (lighter than bento, lets the wallet glow through) */}
      <div
        onClick={() => setOpen(false)}
        style={{
          position: 'absolute', inset: 0, zIndex: 5,
          background: 'radial-gradient(70% 60% at 50% 100%, rgba(4,8,6,0.85) 0%, rgba(4,8,6,0.55) 50%, rgba(4,8,6,0.15) 100%)',
          backdropFilter: open ? 'blur(14px)' : 'blur(0px)',
          WebkitBackdropFilter: open ? 'blur(14px)' : 'blur(0px)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity .35s, backdrop-filter .35s, -webkit-backdrop-filter .35s',
          cursor: open ? 'pointer' : 'default',
        }}
      />

      {/* bento bloom — anchored to dock, blooms upward from the + center */}
      <div style={{
        position: 'absolute', left: 14, right: 14, bottom: 100,
        zIndex: 6,
        transformOrigin: '50% 100%',
        transform: open ? 'scale(1) translateY(0)' : 'scale(0.85) translateY(28px)',
        opacity: open ? 1 : 0,
        pointerEvents: open ? 'auto' : 'none',
        transition: 'transform .42s cubic-bezier(.34,1.4,.64,1), opacity .3s',
      }}>
        {/* search */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8,
          padding: '10px 14px', borderRadius: 16, marginBottom: 10,
          background: 'rgba(12,22,18,0.7)',
          backdropFilter: 'blur(28px) saturate(160%)',
          WebkitBackdropFilter: 'blur(28px) saturate(160%)',
          border: '1px solid rgba(255,255,255,0.10)',
          color: EYESPAY.textSoft, fontSize: 13,
          boxShadow: '0 16px 30px rgba(0,0,0,0.4)',
        }}>
          {React.cloneElement(I.search, { ...I.search.props, size: 16 })}
          <span>Rechercher…</span>
          <span style={{ marginLeft: 'auto', fontFamily: 'JetBrains Mono, monospace', fontSize: 10, padding: '2px 5px', borderRadius: 5, background: 'rgba(255,255,255,0.10)', color: '#fff' }}>⌘K</span>
        </div>
        {/* bento grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {tiles.map((t, i) => (
            <div key={i} style={{
              gridColumn: t.span === 2 ? 'span 2' : 'span 1',
              padding: 12, height: 82, borderRadius: 18, cursor: 'pointer',
              background: `linear-gradient(140deg, oklch(0.42 0.16 ${t.hue}), oklch(0.22 0.10 ${t.hue}))`,
              border: `1px solid oklch(0.5 0.18 ${t.hue} / 0.4)`,
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              boxShadow: `0 12px 24px oklch(0.4 0.14 ${t.hue} / 0.25)`,
              transform: open ? 'translateY(0)' : 'translateY(14px)',
              opacity: open ? 1 : 0,
              transition: `transform .42s cubic-bezier(.34,1.4,.64,1) ${100 + i * 38}ms, opacity .3s ${100 + i * 38}ms`,
            }}>
              <div style={{
                width: 30, height: 30, borderRadius: 9,
                background: 'rgba(255,255,255,0.18)', color: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>{React.cloneElement(t.icon, { ...t.icon.props, size: 15 })}</div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: -0.2, color: '#fff' }}>{t.label}</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.65)', marginTop: 1 }}>{t.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* resting dock — same chrome, the center action morphs */}
      <div style={{
        position: 'absolute', left: '50%', bottom: 28, transform: 'translateX(-50%)',
        display: 'flex', alignItems: 'center', gap: 4, padding: 6,
        background: glassFill, backdropFilter: 'blur(28px) saturate(160%)',
        WebkitBackdropFilter: 'blur(28px) saturate(160%)',
        border: glassBorder, borderRadius: 999, boxShadow: glassShadow,
        zIndex: 10,
      }}>
        <DockIcon icon={I.home} active={!open} label={!open ? 'Wallet' : null} accent={accent} />
        <DockIcon icon={I.send} />
        {/* central morphing button: grid → X */}
        <div onClick={() => setOpen(o => !o)} style={{
          width: 50, height: 50, borderRadius: open ? '50%' : 14, cursor: 'pointer',
          background: open ? '#fff' : `linear-gradient(140deg, ${EYESPAY.greenLime}, ${accent})`,
          color: '#06231a',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: open ? '0 6px 14px rgba(0,0,0,0.4)' : `0 8px 22px ${accent}66`,
          transition: 'all .35s cubic-bezier(.3,.8,.3,1)',
          position: 'relative',
        }}>
          {/* grid icon (closed) */}
          <div style={{
            position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
            opacity: open ? 0 : 1,
            transform: open ? 'rotate(45deg) scale(0.6)' : 'none',
            transition: 'all .3s',
          }}>{React.cloneElement(I.grid, { ...I.grid.props, size: 20, stroke: 2.2 })}</div>
          {/* X icon (open) */}
          <div style={{
            position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
            opacity: open ? 1 : 0,
            transform: open ? 'none' : 'rotate(-45deg) scale(0.6)',
            transition: 'all .3s',
          }}>
            <Icon d="M6 6 18 18M6 18 18 6" size={20} stroke={2.6} />
          </div>
        </div>
        <DockIcon icon={I.bell} />
        <DockIcon icon={I.user} />
      </div>

      {!open && <LiveHint label="Tape le carré lime pour ouvrir le hub" />}
    </>
  );
}

// Subtle hint above resting dock (auto-fades after a moment via CSS)
function LiveHint({ label }) {
  return (
    <div className="live-hint" style={{
      position: 'absolute', left: '50%', bottom: 100, transform: 'translateX(-50%)',
      padding: '5px 11px', borderRadius: 999,
      background: 'rgba(255,255,255,0.95)', color: '#06231a',
      fontSize: 10.5, fontWeight: 800, letterSpacing: -0.1,
      boxShadow: '0 10px 24px rgba(0,0,0,0.35)',
      zIndex: 15, whiteSpace: 'nowrap',
      pointerEvents: 'none',
    }}>
      <span style={{ marginRight: 5 }}>👆</span>{label}
    </div>
  );
}

Object.assign(window, {
  PhoneStage, DOCK_W, DOCK_H,
  DockLiquidPill, DockSplitFAB, DockBouquet,
  DockAdaptive, DockSwipeStrip, DockBentoTray,
  DockBouquetLive, DockBentoTrayLive, DockFusionLive,
});
