import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const lime = '#a3e635';
const ink = '#06231a';

const glassFill = 'rgba(12,22,18,0.72)';
const glassBorder = '1px solid rgba(255,255,255,0.12)';
const glassShadow = '0 18px 40px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.10)';

const bouquetItems = [
  {
    label: 'Encaisser', path: '/collect',     hue: 145,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  },
  {
    label: 'Scan QR',  path: '/scan',         hue: 45,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M4 17v2a1 1 0 0 0 1 1h2M17 20h2a1 1 0 0 0 1-1v-2M3 12h18"/></svg>,
  },
  {
    label: 'Lien',     path: '/create-link',  hue: 215,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>,
  },
  {
    label: 'Avis',     path: '/avis',         hue: 350,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>,
  },
  {
    label: 'Stats',    path: '/stats',        hue: 165,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>,
  },
  {
    label: 'Retirer',  path: '/profile',      hue: 28,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>,
  },
  {
    label: 'Clients',  path: '/collect',      hue: 280,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  },
  {
    label: 'Mon QR',   path: '/shop',         hue: 200,
    icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M17 17h3v3M14 17v3"/></svg>,
  },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  const isHome    = pathname === '/dashboard';
  const isCat     = pathname === '/catalogue';
  const isProfile = pathname === '/profile';

  // Hauteur dock + safe-area — les items s'ouvrent au-dessus
  const DOCK_HEIGHT = 'calc(env(safe-area-inset-bottom) + 82px)';

  return (
    <>
      {/* ── Scrim ── */}
      <div
        onClick={() => setOpen(false)}
        style={{
          position: 'fixed', inset: 0, zIndex: 40,
          background: 'rgba(4,8,6,0.72)',
          backdropFilter: open ? 'blur(14px)' : 'blur(0px)',
          WebkitBackdropFilter: open ? 'blur(14px)' : 'blur(0px)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity 0.3s, backdrop-filter 0.3s',
        }}
      />

      {/* ── Grille d'actions — s'ouvre au-dessus du dock ── */}
      <div
        style={{
          position: 'fixed',
          left: 0, right: 0,
          bottom: DOCK_HEIGHT,
          zIndex: 45,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingBottom: 16,
          pointerEvents: open ? 'auto' : 'none',
        }}
      >
        {/* Grille 4 colonnes en 2 rangées */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 72px)',
          gap: '12px 8px',
        }}>
          {bouquetItems.map((item, i) => {
            const delay = open ? i * 30 : (bouquetItems.length - 1 - i) * 20;
            return (
              <div
                key={item.label}
                onClick={() => { setOpen(false); navigate(item.path); }}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
                  cursor: 'pointer',
                  transform: open ? 'translateY(0) scale(1)' : 'translateY(24px) scale(0.85)',
                  opacity: open ? 1 : 0,
                  transition: `transform 0.38s cubic-bezier(0.34,1.4,0.64,1) ${delay}ms, opacity 0.25s ease ${delay}ms`,
                }}
              >
                <div style={{
                  width: 52, height: 52, borderRadius: 18,
                  background: `linear-gradient(140deg, oklch(0.72 0.18 ${item.hue}), oklch(0.45 0.22 ${item.hue}))`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  boxShadow: `0 8px 20px oklch(0.45 0.22 ${item.hue} / 0.45), 0 0 0 1px rgba(255,255,255,0.12)`,
                }}>
                  {item.icon}
                </div>
                <span style={{
                  fontSize: 10, fontWeight: 700, color: '#fff',
                  textShadow: '0 1px 8px rgba(0,0,0,0.9)',
                  letterSpacing: 0.1, whiteSpace: 'nowrap',
                  textAlign: 'center',
                }}>{item.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Dock pill flottant (03 · Bouquet) ── */}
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
            background: open ? '#fff' : `linear-gradient(140deg, #bef264, ${lime})`,
            color: ink,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: open ? '0 6px 14px rgba(0,0,0,0.4)' : `0 8px 20px ${lime}66`,
            transform: open ? 'rotate(45deg)' : 'none',
            transition: 'all 0.35s cubic-bezier(0.3,0.8,0.3,1)',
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
