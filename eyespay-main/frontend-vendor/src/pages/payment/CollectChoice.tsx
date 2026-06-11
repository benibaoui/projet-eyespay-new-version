import { useNavigate } from 'react-router-dom';

const lime = '#a3e635';

const OPTIONS = [
  {
    id: 'scan', title: 'Scanner le QR client', badge: 'RAPIDE',
    desc: 'Le client présente son QR EyesPay, vous prélevez en un geste.',
    featured: true, route: '/scan', color: lime,
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M4 17v2a1 1 0 0 0 1 1h2M17 20h2a1 1 0 0 0 1-1v-2M3 12h18" /></svg>,
  },
  {
    id: 'link', title: 'Envoyer un lien de paiement', badge: null,
    desc: 'Partagez un lien par WhatsApp, SMS ou email. Idéal à distance.',
    featured: false, route: '/create-link', color: '#60a5fa',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>,
  },
  {
    id: 'qr', title: 'Afficher mon QR boutique', badge: null,
    desc: 'Le client scanne, choisit le montant et paye.',
    featured: false, route: '/shop', color: 'rgba(255,255,255,0.6)',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><path d="M14 14h2M18 14h3M14 18h3M20 18h1M14 22h1M16 20h3" /></svg>,
  },
  {
    id: 'phone', title: 'Numéro de téléphone', badge: null,
    desc: 'Demander à un numéro EyesPay précis.',
    featured: false, route: '/amount', color: 'rgba(255,255,255,0.6)',
    icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5" /><line x1="12" y1="19" x2="20" y2="19" /></svg>,
  },
];

export default function CollectChoice() {
  const navigate = useNavigate();

  return (
    <div className="page" style={{
      background: '#040806',
      backgroundImage: `radial-gradient(500px 400px at 50% -10%, ${lime}18, transparent 60%)`,
    }}>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 'calc(env(safe-area-inset-top) + 8px) 22px calc(env(safe-area-inset-bottom) + 28px)' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button onClick={() => navigate(-1)} style={{
            width: 40, height: 40, borderRadius: 13,
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18M6 6l12 12" /></svg>
          </button>
          <div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 800, color: lime, letterSpacing: 1.5, textTransform: 'uppercase', textAlign: 'center' }}>
              Encaissement
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', textAlign: 'center', marginTop: 2 }}>Choisir la méthode</div>
          </div>
          <button style={{
            width: 40, height: 40, borderRadius: 13,
            background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer',
          }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12h18M3 6h18M3 18h18" /></svg>
          </button>
        </div>

        <div style={{ marginTop: 20, display: 'flex', flexDirection: 'column', gap: 10 }}>
          {OPTIONS.map((opt) => (
            <button
              key={opt.id}
              onClick={() => navigate(opt.route)}
              style={{
                width: '100%', padding: 16, borderRadius: 20,
                border: `1px solid ${opt.featured ? `${lime}55` : 'rgba(255,255,255,0.08)'}`,
                background: opt.featured ? `${lime}12` : 'rgba(255,255,255,0.04)',
                textAlign: 'left', cursor: 'pointer', position: 'relative', overflow: 'hidden',
              }}
            >
              {opt.featured && (
                <div style={{
                  position: 'absolute', top: -30, right: -30, width: 100, height: 100,
                  borderRadius: '50%', background: `${lime}22`, filter: 'blur(20px)',
                }} />
              )}
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, position: 'relative' }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 14, flexShrink: 0,
                  background: `${opt.color}1f`,
                  border: `1px solid ${opt.color}44`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: opt.color,
                }}>
                  {opt.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>{opt.title}</span>
                    {opt.badge && (
                      <span style={{
                        padding: '2px 7px', borderRadius: 999,
                        background: `${lime}26`, color: lime, fontSize: 9, fontWeight: 800,
                        letterSpacing: 0.6, textTransform: 'uppercase',
                      }}>{opt.badge}</span>
                    )}
                  </div>
                  <p style={{ fontSize: 11, fontWeight: 500, color: 'rgba(255,255,255,0.55)', marginTop: 4, lineHeight: 1.5 }}>{opt.desc}</p>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={opt.featured ? lime : 'rgba(255,255,255,0.3)'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: 14, flexShrink: 0 }}>
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </div>
            </button>
          ))}
        </div>

        {/* Plafond */}
        <div style={{
          marginTop: 'auto', paddingTop: 16,
          padding: '12px 14px', borderRadius: 14,
          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'flex-start', gap: 10,
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth="2" strokeLinecap="round" style={{ marginTop: 2, flexShrink: 0 }}>
            <path d="M12 22s8-6 8-12A8 8 0 0 0 4 10c0 6 8 12 8 12z" />
          </svg>
          <div>
            <p style={{ fontSize: 11, fontWeight: 800, color: '#fff' }}>Plafond encaissement</p>
            <p style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.45)', marginTop: 2 }}>200 000 XOF / opération · Illimité / jour</p>
          </div>
        </div>
      </div>
    </div>
  );
}
