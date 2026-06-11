import { useNavigate, useLocation } from 'react-router-dom';

const lime = '#a3e635';

export default function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const active = (path: string) => pathname === path;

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
    null, // central CTA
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

  return (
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
      {navItems.map((item) => {
        if (item === null) {
          // Central Encaisser button
          return (
            <button
              key="collect"
              onClick={() => navigate('/collect')}
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0,
                marginTop: -24, cursor: 'pointer', background: 'none', border: 'none',
              }}
            >
              <div style={{
                width: 52, height: 52, borderRadius: '50%',
                background: `linear-gradient(135deg, ${lime}, #86efac)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: `0 0 0 4px rgba(4,8,6,0.9), 0 8px 20px ${lime}55`,
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#06231a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </div>
            </button>
          );
        }

        const on = active(item.path);
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
              background: 'none', border: 'none', cursor: 'pointer',
              flex: 1,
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
  );
}
