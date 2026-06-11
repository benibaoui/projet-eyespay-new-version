import { useLocation, useNavigate } from 'react-router-dom';

const GREEN_BRIGHT = '#4ade80';
const GREEN_MID    = '#16a34a';

function Icon({ d, size = 22, stroke = 1.6 }: { d: string; size?: number; stroke?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0 }}>
      <path d={d} />
    </svg>
  );
}

const NAV_ITEMS = [
  {
    key: 'home',
    path: '/home',
    match: (p: string) => p === '/home',
    icon: <Icon d="M3 11 12 4l9 7v9h-6v-6h-6v6H3z" />,
    label: 'Accueil',
  },
  {
    key: 'messages',
    path: '/messages',
    match: (p: string) => p.startsWith('/messages') || p.startsWith('/chat'),
    icon: <Icon d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
    label: 'Messages',
  },
  {
    key: 'shops',
    path: '/shops',
    match: (p: string) => p.startsWith('/shops'),
    icon: <Icon d="M4 8h16l-1 12H5zM8 8V5a4 4 0 0 1 8 0v3" />,
    label: 'Boutiques',
  },
  {
    key: 'profile',
    path: '/profile',
    match: (p: string) => p === '/profile',
    icon: <Icon d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" />,
    label: 'Profil',
  },
];

export default function BottomNav() {
  const navigate  = useNavigate();
  const { pathname } = useLocation();

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 30,
      display: 'flex', justifyContent: 'center', alignItems: 'flex-end',
      paddingBottom: 'max(18px, env(safe-area-inset-bottom))',
      pointerEvents: 'none',
    }}>
      {/* Glass pill */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 4, padding: '6px 6px',
        background: 'rgba(20, 35, 28, 0.72)',
        backdropFilter: 'blur(28px) saturate(160%)',
        WebkitBackdropFilter: 'blur(28px) saturate(160%)',
        border: '1px solid rgba(255,255,255,0.10)',
        borderRadius: 999,
        boxShadow: '0 16px 40px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.10)',
        pointerEvents: 'auto',
      }}>

        {/* Left items */}
        {NAV_ITEMS.slice(0, 2).map((item) => {
          const active = item.match(pathname);
          return (
            <button
              key={item.key}
              onClick={() => navigate(item.path)}
              style={{
                width: 52, height: 52, borderRadius: 999,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: active ? '#fff' : 'transparent',
                color: active ? '#0a1410' : 'rgba(255,255,255,0.65)',
                boxShadow: active ? `0 6px 16px ${GREEN_BRIGHT}66, inset 0 0 0 2px ${GREEN_BRIGHT}44` : 'none',
                border: 'none', cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              aria-label={item.label}
            >
              {item.icon}
            </button>
          );
        })}

        {/* Center FAB — QR scan */}
        <button
          onClick={() => navigate('/scan')}
          style={{
            width: 58, height: 58, borderRadius: 999,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: `linear-gradient(135deg, ${GREEN_BRIGHT} 0%, ${GREEN_MID} 100%)`,
            color: '#06231a',
            border: '2px solid rgba(255,255,255,0.20)',
            boxShadow: `0 0 28px ${GREEN_BRIGHT}66, 0 8px 24px -4px ${GREEN_MID}99, inset 0 1px 0 rgba(255,255,255,0.30)`,
            cursor: 'pointer',
            position: 'relative',
            overflow: 'hidden',
            transition: 'transform 0.15s',
          }}
          aria-label="Scanner"
          onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.93)')}
          onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          onTouchStart={(e) => (e.currentTarget.style.transform = 'scale(0.93)')}
          onTouchEnd={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          {/* top glare */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: '50%',
            borderRadius: '999px 999px 0 0',
            background: 'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, transparent 100%)',
          }} />
          <Icon d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z" size={24} stroke={1.5} />
        </button>

        {/* Right items */}
        {NAV_ITEMS.slice(2).map((item) => {
          const active = item.match(pathname);
          return (
            <button
              key={item.key}
              onClick={() => navigate(item.path)}
              style={{
                width: 52, height: 52, borderRadius: 999,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: active ? '#fff' : 'transparent',
                color: active ? '#0a1410' : 'rgba(255,255,255,0.65)',
                boxShadow: active ? `0 6px 16px ${GREEN_BRIGHT}66, inset 0 0 0 2px ${GREEN_BRIGHT}44` : 'none',
                border: 'none', cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              aria-label={item.label}
            >
              {item.icon}
            </button>
          );
        })}
      </div>
    </div>
  );
}
