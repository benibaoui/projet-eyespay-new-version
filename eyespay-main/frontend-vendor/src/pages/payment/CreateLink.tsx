import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BellRing, Image } from 'lucide-react';

const lime = '#a3e635';
const DURATIONS = ['1h', '24h', '7j', '∞'];

export default function CreateLink() {
  const navigate = useNavigate();
  const [duration, setDuration] = useState('24h');
  const [notif, setNotif] = useState(true);
  const [photo, setPhoto] = useState(false);

  return (
    <div className="page" style={{ background: '#040806' }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 'calc(env(safe-area-inset-top) + 8px) 22px calc(env(safe-area-inset-bottom) + 22px)', overflowY: 'auto' }}>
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
            Nouveau lien
          </div>
          <button style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.4)', background: 'none', border: 'none', cursor: 'pointer' }}>
            Modèles
          </button>
        </div>

        <div style={{ marginTop: 20 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 14,
            background: 'rgba(96,165,250,0.12)', border: '1px solid rgba(96,165,250,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#60a5fa',
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>
          </div>
          <h1 style={{ marginTop: 12, fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: -0.8 }}>Lien de paiement</h1>
          <p style={{ marginTop: 4, fontSize: 12, fontWeight: 500, color: 'rgba(255,255,255,0.45)' }}>À partager à distance par WhatsApp, SMS ou email</p>
        </div>

        {/* Form */}
        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Montant */}
          <div>
            <label style={{ display: 'block', fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>Montant *</label>
            <div style={{
              padding: '14px 16px', borderRadius: 16,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><path d="M12 6v12M8 10h8" /></svg>
              <input
                type="text"
                defaultValue="42 500"
                style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 18, fontWeight: 700, color: '#fff', fontFamily: 'JetBrains Mono, monospace' }}
              />
              <span style={{
                padding: '3px 8px', borderRadius: 999,
                background: `${lime}1a`, border: `1px solid ${lime}33`,
                fontSize: 9, fontWeight: 800, color: lime,
              }}>XOF</span>
            </div>
          </div>

          {/* Objet */}
          <div>
            <label style={{ display: 'block', fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>Objet *</label>
            <div style={{
              padding: '14px 16px', borderRadius: 16,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
              <input
                type="text"
                defaultValue="Robe brodée + sandales"
                placeholder="Ex: Commande #245"
                style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 13, fontWeight: 600, color: '#fff' }}
              />
            </div>
          </div>

          {/* Destinataire */}
          <div>
            <label style={{ display: 'block', fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>
              Destinataire <span style={{ color: 'rgba(255,255,255,0.3)', textTransform: 'none', fontSize: 9 }}>(optionnel)</span>
            </label>
            <div style={{
              padding: '14px 16px', borderRadius: 16,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex', alignItems: 'center', gap: 10,
            }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.8" strokeLinecap="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" /></svg>
              <input
                type="text"
                placeholder="Numéro ou email"
                style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 13, fontWeight: 600, color: '#fff' }}
              />
            </div>
          </div>

          {/* Durée */}
          <div>
            <label style={{ display: 'block', fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>Validité</label>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 6 }}>
              {DURATIONS.map(d => (
                <button
                  key={d}
                  onClick={() => setDuration(d)}
                  style={{
                    padding: '10px 0', borderRadius: 12,
                    background: duration === d ? `${lime}1a` : 'rgba(255,255,255,0.04)',
                    border: `1px solid ${duration === d ? `${lime}44` : 'rgba(255,255,255,0.07)'}`,
                    fontSize: 12, fontWeight: 800, color: duration === d ? lime : 'rgba(255,255,255,0.55)',
                    cursor: 'pointer', fontFamily: 'JetBrains Mono, monospace',
                  }}
                >{d}</button>
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              { icon: Image, label: 'Joindre une photo produit', value: photo, set: setPhoto },
              { icon: BellRing, label: 'Notification si payé', value: notif, set: setNotif },
            ].map(({ icon: Icon, label, value, set }) => (
              <div key={label} style={{
                padding: '12px 14px', borderRadius: 14,
                background: 'rgba(255,255,255,0.04)', border: `1px solid ${value ? `${lime}22` : 'rgba(255,255,255,0.07)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Icon size={16} color={value ? lime : 'rgba(255,255,255,0.4)'} strokeWidth={1.5} />
                  <span style={{ fontSize: 12, fontWeight: 600, color: value ? '#fff' : 'rgba(255,255,255,0.55)' }}>{label}</span>
                </div>
                <button
                  onClick={() => set(!value)}
                  style={{
                    width: 38, height: 22, borderRadius: 999, position: 'relative', cursor: 'pointer',
                    background: value ? lime : 'rgba(255,255,255,0.12)', border: 'none', transition: 'background 0.2s',
                  }}
                >
                  <span style={{
                    position: 'absolute', top: 2, width: 18, height: 18, borderRadius: '50%',
                    background: '#fff', transition: 'left 0.2s',
                    left: value ? 18 : 2,
                  }} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={() => navigate('/share-link')}
          style={{
            marginTop: 20, width: '100%', padding: '16px 0', borderRadius: 18,
            background: `linear-gradient(135deg, ${lime}, #86efac)`,
            color: '#06231a', fontWeight: 800, fontSize: 15, border: 'none', cursor: 'pointer',
            boxShadow: `0 10px 26px ${lime}55`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>
          Générer le lien
        </button>
      </div>
    </div>
  );
}
