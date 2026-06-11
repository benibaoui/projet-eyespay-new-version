import { useNavigate } from 'react-router-dom';
import { X, MoreHorizontal, Check, Eye } from 'lucide-react';

const lime = '#a3e635';

const SHARE_OPTIONS = [
  { label: 'WhatsApp', color: '#25D366', icon: 'W' },
  { label: 'SMS', color: 'rgba(255,255,255,0.5)', icon: '✉' },
  { label: 'Email', color: '#60a5fa', icon: '@' },
  { label: 'Autre', color: 'rgba(255,255,255,0.35)', icon: '···' },
];

export default function ShareLink() {
  const navigate = useNavigate();

  const copyLink = () => {
    navigator.clipboard?.writeText('eyespay.app/p/LP-3422').catch(() => {});
  };

  return (
    <div className="page" style={{
      background: '#040806',
      backgroundImage: `radial-gradient(500px 350px at 80% -5%, ${lime}12, transparent 55%)`,
    }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 'calc(env(safe-area-inset-top) + 8px) 22px calc(env(safe-area-inset-bottom) + 22px)', overflowY: 'auto' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button onClick={() => navigate(-1)} style={{
            width: 40, height: 40, borderRadius: 13,
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}>
            <X size={18} color="#fff" strokeWidth={2} />
          </button>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 800, color: lime, letterSpacing: 1.5, textTransform: 'uppercase' }}>
            Lien créé
          </div>
          <button style={{
            width: 40, height: 40, borderRadius: 13,
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}>
            <MoreHorizontal size={18} color="rgba(255,255,255,0.6)" strokeWidth={1.5} />
          </button>
        </div>

        {/* Status */}
        <div style={{ marginTop: 16, display: 'flex', justifyContent: 'center' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '5px 12px', borderRadius: 999,
            background: 'rgba(245,208,74,0.12)', border: '1px solid rgba(245,208,74,0.3)',
            fontSize: 10, fontWeight: 800, color: '#f5d04a',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#f5d04a', boxShadow: '0 0 6px #f5d04a' }} />
            En attente de paiement
          </span>
        </div>

        {/* Amount */}
        <div style={{ marginTop: 12, textAlign: 'center' }}>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 36, fontWeight: 700, color: '#fff', letterSpacing: -1.5 }}>
            42 500 <span style={{ fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>XOF</span>
          </p>
          <p style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.45)', marginTop: 4 }}>Robe brodée + sandales</p>
        </div>

        {/* QR */}
        <div style={{ marginTop: 16, display: 'flex', justifyContent: 'center' }}>
          <div style={{
            padding: 12, background: '#fff', borderRadius: 20,
            boxShadow: `0 20px 50px ${lime}25`,
            position: 'relative',
          }}>
            <div style={{
              width: 140, height: 140, position: 'relative',
              backgroundImage: `
                radial-gradient(circle at 12% 12%, #040806 0 8%, transparent 8%),
                radial-gradient(circle at 88% 12%, #040806 0 8%, transparent 8%),
                radial-gradient(circle at 12% 88%, #040806 0 8%, transparent 8%),
                linear-gradient(45deg, #040806 25%, transparent 25%),
                linear-gradient(-45deg, #040806 25%, transparent 25%),
                linear-gradient(45deg, transparent 75%, #040806 75%),
                linear-gradient(-45deg, transparent 75%, #040806 75%)
              `,
              backgroundSize: '100% 100%, 100% 100%, 100% 100%, 9px 9px, 9px 9px, 9px 9px, 9px 9px',
              backgroundColor: 'white',
            }} />
            {/* Logo overlay */}
            <div style={{
              position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
              width: 36, height: 36, borderRadius: 11,
              background: `linear-gradient(135deg, ${lime}, #86efac)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '2px solid #fff',
              color: '#06231a', fontWeight: 800, fontSize: 14,
            }}>E</div>
          </div>
        </div>

        {/* Link */}
        <div style={{
          marginTop: 14, padding: '10px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth="2" strokeLinecap="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>
          <p style={{ flex: 1, fontSize: 12, fontFamily: 'JetBrains Mono, monospace', color: 'rgba(255,255,255,0.7)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            eyespay.app/p/LP-3422
          </p>
          <button onClick={copyLink} style={{
            padding: '4px 10px', borderRadius: 8,
            background: `${lime}1a`, border: `1px solid ${lime}44`,
            fontSize: 10, fontWeight: 800, color: lime, cursor: 'pointer',
          }}>Copier</button>
        </div>

        {/* Share options */}
        <p style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8, marginTop: 16, marginBottom: 8 }}>
          Partager par
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 8 }}>
          {SHARE_OPTIONS.map(({ label, color, icon }) => (
            <button key={label} style={{
              padding: '10px 6px', borderRadius: 14,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, cursor: 'pointer',
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: '50%',
                background: `${color}22`, border: `1px solid ${color}44`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 14, fontWeight: 800, color: color,
              }}>{icon}</div>
              <span style={{ fontSize: 9, fontWeight: 600, color: 'rgba(255,255,255,0.55)' }}>{label}</span>
            </button>
          ))}
        </div>

        {/* Live tracker */}
        <div style={{
          marginTop: 12, padding: '12px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{
            width: 32, height: 32, borderRadius: 10,
            background: `${lime}10`, border: `1px solid ${lime}22`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Eye size={16} color={lime} strokeWidth={1.5} />
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 11, fontWeight: 800, color: '#fff' }}>Vu 2 fois · pas encore payé</p>
            <p style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>Expire dans 23 h 47 min</p>
          </div>
          <button style={{ fontSize: 10, fontWeight: 800, color: lime, background: 'none', border: 'none', cursor: 'pointer' }}>Suivre</button>
        </div>

        <button
          onClick={() => navigate('/dashboard')}
          style={{
            marginTop: 14, width: '100%', padding: '14px 0', borderRadius: 18,
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
            color: '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}
        >
          <Check size={16} strokeWidth={2} />
          Terminé
        </button>
      </div>
    </div>
  );
}
