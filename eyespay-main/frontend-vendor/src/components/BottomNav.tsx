import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const lime = '#a3e635';
const ink = '#06231a';

const glassFill = 'rgba(12,22,18,0.72)';
const glassBorder = '1px solid rgba(255,255,255,0.12)';
const glassShadow = '0 18px 40px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.10)';

const bouquetItems = [
  {
    label: 'Avis',      path: '/avis',        hue: 350,
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
  },
  {
    label: 'Encaisser', path: '/collect',      hue: 145,
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  },
  {
    label: 'Lien',      path: '/create-link',  hue: 215,
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>,
  },
  {
    label: 'Scan QR',   path: '/scan',         hue: 45,
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M4 17v2a1 1 0 0 0 1 1h2M17 20h2a1 1 0 0 0 1-1v-2M3 12h18"/></svg>,
  },
  {
    label: 'Stats',     path: '/stats',        hue: 165,
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>,
  },
  {
    label: 'Retirer',   path: '/profile',      hue: 28,
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>,
  },
  {
    label: 'Clients',   path: '/collect',      hue: 280,
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  },
];

// Arc supérieur : 7 items, angles 215°→325°, R=160
// Extrémité : cos(215°)*160 ≈ -131px + demi-icône 24px = 155px < 207px (demi-écran iPhone XR) ✓
// Espacement arc : 2*160*sin(9.2°) ≈ 51px > icône 48px ✓
const ANGLES = [215, 232, 249, 270, 291, 308, 325];
const R = 160;

