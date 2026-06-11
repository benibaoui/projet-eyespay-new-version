// Vendeur (Pro) — shared atoms.
// Extends shared.jsx with vendor-specific tokens, mini-icons & dock.
// Loaded AFTER shared.jsx, exposes everything on window.

// ─── Pro accent: same family as the client (greens), with a deeper
// "wood/forest" hero we'll reach for when we want the screen to feel
// like a counter rather than a wallet. ────────────────────────────
const EP_PRO = {
  ...EYESPAY,
  // Forest hero — slightly darker than the client aurora, closer to "comptoir"
  forestHero: 'radial-gradient(120% 90% at 15% 0%, #1f5b3b 0%, #0e3a25 38%, #06241a 65%, #040806 95%)',
  // Lime sweep used for "encaisser" CTAs
  limeSweep: 'linear-gradient(135deg, #a3e635 0%, #4ade80 55%, #16a34a 100%)',
  ink: '#06231a',
};

// Extra icons we'll need on the vendor side
const IP = {
  ...I,
  store:    <Icon d="M3 8l1.6-4h14.8L21 8M3 8h18v3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V8zM5 11v9h14v-9" />,
  link:     <Icon d="M10 14a4 4 0 0 0 5.6 0l3-3a4 4 0 0 0-5.6-5.6l-1 1M14 10a4 4 0 0 0-5.6 0l-3 3a4 4 0 0 0 5.6 5.6l1-1" />,
  pkg:      <Icon d="M3 7l9-4 9 4-9 4-9-4zM3 7v10l9 4 9-4V7M12 11v10" />,
  receipt:  <Icon d="M5 3h14v18l-3-2-3 2-3-2-3 2-2-2zM8 8h8M8 12h8M8 16h5" />,
  star:     <Icon d="M12 3l2.6 6 6.4.5-4.9 4.2 1.5 6.3L12 16.8 6.4 20l1.5-6.3L3 9.5 9.4 9z" />,
  withdraw: <Icon d="M12 4v10m0 0-4-4m4 4 4-4M5 18h14" />,
  scan:     <Icon d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M4 17v2a1 1 0 0 0 1 1h2M17 20h2a1 1 0 0 0 1-1v-2M7 9h2v6H7zM12 9h.01M12 12h.01M12 15h.01M15 9h2v6h-2z" />,
  pulse:    <Icon d="M3 12h4l2-7 4 14 2-7h6" />,
  arrowRt:  <Icon d="M5 12h14M13 6l6 6-6 6" />,
  clock:    <Icon d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2" />,
  share:    <Icon d="M18 8a3 3 0 1 0-2.8-4M6 15a3 3 0 1 0 2.8 4M18 21a3 3 0 1 0 0-6M9 13l6-3M9 14l6 3" />,
  copy:     <Icon d="M9 9h10v12H9zM5 5h10v4H9v6H5z" />,
  zap2:     <Icon d="M13 2L3 14h7l-1 8 11-12h-8z" stroke={2.2} />,
  cash:     <Icon d="M3 6h18v12H3zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6zM6 9v.01M6 15v.01M18 9v.01M18 15v.01" />,
  trend:    <Icon d="M3 17l6-6 4 4 8-8M14 7h7v7" />,
  bag:      <Icon d="M5 8h14l-1 12H6zM8 8V6a4 4 0 0 1 8 0v2" />,
  customers:<Icon d="M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 21a7 7 0 0 1 14 0M22 21a5 5 0 0 0-3-4.6" />,
};

// ─── Spacer for the iOS device's own status bar (which IOSDevice draws). ──
// Our dashboards use this in place of a custom status bar so we don't double up.
function ProStatusBar() {
  return <div style={{ height: 50 }} />;
}

// ─── Vendor dock (5 items, "Encaisser" pill in the middle) ───
function ProDock({ active = 0, accent = EYESPAY.greenBright, raised = true }) {
  const items = [
    { key: 'home',   icon: IP.home,   label: 'Accueil' },
    { key: 'shop',   icon: IP.store,  label: 'Boutique' },
    { key: 'zap',    icon: IP.zap2,   label: 'Encaisser', special: true },
    { key: 'rcpt',   icon: IP.receipt,label: 'Ventes' },
    { key: 'user',   icon: IP.user,   label: 'Profil' },
  ];
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      paddingBottom: 22, paddingTop: 14,
      background: raised
        ? 'linear-gradient(180deg, rgba(4,8,6,0) 0%, rgba(4,8,6,0.65) 35%, rgba(4,8,6,0.95) 80%)'
        : 'transparent',
      display: 'flex', justifyContent: 'space-around', alignItems: 'center',
      zIndex: 50, pointerEvents: 'auto',
    }}>
      {items.map((it, i) => {
        if (it.special) {
          return (
            <div key={it.key} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
              transform: 'translateY(-12px)',
            }}>
              <div style={{
                width: 56, height: 56, borderRadius: '50%',
                background: EP_PRO.limeSweep,
                color: EP_PRO.ink,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: `0 12px 30px ${accent}66, inset 0 1px 0 rgba(255,255,255,0.4)`,
                border: '3px solid #040806',
              }}>{it.icon}</div>
              <span style={{ fontSize: 9, fontWeight: 700, color: '#fff', letterSpacing: 0.4 }}>
                {it.label}
              </span>
            </div>
          );
        }
        const isActive = i === active;
        return (
          <div key={it.key} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            color: isActive ? accent : 'rgba(255,255,255,0.45)',
          }}>
            <div style={{
              width: 30, height: 30, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>{it.icon}</div>
            <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: 0.3 }}>{it.label}</span>
          </div>
        );
      })}
    </div>
  );
}

