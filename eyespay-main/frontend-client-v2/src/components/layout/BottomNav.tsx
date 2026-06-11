import { Home, BarChart2, CreditCard, Bell } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const NAV = [
  { icon: Home,       path: '/home',   label: 'Accueil' },
  { icon: BarChart2,  path: '/stats',  label: 'Stats'   },
  { icon: CreditCard, path: '/cards',  label: 'Carte'   },
  { icon: Bell,       path: '/alerts', label: 'Alertes' },
];

export default function BottomNav() {
  const navigate     = useNavigate();
  const { pathname } = useLocation();

  return (
    <div
      className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 p-1.5 rounded-full"
      style={{
        background:           'rgba(20,35,25,0.85)',
        backdropFilter:       'blur(28px) saturate(180%)',
        WebkitBackdropFilter: 'blur(28px) saturate(180%)',
        border:               '1px solid rgba(255,255,255,0.10)',
        boxShadow:            '0 16px 48px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.12)',
      }}
    >
      {NAV.map(({ icon: Icon, path, label }) => {
        const active = pathname === path;
        return (
          <button
            key={label}
            onClick={() => navigate(path)}
            aria-label={label}
            className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90"
            style={active ? { background: '#37d67a', boxShadow: '0 4px 16px rgba(55,214,122,0.45)' } : {}}
          >
            <Icon
              size={20}
              strokeWidth={active ? 2.2 : 1.6}
              style={{ color: active ? '#09130e' : 'rgba(255,255,255,0.55)' }}
            />
          </button>
        );
      })}
    </div>
  );
}
