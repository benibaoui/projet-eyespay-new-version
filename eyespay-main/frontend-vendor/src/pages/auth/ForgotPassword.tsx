import { useNavigate } from 'react-router-dom';

const lime = '#a3e635';

export default function ForgotPassword() {
  const navigate = useNavigate();

  return (
    <div className="page" style={{ background: '#040806', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)',
        width: 380, height: 380, borderRadius: '50%',
        background: `radial-gradient(circle, ${lime}22 0%, transparent 70%)`,
        filter: 'blur(20px)', pointerEvents: 'none',
      }} />

      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', padding: 'calc(env(safe-area-inset-top) + 8px) 28px calc(env(safe-area-inset-bottom) + 28px)' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button onClick={() => navigate(-1)} style={{
            width: 40, height: 40, borderRadius: 13,
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
          </button>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', letterSpacing: 1, textTransform: 'uppercase' }}>
            Étape 1 / 2
          </span>
        </div>

        {/* Lock illustration */}
        <div style={{ marginTop: 32, display: 'flex', justifyContent: 'center' }}>
          <div style={{ position: 'relative', width: 96, height: 96 }}>
            <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: `radial-gradient(circle, ${lime}33 0%, transparent 70%)`, filter: 'blur(8px)' }} />
            <div style={{
              position: 'absolute', inset: 8, borderRadius: 26,
              background: `linear-gradient(135deg, ${lime}26, ${lime}08)`,
              border: `1px solid ${lime}44`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="3" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                <circle cx="12" cy="16.5" r="1.5" fill={lime} />
              </svg>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 24 }}>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 800, color: lime, letterSpacing: 1.5, textTransform: 'uppercase' }}>
            Récupération
          </div>
          <h1 style={{ margin: '8px 0 6px', fontSize: 28, fontWeight: 800, color: '#fff', letterSpacing: -0.8, lineHeight: 1.1 }}>
            Réinitialise ton<br />mot de passe.
          </h1>
          <p style={{ margin: 0, fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.55)', lineHeight: 1.55 }}>
            Saisis l'email de ta boutique. On t'envoie un code à 6 chiffres pour vérifier ton identité.
          </p>
        </div>

        <div style={{ marginTop: 28 }}>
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
          </div>

          {/* SMS alt */}
          <div style={{
            marginTop: 10, padding: '12px 14px', borderRadius: 14,
            background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <div style={{
              width: 30, height: 30, borderRadius: 10,
              background: `${lime}1a`, color: lime,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.13 12 19.79 19.79 0 0 1 2.06 3.18 2 2 0 0 1 4.05 1h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8 9a16 16 0 0 0 7 7l1.36-1.36a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>Recevoir par SMS</div>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', fontWeight: 600 }}>Au +225 07 84 ••• 12</div>
            </div>
            <span style={{ fontSize: 11, color: lime, fontWeight: 800 }}>Utiliser</span>
          </div>
        </div>

        <div style={{
          position: 'absolute', left: 0, right: 0, bottom: 0,
          padding: '20px 28px 32px',
          background: 'linear-gradient(180deg, transparent 0%, rgba(4,8,6,0.85) 30%, #040806 100%)',
        }}>
          <button
            onClick={() => navigate('/login')}
            style={{
              width: '100%', padding: '16px 0', borderRadius: 18,
              background: `linear-gradient(135deg, ${lime}, #86efac)`,
              color: '#06231a', fontWeight: 800, fontSize: 15, border: 'none', cursor: 'pointer',
              boxShadow: `0 10px 26px ${lime}55`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4 20-7z" /></svg>
            Envoyer le code
          </button>
        </div>
      </div>
    </div>
  );
}