export default function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);


  const isCashDrawer = pathname === '/dashboard-simple';
  const homeTarget   = isCashDrawer ? '/dashboard-simple' : '/dashboard';

  const isHome    = pathname === '/dashboard' || pathname === '/dashboard-simple';
  const isCat     = pathname === '/catalogue';
  const isProfile = pathname === '/profile';

  return (
    <>
      {/* ── Scrim ── */}
      <div
        onClick={() => setOpen(false)}
        style={{
          position: 'fixed', inset: 0, zIndex: 40,
          background: 'radial-gradient(60% 55% at 50% 100%, rgba(4,8,6,0.92) 0%, rgba(4,8,6,0.45) 55%, transparent 100%)',
          backdropFilter: open ? 'blur(14px) saturate(120%)' : 'blur(0px)',
          WebkitBackdropFilter: open ? 'blur(14px) saturate(120%)' : 'blur(0px)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity 0.4s ease, backdrop-filter 0.4s ease',
        }}
      />

      {/* ── Items arc — ancrés au centre du bouton + ── */}
      {bouquetItems.map((item, i) => {
        const angle = ANGLES[i];
        const rad = angle * Math.PI / 180;
        const x = Math.cos(rad) * R;
        const y = Math.sin(rad) * R; // négatif → vers le haut en CSS
        const delay = i * 35;
        const isActive = selected === i;

        return (
          <div
            key={item.label}
            onClick={() => {
              if (selected === i) {
                setOpen(false);
                setSelected(null);
                navigate(item.path);
              } else {
                setSelected(i);
              }
            }}
            style={{
              position: 'fixed',
              left: '50%',
              bottom: 'calc(env(safe-area-inset-bottom) + 41px)',
              zIndex: isActive ? 48 : 45,
              transform: open
                ? isActive
                  ? `translate(calc(-50% + ${x}px), ${y - 18}px) scale(1.18)`
                  : `translate(calc(-50% + ${x}px), ${y}px) scale(1)`
                : 'translate(-50%, 20px) scale(0.2)',
              opacity: open ? 1 : 0,
              pointerEvents: open ? 'auto' : 'none',
              cursor: 'pointer',
              transition: open
                ? `transform 0.48s cubic-bezier(0.34,1.6,0.64,1) ${delay}ms, opacity 0.3s ease ${delay}ms, filter 0.2s ease`
                : `transform 0.3s ease ${(bouquetItems.length - 1 - i) * 20}ms, opacity 0.2s ease ${(bouquetItems.length - 1 - i) * 20}ms`,
              filter: isActive
                ? `drop-shadow(0 0 18px oklch(0.72 0.22 ${item.hue})) drop-shadow(0 0 8px oklch(0.72 0.22 ${item.hue}))`
                : 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 0,
            }}
          >
            {/* Bulle icône */}
            <div style={{
              width: 48, height: 48, borderRadius: '50%',
              background: isActive
                ? `radial-gradient(circle at 35% 30%, oklch(0.88 0.14 ${item.hue}), oklch(0.52 0.24 ${item.hue}))`
                : `linear-gradient(140deg, oklch(0.72 0.18 ${item.hue}), oklch(0.46 0.22 ${item.hue}))`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: isActive
                ? `0 0 0 2.5px oklch(0.82 0.18 ${item.hue}), 0 16px 32px rgba(0,0,0,0.5)`
                : `0 10px 24px rgba(0,0,0,0.45), 0 0 0 1.5px rgba(255,255,255,0.10)`,
              transition: 'all 0.22s ease',
            }}>
              {item.icon}
            </div>

            {/* Label flottant — visible uniquement au survol/press */}
            <div style={{
              marginTop: 7,
              padding: '3px 10px',
              borderRadius: 999,
              background: `oklch(0.18 0.04 ${item.hue} / 0.85)`,
              border: `1px solid oklch(0.72 0.18 ${item.hue} / 0.4)`,
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              fontSize: 11,
              fontWeight: 700,
              color: `oklch(0.90 0.12 ${item.hue})`,
              whiteSpace: 'nowrap',
              letterSpacing: 0.3,
              opacity: isActive ? 1 : 0,
              transform: isActive ? 'translateY(0) scale(1)' : 'translateY(-4px) scale(0.85)',
              transition: 'opacity 0.18s ease, transform 0.22s cubic-bezier(0.34,1.4,0.64,1)',
              pointerEvents: 'none',
            }}>
              {item.label}
            </div>
          </div>
        );
      })}

      {/* ── Dock pill flottant ── */}
      <div style={{
        position: 'fixed',
        left: '50%', bottom: 'calc(env(safe-area-inset-bottom) + 16px)',
        transform: 'translateX(-50%)',
        display: 'flex', alignItems: 'center', gap: 4, padding: 6,
        background: glassFill,
        backdropFilter: 'blur(28px) saturate(160%)',
        WebkitBackdropFilter: 'blur(28px) saturate(160%)',
        border: glassBorder,
        borderRadius: 999,
        boxShadow: glassShadow,
        zIndex: 50,
      }}>
        {/* Accueil */}
        <button
          onClick={() => { setOpen(false); navigate('/dashboard'); }}
          style={{
            height: 44, minWidth: 44,
            padding: isHome ? '0 16px 0 12px' : 0,
            borderRadius: 999,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
            background: isHome ? 'linear-gradient(140deg, #fff, oklch(0.94 0.12 145))' : 'transparent',
            color: isHome ? ink : 'rgba(255,255,255,0.72)',
            boxShadow: isHome ? `0 8px 20px ${lime}55, inset 0 0 0 2px ${lime}44` : 'none',
            border: 'none', cursor: 'pointer', flexShrink: 0,
            transition: 'all 0.3s cubic-bezier(0.3,0.8,0.3,1)',
          }}
        >
          <div style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={isHome ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
          </div>
          {isHome && <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: -0.2, paddingRight: 2 }}>Accueil</span>}
        </button>

        {/* Boutique */}
        <button
          onClick={() => { setOpen(false); navigate('/catalogue'); }}
          style={{
            height: 44, minWidth: 44,
            padding: isCat ? '0 16px 0 12px' : 0,
            borderRadius: 999,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
            background: isCat ? 'linear-gradient(140deg, #fff, oklch(0.94 0.12 145))' : 'transparent',
            color: isCat ? ink : 'rgba(255,255,255,0.72)',
            boxShadow: isCat ? `0 8px 20px ${lime}55, inset 0 0 0 2px ${lime}44` : 'none',
            border: 'none', cursor: 'pointer', flexShrink: 0,
            transition: 'all 0.3s cubic-bezier(0.3,0.8,0.3,1)',
          }}
        >
          <div style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={isCat ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 8l1.6-4h14.8L21 8M3 8h18v3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V8zM5 11v9h14v-9"/>
            </svg>
          </div>
          {isCat && <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: -0.2, paddingRight: 2 }}>Boutique</span>}
        </button>

        {/* Compte */}
        <button
          onClick={() => { setOpen(false); navigate('/profile'); }}
          style={{
            height: 44, minWidth: 44,
            padding: isProfile ? '0 16px 0 12px' : 0,
            borderRadius: 999,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
            background: isProfile ? 'linear-gradient(140deg, #fff, oklch(0.94 0.12 145))' : 'transparent',
            color: isProfile ? ink : 'rgba(255,255,255,0.72)',
            boxShadow: isProfile ? `0 8px 20px ${lime}55, inset 0 0 0 2px ${lime}44` : 'none',
            border: 'none', cursor: 'pointer', flexShrink: 0,
            transition: 'all 0.3s cubic-bezier(0.3,0.8,0.3,1)',
          }}
        >
          <div style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={isProfile ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
          {isProfile && <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: -0.2, paddingRight: 2 }}>Compte</span>}
        </button>

        {/* Bouton + */}
        <div
          onClick={() => setOpen(o => !o)}
          style={{
            width: 50, height: 50, borderRadius: '50%', cursor: 'pointer', flexShrink: 0,
            background: open
              ? 'radial-gradient(circle at 35% 30%, #fff, #d4f5a0)'
              : `linear-gradient(140deg, #bef264, ${lime})`,
            color: ink,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: open
              ? `0 0 0 3px ${lime}55, 0 8px 20px rgba(0,0,0,0.4)`
              : `0 8px 24px ${lime}66, 0 0 0 1.5px ${lime}33`,
            transform: open ? 'rotate(45deg) scale(1.05)' : 'rotate(0deg) scale(1)',
            transition: 'all 0.38s cubic-bezier(0.34,1.5,0.64,1)',
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M5 12h14"/>
          </svg>
        </div>
      </div>
    </>
  );
}