// ─── Shop pill (top-of-screen brand strip used on most variants) ─
function ShopHeader({ accent = EYESPAY.greenBright, name = 'Maison Diallo', sub = 'Boutique · Cocody', avatar = 'MD' }) {
  return (
    <div style={{
      padding: '6px 18px 14px', display: 'flex', alignItems: 'center', gap: 12,
      position: 'relative', zIndex: 5,
    }}>
      <div style={{
        width: 38, height: 38, borderRadius: 12,
        background: EP_PRO.limeSweep,
        color: EP_PRO.ink, fontWeight: 800, fontSize: 13,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: `0 6px 14px ${accent}55`,
      }}>{avatar}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', fontWeight: 600, letterSpacing: 0.2 }}>
          Bonjour 👋
        </div>
        <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', letterSpacing: -0.2 }}>
          {name}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 12,
          background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
          color: 'rgba(255,255,255,0.85)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          position: 'relative',
        }}>
          {IP.bell}
          <span style={{
            position: 'absolute', top: 6, right: 6, width: 7, height: 7, borderRadius: 999,
            background: accent, border: '2px solid #040806',
          }} />
        </div>
        <div style={{
          width: 36, height: 36, borderRadius: 12,
          background: 'rgba(163,230,53,0.12)', border: `1px solid ${accent}55`,
          color: accent,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>{IP.qr}</div>
      </div>
    </div>
  );
}

// Tiny sparkline (no axes) used in cards
function Spark({ data, w = 120, h = 36, color = EYESPAY.greenBright, fill = true }) {
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => [
    (i / (data.length - 1)) * w,
    h - 2 - ((v - min) / Math.max(1, max - min)) * (h - 4),
  ]);
  const line = smoothPath(pts);
  const area = `${line} L ${w} ${h} L 0 ${h} Z`;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      {fill && <path d={area} fill={`${color}22`} />}
      <path d={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// fake QR (8×8 deterministic blocks)
function MiniQR({ size = 64, color = '#fff', bg = 'transparent' }) {
  // deterministic pattern
  const cells = [];
  const seed = 'eyespay';
  for (let y = 0; y < 9; y++) {
    for (let x = 0; x < 9; x++) {
      const v = ((seed.charCodeAt((x * 7 + y) % seed.length) + x * 13 + y * 7) % 3) === 0;
      cells.push({ x, y, on: v });
    }
  }
  // 3 finder squares (corners)
  return (
    <svg width={size} height={size} viewBox="0 0 18 18">
      <rect width="18" height="18" fill={bg} />
      {cells.map((c, i) => c.on && <rect key={i} x={c.x * 2} y={c.y * 2} width="1.6" height="1.6" rx="0.3" fill={color} />)}
      {[[0,0],[14,0],[0,14]].map(([x,y], i) => (
        <g key={`f${i}`}>
          <rect x={x} y={y} width="4" height="4" stroke={color} strokeWidth="0.8" fill="none" />
          <rect x={x+1.2} y={y+1.2} width="1.6" height="1.6" fill={color} />
        </g>
      ))}
    </svg>
  );
}

// ─── Page header with back arrow (used on inner pages) ──────
function PageHeader({ title, sub, right = null, onBack, transparent = false, accent = EYESPAY.greenBright }) {
  return (
    <div style={{
      padding: '6px 18px 14px',
      display: 'flex', alignItems: 'center', gap: 12,
      background: transparent ? 'transparent' : 'rgba(4,8,6,0.55)',
      backdropFilter: transparent ? 'none' : 'blur(14px)',
      position: 'relative', zIndex: 5,
    }}>
      <div style={{
        width: 38, height: 38, borderRadius: 12,
        background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
      }}>{IP.back}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', letterSpacing: -0.2 }}>{title}</div>
        {sub && <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.55)', fontWeight: 600, marginTop: 1 }}>{sub}</div>}
      </div>
      {right}
    </div>
  );
}

// ─── Primary CTA button (lime sweep) ────────────────────────
function PrimaryCTA({ children, icon, disabled = false, accent = EYESPAY.greenLime }) {
  return (
    <div style={{
      padding: '15px 18px', borderRadius: 18,
      background: disabled ? 'rgba(255,255,255,0.05)' : EP_PRO.limeSweep,
      color: disabled ? 'rgba(255,255,255,0.35)' : EP_PRO.ink,
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      fontSize: 14, fontWeight: 800, letterSpacing: -0.1,
      boxShadow: disabled ? 'none' : `0 14px 30px ${accent}55, inset 0 1px 0 rgba(255,255,255,0.4)`,
      border: disabled ? '1px solid rgba(255,255,255,0.06)' : 'none',
    }}>
      {icon}
      <span>{children}</span>
    </div>
  );
}

// ─── Ghost button ────────────────────────────────────────────
function GhostBtn({ children, icon }) {
  return (
    <div style={{
      padding: '13px 18px', borderRadius: 18,
      background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
      color: '#fff',
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      fontSize: 13, fontWeight: 700,
    }}>
      {icon}<span>{children}</span>
    </div>
  );
}

// ─── Form field (label + faux-input) ─────────────────────────
function Field({ label, value, placeholder, icon, right, optional = false }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6,
      }}>
        <span style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8 }}>
          {label}
        </span>
        {optional && <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.35)', fontWeight: 600 }}>Optionnel</span>}
      </div>
      <div style={{
        padding: '12px 14px', borderRadius: 14,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
        display: 'flex', alignItems: 'center', gap: 10,
        color: value ? '#fff' : 'rgba(255,255,255,0.35)',
        fontSize: 14, fontWeight: 600,
      }}>
        {icon && <span style={{ color: 'rgba(255,255,255,0.45)' }}>{icon}</span>}
        <span style={{ flex: 1 }}>{value || placeholder}</span>
        {right}
      </div>
    </div>
  );
}

