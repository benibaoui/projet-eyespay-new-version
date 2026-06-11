import { Home, BarChart2, CreditCard, Bell, Settings, LogOut } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const NAV = [
  { icon: Home,       path: '/home',     label: 'Accueil'      },
  { icon: BarChart2,  path: '/stats',    label: 'Statistiques' },
  { icon: CreditCard, path: '/cards',    label: 'Mes cartes'   },
  { icon: Bell,       path: '/alerts',   label: 'Alertes'      },
  { icon: Settings,   path: '/settings', label: 'Paramètres'   },
];

export default function Sidebar() {
  const navigate   = useNavigate();
  const { pathname } = useLocation();

  return (
    <aside
      className="hidden md:flex flex-col fixed left-0 top-0 h-full w-60 lg:w-64 z-40"
      style={{ background: 'rgba(9,19,14,0.98)', borderRight: '1px solid rgba(255,255,255,0.06)' }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-6" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(55,214,122,0.15)', border: '1px solid rgba(55,214,122,0.30)', boxShadow: '0 0 20px rgba(61,232,119,0.15)' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#37d67a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
        </div>
        <div>
          <p className="text-[15px] font-bold text-white leading-tight">EyesPay</p>
          <p className="text-[11px] font-medium" style={{ color: 'rgba(55,214,122,0.8)' }}>v2.0</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto scrollbar-hide">
        {NAV.map(({ icon: Icon, path, label }) => {
          const active = pathname === path;
          return (
            <button
              key={label}
              onClick={() => navigate(path)}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150"
              style={{
                background: active ? 'rgba(55,214,122,0.12)' : 'transparent',
                color:      active ? '#37d67a' : 'rgba(255,255,255,0.48)',
                border:     `1px solid ${active ? 'rgba(55,214,122,0.22)' : 'transparent'}`,
              }}
            >
              <Icon size={17} strokeWidth={active ? 2.2 : 1.6} className="flex-shrink-0" />
              {label}
            </button>
          );
        })}
      </nav>

      {/* Profile */}
      <div className="px-3 py-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-150"
          style={{ background: 'rgba(255,255,255,0.04)' }}
        >
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 text-[#09130e]"
            style={{ background: 'linear-gradient(135deg,#3de877,#06b6d4)' }}
          >
            AD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">Alpha Diallo</p>
            <p className="text-xs truncate" style={{ color: 'rgba(255,255,255,0.38)' }}>Particulier</p>
          </div>
          <LogOut size={15} strokeWidth={1.5} style={{ color: 'rgba(255,255,255,0.28)', flexShrink: 0 }} />
        </div>
      </div>
    </aside>
  );
}
