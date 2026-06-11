import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

const lime = '#a3e635';
const bg = '#040806';

export default function Login() {
  const navigate = useNavigate();
  const [showPwd, setShowPwd] = useState(false);
  const [remember, setRemember] = useState(true);

  return (
    <div className="page" style={{ background: bg, overflow: 'hidden' }}>
      {/* Top glow */}
      <div style={{
        position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)',
        width: 380, height: 380, borderRadius: '50%',
        background: `radial-gradient(circle, ${lime}33 0%, transparent 70%)`,
        filter: 'blur(20px)', pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', padding: 'calc(env(safe-area-inset-top) + 8px) 28px calc(env(safe-area-inset-bottom) + 28px)' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button
            onClick={() => navigate(-1)}
            style={{
              width: 40, height: 40, borderRadius: 13,
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
          </button>
          {/* Wordmark */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{
              width: 22, height: 22, borderRadius: 7,
              background: `linear-gradient(135deg, ${lime}, #86efac)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#06231a', fontWeight: 800, fontSize: 12,
            }}>E</div>
            <span style={{ fontSize: 15, fontWeight: 800, color: '#fff', letterSpacing: -0.5 }}>eyespay</span>
            <span style={{ fontSize: 7, fontWeight: 800, color: lime, letterSpacing: 2, textTransform: 'uppercase' }}>PRO</span>
          </div>
        </div>

        <div style={{ marginTop: 36, paddingLeft: 0 }}>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 800, color: lime, letterSpacing: 1.5, textTransform: 'uppercase' }}>
            Connexion vendeur
          </div>
          <h1 style={{ margin: '8px 0 6px', fontSize: 30, fontWeight: 800, color: '#fff', letterSpacing: -1, lineHeight: 1.05 }}>
            Bon retour 👋
          </h1>
          <p style={{ margin: 0, fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.55)', lineHeight: 1.5 }}>
            Connecte-toi pour ouvrir ta caisse.
          </p>
        </div>

        {/* Form */}
        <div style={{ marginTop: 28 }}>
          {/* Email */}
          <div style={{ marginBottom: 8 }}>
            <label style={{ display: 'block', fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
              Email professionnel
            </label>
            <div style={{
              padding: '14px 16px', borderRadius: 16,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
              <input
                type="email"
                style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 14, fontWeight: 600, color: '#fff', fontFamily: 'JetBrains Mono, monospace' }}
                placeholder="vendeur@boutique.com"
              />
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth="3" strokeLinecap="round"><path d="m5 13 5 5L20 7" /></svg>
            </div>
          </div>

          {/* Password */}
          <div style={{ marginBottom: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
              <label style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8 }}>
                Mot de passe
              </label>
              <button onClick={() => navigate('/forgot-password')} style={{ fontSize: 11, fontWeight: 800, color: lime, background: 'none', border: 'none', cursor: 'pointer' }}>
                Oublié ?
              </button>
            </div>
            <div style={{
              padding: '14px 16px', borderRadius: 16,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>
              <input
                type={showPwd ? 'text' : 'password'}
                style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 18, fontWeight: 700, color: '#fff', letterSpacing: 6, fontFamily: 'JetBrains Mono, monospace' }}
                placeholder="••••••••"
              />
              <button onClick={() => setShowPwd(!showPwd)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.5)', display: 'flex' }}>
                {showPwd ? <Eye size={16} strokeWidth={1.5} /> : <EyeOff size={16} strokeWidth={1.5} />}
              </button>
            </div>
          </div>

          {/* Remember */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }} onClick={() => setRemember(!remember)}>
            <div style={{
              width: 18, height: 18, borderRadius: 6, cursor: 'pointer',
              background: remember ? lime : 'rgba(255,255,255,0.06)',
              border: remember ? 'none' : '1px solid rgba(255,255,255,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: remember ? `0 4px 10px ${lime}55` : 'none',
              flexShrink: 0,
            }}>
              {remember && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#06231a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>}
            </div>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#fff', cursor: 'pointer' }}>Garder ma session active</span>
          </div>
        </div>

        {/* Bottom */}
        <div style={{
          position: 'absolute', left: 0, right: 0, bottom: 0,
          padding: '20px 28px 32px',
          background: 'linear-gradient(180deg, transparent 0%, rgba(4,8,6,0.85) 30%, #040806 100%)',
        }}>
          <button
            onClick={() => navigate('/dashboard')}
            style={{
              width: '100%', padding: '16px 0', borderRadius: 18,
              background: `linear-gradient(135deg, ${lime}, #86efac)`,
              color: '#06231a', fontWeight: 800, fontSize: 15, border: 'none', cursor: 'pointer',
              boxShadow: `0 10px 26px ${lime}55`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            Se connecter
          </button>

          {/* Divider */}
          <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
            <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 800, letterSpacing: 1.2, textTransform: 'uppercase' }}>Ou</span>
            <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.08)' }} />
          </div>

          {/* Biometric */}
          <button style={{
            marginTop: 16, width: '100%', padding: '13px 16px', borderRadius: 16,
            background: 'rgba(255,255,255,0.04)', border: `1px solid ${lime}33`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
            color: '#fff', fontSize: 13, fontWeight: 800, cursor: 'pointer',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6.5 4.5A11 11 0 0 1 17.5 4.5" />
              <path d="M3 8.5A14 14 0 0 1 21 8.5" />
              <path d="M5 21c1.5-3 1.5-7 1-10.5M19 21c-1.5-3-1.5-7-1-10.5" />
              <path d="M8 21c.5-3 1-6 .5-10M16 21c-.5-3-1-6-.5-10" />
              <path d="M12 21V8.5" />
            </svg>
            Connexion biométrique · Face ID
          </button>

          <div style={{ marginTop: 22, textAlign: 'center' }}>
            <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', fontWeight: 600 }}>Pas encore vendeur ? </span>
            <button onClick={() => navigate('/register')} style={{ fontSize: 12, color: lime, fontWeight: 800, background: 'none', border: 'none', cursor: 'pointer' }}>
              Créer ma boutique
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