// ─── Bottom sticky bar wrapper ───────────────────────────────
function BottomBar({ children }) {
  return (
    <div style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      padding: '14px 20px 26px',
      background: 'linear-gradient(180deg, rgba(4,8,6,0) 0%, rgba(4,8,6,0.85) 30%, #040806 100%)',
      zIndex: 30,
    }}>
      {children}
    </div>
  );
}

// ─── Section title ───────────────────────────────────────────
function SectionTitle({ kicker, title, action }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 10 }}>
      <div>
        <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>{kicker}</div>
        <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', marginTop: 2 }}>{title}</div>
      </div>
      {action && <span style={{ fontSize: 11, color: EYESPAY.greenBright, fontWeight: 700 }}>{action}</span>}
    </div>
  );
}

// ─── Placeholder image tile (striped) ────────────────────────
function ImageTile({ w, h, hue = 145, label = 'image', radius = 12 }) {
  return (
    <div style={{
      width: w, height: h, borderRadius: radius, position: 'relative', overflow: 'hidden',
      background: `linear-gradient(135deg, oklch(0.55 0.16 ${hue}), oklch(0.30 0.20 ${hue + 40}))`,
    }}>
      <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.08) 0 3px, transparent 3px 14px)' }} />
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'JetBrains Mono', fontSize: 9, color: 'rgba(255,255,255,0.45)',
        letterSpacing: 0.5, textTransform: 'uppercase',
      }}>{label}</div>
    </div>
  );
}

// ─── Photo — real image with gradient fallback ───────────────
// Lays an <img> over an already-gradient'd container; if the image fails
// (offline / 404), the img hides and the gradient underneath shows through.
function Photo({ src, alt = '', style = {}, hue = 145 }) {
  return (
    <img src={src} alt={alt}
      onError={(e) => { e.target.style.display = 'none'; }}
      style={{
        position: 'absolute', inset: 0,
        width: '100%', height: '100%', objectFit: 'cover',
        ...style,
      }}
    />
  );
}

// Curated photo set we'll reuse across the app
const PHOTOS = {
  applePark:   'https://images.unsplash.com/photo-1581235720704-06d3acfcb36f?w=800&q=80',
  appleStore:  'https://images.unsplash.com/photo-1611174743420-3d7df880ce32?w=800&q=80',
  boutique1:   'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80',
  boutique2:   'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80',
  storefront:  'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
  shopInside:  'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&q=80',
  pagneWax:    'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&q=80',
  boubouFem:   'https://images.unsplash.com/photo-1602810316693-3667c854239a?w=600&q=80',
  foulard:     'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&q=80',
  supermarket: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80',
  client1:     'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
  client2:     'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&q=80',
  client3:     'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
  client4:     'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80',
};

Object.assign(window, { EP_PRO, IP, ProStatusBar, ProDock, ShopHeader, Spark, MiniQR,
  PageHeader, PrimaryCTA, GhostBtn, Field, BottomBar, SectionTitle, ImageTile,
  Photo, PHOTOS });
