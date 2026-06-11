import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const lime = '#a3e635';
const ink = '#06231a';

const navItems = [
  {
    label: 'Accueil', path: '/dashboard',
    icon: (on: boolean) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={on ? lime : 'rgba(255,255,255,0.4)'} strokeWidth={on ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    label: 'Boutique', path: '/catalogue',
    icon: (on: boolean) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={on ? lime : 'rgba(255,255,255,0.4)'} strokeWidth={on ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 8l1.6-4h14.8L21 8M3 8h18v3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V8zM5 11v9h14v-9" />
      </svg>
    ),
  },
  {
    label: 'Stats', path: '/stats',
    icon: (on: boolean) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={on ? lime : 'rgba(255,255,255,0.4)'} strokeWidth={on ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-3 3" />
      </svg>
    ),
  },
  {
    label: 'Compte', path: '/profile',
    icon: (on: boolean) => (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={on ? lime : 'rgba(255,255,255,0.4)'} strokeWidth={on ? 2 : 1.5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
];

// Items du bouquet — s'épanouissent en demi-cercle
const bouquetItems = [
  {
    label: 'Encaisser', path: '/collect', hue: 145,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    label: 'Lien paiement', path: '/create-link', hue: 215,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
      </svg>
    ),
  },
  {
    label: 'Scanner QR', path: '/scan', hue: 45,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M4 17v2a1 1 0 0 0 1 1h2M17 20h2a1 1 0 0 0 1-1v-2M3 12h18" />
      </svg>
    ),
  },
  {
    label: 'Clients', path: '/collect', hue: 280,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    label: 'Stats', path: '/stats', hue: 165,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-3 3" />
      </svg>
    ),
  },
  {
    label: 'Retirer', path: '/profile', hue: 28,
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 5v14M19 12l-7 7-7-7" />
      </svg>
    ),
  },
];

// Angles en demi-cercle : de -170° (gauche) à -10° (droite)
const ANGLES = [-168, -136, -104, -76, -44, -12];
const R = 115; // rayon du demi-cercle en px

export default function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const active = (path: string) => pathname === path;

  return (
    <>
      {/* ── Scrim + items du bouquet — hors du dock, dans le viewport ── */}

      {/* Scrim cliquable pour fermer */}
      <div
        onClick={() => setOpen(false)}
        style={{
          position: 'fixed', inset: 0, zIndex: 40,
          background: 'radial-gradient(ellipse 80% 55% at 50% 100%, rgba(4,8,6,0.88) 0%, rgba(4,8,6,0.45) 55%, transparent 100%)',
          backdropFilter: open ? 'blur(10px)' : 'blur(0px)',
          WebkitBackdropFilter: open ? 'blur(10px)' : 'blur(0px)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity 0.3s, backdrop-filter 0.3s',
        }}
      />

      {/* Items bouquet — positionnés depuis le bas-centre de l'écran */}
      {bouquetItems.map((item, i) => {
        const angle = ANGLES[i];
        const x = Math.cos(angle * Math.PI / 180) * R;
        const y = Math.sin(angle * Math.PI / 180) * R;
        const delay = i * 30;
        return (
          <div
            key={item.path + item.label}
            onClick={() => { setOpen(false); navigate(item.path); }}
            style={{
              position: 'fixed',
              // ancré au centre-bas de l'écran, juste au-dessus du dock
              left: '50%',
              bottom: 52,
              zIndex: 45,
              transform: open
                ? `translate(calc(-50% + ${x}px), ${-y - 20}px) scale(1)`
                : `translate(-50%, 0px) scale(0.3)`,
              opacity: open ? 1 : 0,
              pointerEvents: open ? 'auto' : 'none',
              cursor: 'pointer',
              transition: `transform 0.42s cubic-bezier(0.34,1.56,0.64,1) ${delay}ms, opacity 0.28s ease ${delay}ms`,
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
            }}
          >
            <div style={{
              width: 52, height: 52, borderRadius: '50%',
              background: `linear-gradient(140deg, oklch(0.72 0.18 ${item.hue}), oklch(0.48 0.20 ${item.hue}))`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 10px 22px rgba(0,0,0,0.45), 0 0 0 1.5px rgba(255,255,255,0.12)`,
              flexShrink: 0,
            }}>
              {item.icon}
            </div>
            <span style={{
              fontSize: 10, fontWeight: 700, color: '#fff',
              textShadow: '0 1px 6px rgba(0,0,0,0.8)',
              letterSpacing: 0.2,
              whiteSpace: 'nowrap',
            }}>{item.label}</span>
          </div>
        );
      })}

      {/* ── Dock principal ── */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        height: 70,
        background: 'rgba(4,8,6,0.92)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-around',
        padding: '0 8px',
        paddingBottom: 'env(safe-area-inset-bottom)',
        zIndex: 50,
      }}>
        {/* 2 items gauche */}
        {navItems.slice(0, 2).map((item) => {
          const on = active(item.path);
          return (
            <button
              key={item.path}
              onClick={() => { setOpen(false); navigate(item.path); }}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
                background: 'none', border: 'none', cursor: 'pointer', flex: 1,
              }}
            >
              {item.icon(on)}
              <span style={{
                fontSize: 9, fontWeight: on ? 800 : 600,
                color: on ? lime : 'rgba(255,255,255,0.4)',
                letterSpacing: on ? 0.3 : 0,
              }}>{item.label}</span>
            </button>
          );
        })}

        {/* Bouton + central (Bouquet) */}
        <button
          onClick={() => setOpen(o => !o)}
          style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0,
            marginTop: -24, cursor: 'pointer', background: 'none', border: 'none',
            flexShrink: 0,
          }}
        >
          <div style={{
            width: 52, height: 52, borderRadius: '50%',
            background: open ? '#fff' : `linear-gradient(135deg, ${lime}, #86efac)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: open
              ? '0 4px 14px rgba(0,0,0,0.4)'
              : `0 0 0 4px rgba(4,8,6,0.9), 0 8px 20px ${lime}55`,
            transform: open ? 'rotate(45deg)' : 'none',
            transition: 'all 0.35s cubic-bezier(0.3,0.8,0.3,1)',
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={ink} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </div>
        </button>

        {/* 2 items droite */}
        {navItems.slice(2, 4).map((item) => {
          const on = active(item.path);
          return (
            <button
              key={item.path}
              onClick={() => { setOpen(false); navigate(item.path); }}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
                background: 'none', border: 'none', cursor: 'pointer', flex: 1,
              }}
            >
              {item.icon(on)}
              <span style={{
                fontSize: 9, fontWeight: on ? 800 : 600,
                color: on ? lime : 'rgba(255,255,255,0.4)',
                letterSpacing: on ? 0.3 : 0,
              }}>{item.label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
