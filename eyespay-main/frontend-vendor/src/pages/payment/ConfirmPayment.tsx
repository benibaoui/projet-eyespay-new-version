import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ChevronsRight } from 'lucide-react';

const lime = '#a3e635';

export default function ConfirmPayment() {
  const navigate = useNavigate();
  const [slid, setSlid] = useState(false);
  const [pos, setPos] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left - 24;
    const max = rect.width - 56;
    const clamped = Math.max(0, Math.min(x, max));
    setPos(clamped);
    if (clamped >= max * 0.85) {
      setSlid(true);
      setTimeout(() => navigate('/success'), 300);
    }
  };

  const handleTouchEnd = () => { if (!slid) setPos(0); };

  return (
    <div className="page" style={{ background: '#040806' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 'calc(env(safe-area-inset-top) + 8px) 22px calc(env(safe-area-inset-bottom) + 22px)' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button onClick={() => navigate(-1)} style={{
            width: 40, height: 40, borderRadius: 13,
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
          </button>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 800, color: lime, letterSpacing: 1.5, textTransform: 'uppercase' }}>
            Confirmation
          </div>
          <div style={{ width: 40 }} />
        </div>

        {/* Amount */}
        <div style={{ marginTop: 28, textAlign: 'center' }}>
          <p style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: 1.5 }}>
            Vous allez encaisser
          </p>
          <p style={{ marginTop: 8, fontFamily: 'JetBrains Mono, monospace', fontSize: 48, fontWeight: 700, color: '#fff', letterSpacing: -2 }}>
            15 000<span style={{ fontSize: 16, fontWeight: 600, color: 'rgba(255,255,255,0.45)', marginLeft: 6 }}>XOF</span>
          </p>
        </div>

        {/* Summary card */}
        <div style={{
          marginTop: 22, borderRadius: 20, border: '1px solid rgba(255,255,255,0.08)',
          background: 'rgba(255,255,255,0.04)', overflow: 'hidden',
        }}>
          <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{
              width: 40, height: 40, borderRadius: '50%',
              background: `${lime}1a`, border: `1px solid ${lime}44`,
              color: lime, fontWeight: 800, fontSize: 14,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>F</div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Fatou Sow</p>
              <p style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>+221 77 ••• •• 42</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: 9, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>Solde dispo.</p>
              <p style={{ fontSize: 12, fontWeight: 800, color: lime, marginTop: 2, fontFamily: 'JetBrains Mono, monospace' }}>85 200 XOF</p>
            </div>
          </div>

          <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { label: 'Description', value: 'Boubou brodé' },
              { label: 'Montant', value: '15 000 XOF' },
              { label: 'Frais marchand', value: '0 XOF' },
            ].map(({ label, value }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.45)' }}>{label}</span>
                <span style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>{value}</span>
              </div>
            ))}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <span style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Vous recevrez</span>
              <span style={{ fontSize: 18, fontWeight: 800, color: lime, fontFamily: 'JetBrains Mono, monospace' }}>15 000 XOF</span>
            </div>
          </div>
        </div>

        {/* Escrow */}
        <div style={{
          marginTop: 12, padding: '12px 14px', borderRadius: 14,
          background: `${lime}0d`, border: `1px solid ${lime}33`,
          display: 'flex', alignItems: 'flex-start', gap: 10,
        }}>
          <ShieldCheck size={16} color={lime} strokeWidth={1.5} style={{ marginTop: 1, flexShrink: 0 }} />
          <div>
            <p style={{ fontSize: 11, fontWeight: 800, color: lime }}>Paiement sécurisé (escrow)</p>
            <p style={{ fontSize: 10, fontWeight: 500, color: 'rgba(255,255,255,0.45)', marginTop: 3, lineHeight: 1.5 }}>
              Fonds bloqués jusqu'à confirmation de la transaction par le client.
            </p>
          </div>
        </div>

        {/* Slide to confirm */}
        <div style={{ marginTop: 'auto', paddingTop: 16 }}>
          <div
            ref={trackRef}
            style={{
              position: 'relative', height: 58, borderRadius: 20,
              background: `${lime}15`, border: `1px solid ${lime}44`,
              overflow: 'hidden', userSelect: 'none', cursor: 'pointer',
            }}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onClick={() => navigate('/success')}
          >
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <p style={{ fontSize: 12, fontWeight: 800, color: lime, marginLeft: 50 }}>Glissez pour confirmer →</p>
            </div>
            <div
              className="slide-hint"
              style={{
                position: 'absolute', top: 5, left: 5, width: 48, height: 48, borderRadius: 15,
                background: `linear-gradient(135deg, ${lime}, #86efac)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: `0 6px 16px ${lime}55`,
                transform: `translateX(${pos}px)`,
              }}
            >
              <ChevronsRight size={22} color="#06231a" strokeWidth={2.5} />
            </div>
          </div>
          <button onClick={() => navigate(-1)} style={{
            width: '100%', marginTop: 8, padding: '8px 0',
            fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.35)',
            background: 'none', border: 'none', cursor: 'pointer',
          }}>Annuler</button>
        </div>
      </div>
    </div>
  );
}
