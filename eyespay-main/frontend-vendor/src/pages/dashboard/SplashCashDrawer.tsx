import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const lime = '#a3e635';

export default function SplashCashDrawer() {
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => navigate('/dashboard-simple', { replace: true }), 2000);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#040806', overflow: 'hidden' }}>
      {/* Subtle radial glow bottom-left */}
      <div style={{
        position: 'absolute', bottom: -120, left: -80, width: 340, height: 340,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${lime}22 0%, transparent 70%)`,
        filter: 'blur(20px)',
      }} />

      {/* Center content */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        paddingTop: 'env(safe-area-inset-top)',
      }}>
        {/* Monumental balance mock */}
        <div style={{
          fontFamily: 'JetBrains Mono, monospace', fontWeight: 700,
          fontSize: 72, lineHeight: 1, color: '#fff', letterSpacing: -4,
          marginBottom: 6,
        }}>
          142<span style={{ color: 'rgba(255,255,255,0.22)' }}>k</span>
        </div>
        <div style={{
          fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.45)',
          fontFamily: 'JetBrains Mono, monospace', letterSpacing: 0.5,
          marginBottom: 40,
        }}>XOF · Caisse</div>

        {/* Logo wordmark */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: `linear-gradient(135deg, ${lime}, #86efac)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontSize: 18, fontWeight: 900, color: '#06231a', letterSpacing: -1 }}>E</span>
          </div>
          <span style={{ fontSize: 20, fontWeight: 800, color: '#fff', letterSpacing: -0.5 }}>eyespay</span>
          <span style={{
            fontSize: 9, fontWeight: 800, color: lime,
            fontFamily: 'JetBrains Mono, monospace', letterSpacing: 2,
            marginTop: 2, textTransform: 'uppercase',
          }}>PRO</span>
        </div>
      </div>

      {/* Bottom loading bar */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        paddingBottom: 'calc(32px + env(safe-area-inset-bottom))',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12,
      }}>
        <div style={{ width: 100, height: 2, borderRadius: 999, background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
          <div style={{
            width: '100%', height: '100%',
            background: lime,
            boxShadow: `0 0 10px ${lime}`,
            animation: 'cashbar 2s ease-in-out forwards',
          }} />
        </div>
        <div style={{
          fontFamily: 'JetBrains Mono, monospace', fontSize: 9, fontWeight: 700,
          color: 'rgba(255,255,255,0.2)', letterSpacing: 1.2, textTransform: 'uppercase',
        }}>Caisse · v2.4.0</div>
      </div>

      <style>{`
        @keyframes cashbar {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
