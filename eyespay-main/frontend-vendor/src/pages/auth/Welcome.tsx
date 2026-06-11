import { useNavigate } from 'react-router-dom';
import { Store } from 'lucide-react';

export default function Welcome() {
  const navigate = useNavigate();
  const lime = '#a3e635';

  return (
    <div className="page" style={{
      background: 'radial-gradient(120% 80% at 50% 0%, #1f5b3b 0%, #0e3a25 35%, #06241a 60%, #040806 95%)',
      overflow: 'hidden',
    }}>
      {/* Glow blob */}
      <div style={{
        position: 'absolute', top: -80, left: '50%', transform: 'translateX(-50%)',
        width: 380, height: 380, borderRadius: '50%',
        background: `radial-gradient(circle, rgba(163,230,53,0.55) 0%, transparent 70%)`,
        filter: 'blur(12px)', pointerEvents: 'none',
      }} />

      {/* Topo grid */}
      <svg width="100%" height="600" viewBox="0 0 402 600" style={{ position: 'absolute', top: 0, left: 0, opacity: 0.15, pointerEvents: 'none' }}>
        {[...Array(11)].map((_, i) => {
          const y = 80 + i * 50;
          const d = `M0,${y} ` + Array.from({ length: 7 }, (_, j) => {
            const x = j * 67;
            const dy = Math.sin((i + j) * 0.65) * 22;
            return `${j === 0 ? 'L' : 'S'}${x},${y + dy}`;
          }).join(' ');
          return <path key={i} d={d} fill="none" stroke="#fff" strokeWidth="1" />;
        })}
      </svg>

      {/* Top bar */}
      <div style={{ position: 'relative', padding: 'calc(env(safe-area-inset-top) + 8px) 22px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Wordmark */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 28, height: 28, borderRadius: 9,
            background: `linear-gradient(135deg, ${lime}, #86efac)`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#06231a', fontWeight: 800, fontSize: 15,
            boxShadow: `0 6px 16px ${lime}66`,
          }}>E</div>
          <div style={{ lineHeight: 0.95 }}>
            <div style={{ fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: -0.8 }}>eyespay</div>
            <div style={{ fontSize: 7, fontWeight: 800, color: lime, letterSpacing: 3, textTransform: 'uppercase', marginTop: 1 }}>· P R O ·</div>
          </div>
        </div>
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.4)', letterSpacing: 0.6 }}>v2.4.0</span>
      </div>

      {/* Pro Pass card */}
      <div style={{ position: 'absolute', top: 160, left: 0, right: 0, display: 'flex', justifyContent: 'center', padding: '0 28px' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: 340, height: 210, perspective: 800 }}>
          <div style={{
            position: 'absolute', inset: '20px 30px', borderRadius: 22,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
            transform: 'rotate(-3deg) translateY(8px)',
          }} />
          <div style={{
            position: 'absolute', inset: 0, borderRadius: 26, overflow: 'hidden',
            background: '#06120c',
            border: '1px solid rgba(255,255,255,0.12)',
            boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
            padding: 18,
          }}>
            <div style={{
              position: 'absolute', inset: 0,
              background: 'conic-gradient(from 200deg at 30% 20%, #a3e635, #4ade80, #34d399, #f5d04a, #fb923c, #a3e635)',
              opacity: 0.25, filter: 'blur(2px)',
            }} />
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(120% 80% at 80% 100%, transparent 0%, rgba(4,8,6,0.85) 70%)' }} />
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{
                padding: '4px 9px', borderRadius: 999,
                background: 'linear-gradient(135deg, #f5d04a, #c8941a)',
                color: '#1a1308', fontSize: 8.5, fontWeight: 900,
                letterSpacing: 0.6, textTransform: 'uppercase',
              }}>Vendeur Pro</span>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: 'rgba(255,255,255,0.4)' }}>EP-2K94</span>
            </div>
            <div style={{ position: 'relative', marginTop: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 52, height: 52, borderRadius: 16,
                background: `linear-gradient(135deg, ${lime}, #86efac)`,
                color: '#06231a',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: `0 6px 14px ${lime}55`,
              }}>
                <Store style={{ width: 24, height: 24 }} strokeWidth={1.5} />
              </div>
              <div>
                <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.5)', fontWeight: 800, letterSpacing: 1, textTransform: 'uppercase' }}>Identité vendeur</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginTop: 2 }}>Bienvenue</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', fontWeight: 600, marginTop: 1 }}>Connecte-toi pour révéler ta carte</div>
              </div>
            </div>
            <div style={{
              position: 'relative', marginTop: 16, paddingTop: 10,
              borderTop: '1px dashed rgba(255,255,255,0.10)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 8.5, color: 'rgba(255,255,255,0.4)' }}>EYESPAY.ME</span>
              <span style={{ fontSize: 8.5, fontWeight: 800, color: lime, letterSpacing: 0.4, textTransform: 'uppercase' }}>● Verrouillé</span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div style={{ position: 'absolute', top: 390, left: 0, right: 0, padding: '0 22px' }}>
        <div style={{
          padding: '12px 14px', borderRadius: 18,
          background: 'rgba(20,35,28,0.6)', border: '1px solid rgba(255,255,255,0.08)',
          backdropFilter: 'blur(10px)',
          display: 'flex', justifyContent: 'space-between',
        }}>
          {[
            { v: '23K+', l: 'vendeurs', c: lime },
            { v: '4,8★', l: 'note moy.', c: '#f5d04a' },
            { v: '24h', l: 'activation', c: '#60a5fa' },
            { v: '0₣', l: 'frais setup', c: '#fff' },
          ].map((s, i) => (
            <div key={i} style={{ flex: 1, textAlign: 'center', borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
              <div style={{ fontSize: 16, fontWeight: 800, color: s.c, fontFamily: 'JetBrains Mono, monospace', letterSpacing: -0.5 }}>{s.v}</div>
              <div style={{ fontSize: 8.5, fontWeight: 800, color: 'rgba(255,255,255,0.45)', marginTop: 2, letterSpacing: 0.4, textTransform: 'uppercase' }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom panel */}
      <div style={{
        position: 'absolute', left: 0, right: 0, bottom: 0,
        padding: 'calc(22px) 26px calc(env(safe-area-inset-bottom) + 36px)',
        background: 'linear-gradient(180deg, transparent 0%, rgba(4,8,6,0.92) 25%, #040806 70%)',
      }}>
        <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 800, color: lime, letterSpacing: 1.5, textTransform: 'uppercase' }}>
          L'app des vendeurs
        </div>
        <h1 style={{ margin: '6px 0 0', fontSize: 28, fontWeight: 800, color: '#fff', letterSpacing: -1, lineHeight: 1.05 }}>
          Encaisse, vends,<br />retire — en un geste.
        </h1>
        <p style={{ margin: '8px 0 0', fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.55)', lineHeight: 1.5 }}>
          Crée ta boutique en 5 étapes. Active-la en 24h.
        </p>

        <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button
            onClick={() => navigate('/register')}
            style={{
              width: '100%', padding: '16px 0', borderRadius: 18,
              background: `linear-gradient(135deg, ${lime}, #86efac)`,
              color: '#06231a', fontWeight: 800, fontSize: 15,
              border: 'none', cursor: 'pointer',
              boxShadow: `0 10px 26px ${lime}55, inset 0 1px 0 rgba(255,255,255,0.5)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M3 7l1.6-4h14.8L21 7M3 7h18v3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V7z" /></svg>
            Créer ma boutique
          </button>
          <button
            onClick={() => navigate('/login')}
            style={{
              width: '100%', padding: '14px 0', borderRadius: 18,
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)',
              color: '#fff', fontWeight: 600, fontSize: 14, cursor: 'pointer',
            }}
          >
            J'ai déjà un compte
          </button>
        </div>

        {/* Social proof */}
        <div style={{
          marginTop: 14, padding: '8px 12px', borderRadius: 14,
          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{ display: 'flex' }}>
            {['F', 'A', 'K', 'D'].map((n, i) => (
              <div key={i} style={{
                width: 22, height: 22, borderRadius: '50%',
                background: ['#fb923c', '#60a5fa', '#a78bfa', '#f472b6'][i],
                color: '#fff', fontSize: 10, fontWeight: 800,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginLeft: i === 0 ? 0 : -7,
                border: '2px solid #040806',
              }}>{n}</div>
            ))}
          </div>
          <div style={{ flex: 1, fontSize: 10, color: 'rgba(255,255,255,0.65)', fontWeight: 600, lineHeight: 1.4 }}>
            Maison Diallo et <span style={{ color: lime, fontWeight: 800 }}>23 412 vendeurs</span> ont rejoint EyesPay.
          </div>
        </div>
      </div>
    </div>
  );
}
