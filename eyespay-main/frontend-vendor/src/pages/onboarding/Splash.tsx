import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const lime = '#a3e635';

export default function Splash() {
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => navigate('/onboarding/1', { replace: true }), 2200);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div style={{ position: 'fixed', inset: 0, overflow: 'hidden', background: '#040806' }}>
      {/* Forest radial bg */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(120% 80% at 50% 0%, #1f5b3b 0%, #0e3a25 35%, #06241a 60%, #040806 95%)',
      }} />
      {/* Top glow */}
      <div style={{
        position: 'absolute', top: -80, left: '50%', transform: 'translateX(-50%)',
        width: 380, height: 380, borderRadius: '50%',
        background: `radial-gradient(circle, rgba(163,230,53,0.6) 0%, transparent 70%)`,
        filter: 'blur(12px)',
      }} />
      {/* Topo lines */}
      <svg width="100%" height="100%" viewBox="0 0 402 874" preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0, opacity: 0.18, pointerEvents: 'none' }}>
        {[...Array(11)].map((_, i) => {
          const y = 80 + i * 50;
          const pts = Array.from({ length: 8 }, (_, j) => [j * 60, y + Math.sin((i + j) * 0.65) * 22]);
          const d = pts.map(([x, py], idx) => `${idx === 0 ? 'M' : 'L'}${x},${py}`).join(' ');
          return <path key={i} d={d} fill="none" stroke="#fff" strokeWidth="1" />;
        })}
      </svg>

      {/* Concentric rings */}
      <svg style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', opacity: 0.45 }}
        width="402" height="402" viewBox="0 0 402 402">
        {[60, 100, 150, 200, 260].map((r, i) => (
          <circle key={i} cx="201" cy="201" r={r}
            fill="none" stroke={lime} strokeOpacity={0.28 - i * 0.04} strokeWidth="1" />
        ))}
      </svg>

      {/* Floating tokens */}
      <div style={{
        position: 'absolute', top: 'calc(22% + env(safe-area-inset-top))', left: '8%',
        padding: '6px 11px', borderRadius: 999,
        background: 'rgba(20,35,28,0.7)', border: `1px solid ${lime}44`,
        backdropFilter: 'blur(10px)', transform: 'rotate(-6deg)',
        display: 'flex', alignItems: 'center', gap: 6,
      }}>
        <span style={{ width: 6, height: 6, borderRadius: 999, background: lime, boxShadow: `0 0 6px ${lime}` }} />
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, fontWeight: 800, color: '#fff' }}>+15 000</span>
      </div>
      <div style={{
        position: 'absolute', top: 'calc(19% + env(safe-area-inset-top))', right: '7%',
        padding: '6px 11px', borderRadius: 999,
        background: 'rgba(20,35,28,0.7)', border: '1px solid rgba(245,208,74,0.44)',
        backdropFilter: 'blur(10px)', transform: 'rotate(8deg)',
        display: 'flex', alignItems: 'center', gap: 6,
      }}>
        <span style={{ color: '#f5d04a', fontSize: 12 }}>★</span>
        <span style={{ fontSize: 11, fontWeight: 800, color: '#fff' }}>4,8</span>
      </div>
      <div style={{
        position: 'absolute', bottom: '28%', left: '5%',
        padding: '6px 11px', borderRadius: 999,
        background: 'rgba(20,35,28,0.7)', border: '1px solid rgba(255,255,255,0.1)',
        backdropFilter: 'blur(10px)', transform: 'rotate(-4deg)',
        fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.7)', letterSpacing: 0.5,
      }}>● Caisse ouverte</div>
      <div style={{
        position: 'absolute', bottom: '30%', right: '7%',
        padding: '6px 11px', borderRadius: 999,
        background: 'rgba(20,35,28,0.7)', border: '1px solid rgba(96,165,250,0.44)',
        backdropFilter: 'blur(10px)', transform: 'rotate(5deg)',
        fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 800, color: '#60a5fa',
      }}>↗ +18%</div>

      {/* Center logo */}
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22,
      }}>
        <div style={{
          width: 124, height: 124, borderRadius: 36,
          background: `linear-gradient(135deg, ${lime}, #86efac)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 30px 80px ${lime}66, inset 0 2px 0 rgba(255,255,255,0.45)`,
          position: 'relative',
        }}>
          <span style={{ fontSize: 62, fontWeight: 900, color: '#06231a', letterSpacing: -3, lineHeight: 1 }}>E</span>
          <span style={{
            position: 'absolute', bottom: 10, right: 11,
            fontFamily: 'JetBrains Mono, monospace', fontSize: 9, fontWeight: 800,
            color: 'rgba(6,35,26,0.65)', letterSpacing: 1.5,
          }}>PRO</span>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 32, fontWeight: 800, color: '#fff', letterSpacing: -1 }}>eyespay</div>
          <div style={{ marginTop: 6, fontSize: 12, fontWeight: 800, color: lime, letterSpacing: 4, textTransform: 'uppercase' }}>
            L'APP DES VENDEURS
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        paddingBottom: 'calc(28px + env(safe-area-inset-bottom))',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, opacity: 0.65 }}>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.5)', letterSpacing: 0.8, textTransform: 'uppercase' }}>
            Soutenu par
          </span>
          <div style={{ display: 'flex', gap: 10 }}>
            {['BCEAO', 'GIM-UEMOA', 'Orange', 'MTN'].map(b => (
              <span key={b} style={{ fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.6)', letterSpacing: 0.5, fontFamily: 'JetBrains Mono, monospace' }}>{b}</span>
            ))}
          </div>
        </div>
        {/* Loading bar */}
        <div style={{ width: 140, height: 3, borderRadius: 999, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
          <div style={{
            width: '100%', height: '100%',
            background: `linear-gradient(90deg, transparent, ${lime}, transparent)`,
            boxShadow: `0 0 12px ${lime}`,
            animation: 'loadbar 2s ease-in-out',
          }} />
        </div>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: 1.2, textTransform: 'uppercase' }}>
          v2.4.0
        </div>
      </div>

      <style>{`
        @keyframes loadbar {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
