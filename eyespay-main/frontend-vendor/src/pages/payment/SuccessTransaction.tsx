import { useNavigate } from 'react-router-dom';
import { Receipt, Share2, Printer, Plus } from 'lucide-react';

const lime = '#a3e635';

export default function SuccessTransaction() {
  const navigate = useNavigate();

  return (
    <div className="page" style={{
      background: '#040806',
      backgroundImage: `radial-gradient(500px 400px at 50% 5%, ${lime}22, transparent 55%)`,
    }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 'calc(env(safe-area-inset-top) + 8px) 22px calc(env(safe-area-inset-bottom) + 22px)' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button onClick={() => navigate('/dashboard')} style={{
            width: 40, height: 40, borderRadius: 13,
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          {/* Big check */}
          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: `${lime}44`, filter: 'blur(24px)' }} />
            <div style={{
              position: 'relative', width: 112, height: 112, borderRadius: '50%',
              background: `linear-gradient(135deg, ${lime}, #86efac)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 0 0 8px ${lime}18`,
            }}>
              <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#06231a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>
            </div>
          </div>

          <h2 style={{ marginTop: 24, fontSize: 28, fontWeight: 800, color: '#fff', letterSpacing: -1 }}>Encaissé !</h2>
          <p style={{ marginTop: 8, fontFamily: 'JetBrains Mono, monospace', fontSize: 48, fontWeight: 700, color: lime, letterSpacing: -2 }}>+15 000</p>
          <p style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>XOF · ajouté à votre portefeuille</p>

          {/* Receipt */}
          <div style={{
            marginTop: 22, width: '100%', borderRadius: 20,
            border: '1px solid rgba(255,255,255,0.08)',
            background: 'rgba(255,255,255,0.04)',
            padding: '14px 16px',
            display: 'flex', flexDirection: 'column', gap: 10,
          }}>
            {[
              { label: 'De', value: 'Fatou Sow' },
              { label: 'Description', value: 'Boubou brodé' },
              { label: 'Date', value: '12 mai · 09:42' },
            ].map(({ label, value }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>{label}</span>
                <span style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>{value}</span>
              </div>
            ))}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>Référence</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: lime, fontFamily: 'JetBrains Mono, monospace' }}>TX-2K5M8X29</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 10, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>Nouveau solde</span>
              <span style={{ fontSize: 14, fontWeight: 800, color: '#fff', fontFamily: 'JetBrains Mono, monospace' }}>862 250 XOF</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
            {[
              { icon: Receipt, label: 'Reçu' },
              { icon: Share2, label: 'Partager' },
              { icon: Printer, label: 'Imprimer' },
            ].map(({ icon: Icon, label }) => (
              <button key={label} style={{
                padding: '10px 8px', borderRadius: 14,
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, cursor: 'pointer',
              }}>
                <Icon size={16} color={lime} strokeWidth={1.5} />
                <span style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.6)' }}>{label}</span>
              </button>
            ))}
          </div>
          <button
            onClick={() => navigate('/collect')}
            style={{
              width: '100%', padding: '16px 0', borderRadius: 18,
              background: `linear-gradient(135deg, ${lime}, #86efac)`,
              color: '#06231a', fontWeight: 800, fontSize: 15, border: 'none', cursor: 'pointer',
              boxShadow: `0 10px 26px ${lime}55`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            }}
          >
            Nouvelle vente
            <Plus size={18} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
