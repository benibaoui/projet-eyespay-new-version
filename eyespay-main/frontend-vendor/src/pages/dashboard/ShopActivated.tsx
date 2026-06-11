import { useNavigate } from 'react-router-dom';
import { QrCode, Wallet, Link, ArrowRight } from 'lucide-react';

const lime = '#a3e635';

export default function ShopActivated() {
  const navigate = useNavigate();

  return (
    <div className="page" style={{
      background: '#040806',
      backgroundImage: `radial-gradient(600px 400px at 70% -5%, ${lime}18, transparent 60%), radial-gradient(500px 300px at 0% 100%, rgba(20,184,166,0.06), transparent 60%)`,
    }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 'calc(env(safe-area-inset-top) + 8px) 22px calc(env(safe-area-inset-bottom) + 28px)' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button onClick={() => navigate('/dashboard')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 22, color: 'rgba(255,255,255,0.5)' }}>✕</button>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          {/* Confetti dots */}
          <div style={{ position: 'relative' }}>
            {[[-32,-32,'#a3e635'],[52,-16,'#60a5fa'],[-40,48,'#f5d04a'],[40,80,'#fb923c'],[-8,-24,'#a78bfa']].map(([x,y,c],i) => (
              <span key={i} style={{ position: 'absolute', top: Number(y), left: Number(x), width: 8, height: 8, borderRadius: '50%', background: c as string, boxShadow: `0 0 8px ${c}88` }} />
            ))}

            {/* Big check */}
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: `${lime}44`, filter: 'blur(24px)' }} />
              <div style={{
                position: 'relative', width: 112, height: 112, borderRadius: '50%',
                background: `linear-gradient(135deg, ${lime}, #86efac)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: `0 0 0 8px ${lime}18`,
              }}>
                <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#06231a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
            </div>
          </div>

          <h2 style={{ marginTop: 28, fontSize: 32, fontWeight: 800, color: '#fff', letterSpacing: -1, textAlign: 'center', lineHeight: 1.1 }}>
            Boutique<br />activée 🎉
          </h2>
          <p style={{ marginTop: 14, fontSize: 13, fontWeight: 500, color: 'rgba(255,255,255,0.55)', textAlign: 'center', lineHeight: 1.6, maxWidth: 280 }}>
            Bienvenue dans EyesPay Pro,{' '}
            <span style={{ color: lime, fontWeight: 800 }}>Maison Diallo</span>. Vous pouvez maintenant recevoir des paiements.
          </p>

          {/* Summary */}
          <div style={{
            marginTop: 22, width: '100%', borderRadius: 20,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
            padding: '14px 16px',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>Avantages débloqués</span>
              <span style={{
                padding: '2px 8px', borderRadius: 999,
                background: `${lime}1a`, border: `1px solid ${lime}33`,
                fontSize: 9, fontWeight: 800, color: lime, letterSpacing: 0.6, textTransform: 'uppercase',
              }}>PRO</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { icon: QrCode, text: 'QR Code boutique généré' },
                { icon: Wallet, text: 'Portefeuille marchand actif' },
                { icon: Link, text: 'Liens de paiement illimités' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Icon size={14} color={lime} strokeWidth={1.5} />
                  <span style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.7)' }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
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
            Aller au tableau de bord
            <ArrowRight size={18} strokeWidth={2.5} />
          </button>
          <button style={{
            width: '100%', padding: '14px 0', borderRadius: 18,
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
            color: '#fff', fontWeight: 600, fontSize: 13, cursor: 'pointer',
          }}>Visite guidée (2 min)</button>
        </div>
      </div>
    </div>
  );
}
