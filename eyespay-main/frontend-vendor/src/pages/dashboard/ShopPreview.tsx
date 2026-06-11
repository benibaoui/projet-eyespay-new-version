import { useNavigate } from 'react-router-dom';
import { PenLine, Share2, BadgeCheck, QrCode, Star, Plus, Store } from 'lucide-react';
import BottomNav from '../../components/BottomNav';

const lime = '#a3e635';

const PRODUCTS = [
  { name: 'Boubou brodé', price: '25 000', stock: 8, emoji: '👘', bg: 'rgba(251,146,60,0.15)' },
  { name: 'Collier perles', price: '12 500', stock: 15, emoji: '📿', bg: 'rgba(244,114,182,0.15)' },
  { name: 'Sandales cuir', price: '18 000', stock: 3, emoji: '👡', bg: 'rgba(167,139,250,0.15)' },
];

export default function ShopPreview() {
  const navigate = useNavigate();

  return (
    <div className="page" style={{ background: '#040806', paddingBottom: 'calc(env(safe-area-inset-bottom) + 88px)' }}>
      {/* Cover banner */}
      <div style={{
        position: 'relative', height: 'calc(env(safe-area-inset-top) + 130px)', overflow: 'hidden',
        background: `linear-gradient(135deg, #0e3a22, #081f14)`,
      }}>
        {/* Topographic overlay */}
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.12 }} viewBox="0 0 400 130" preserveAspectRatio="xMidYMid slice">
          <path d="M0,65 Q80,40 160,65 Q240,90 320,65 Q360,52 400,65" fill="none" stroke={lime} strokeWidth="1.2" />
          <path d="M0,85 Q80,60 160,85 Q240,110 320,85 Q360,72 400,85" fill="none" stroke={lime} strokeWidth="0.8" />
          <path d="M0,45 Q80,20 160,45 Q240,70 320,45 Q360,32 400,45" fill="none" stroke={lime} strokeWidth="0.6" />
        </svg>
        <div style={{
          position: 'absolute', top: 'calc(env(safe-area-inset-top) + 12px)', left: 12, right: 12,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <button
            onClick={() => navigate(-1)}
            style={{
              width: 32, height: 32, borderRadius: '50%',
              background: 'rgba(4,8,6,0.6)', backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.10)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
          </button>
          <div style={{ display: 'flex', gap: 6 }}>
            {[PenLine, Share2].map((Icon, i) => (
              <button key={i} style={{
                width: 32, height: 32, borderRadius: '50%',
                background: 'rgba(4,8,6,0.6)', backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.10)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
              }}>
                <Icon size={14} color="#fff" strokeWidth={1.5} />
              </button>
            ))}
          </div>
        </div>
        <div style={{
          position: 'absolute', bottom: 10, right: 12,
          display: 'inline-flex', alignItems: 'center', gap: 5,
          padding: '3px 10px', borderRadius: 999,
          background: 'rgba(4,8,6,0.7)', backdropFilter: 'blur(8px)',
          border: `1px solid ${lime}30`,
          fontSize: 9, fontWeight: 700, color: lime,
        }}>
          👁 Aperçu client
        </div>
      </div>

      <div style={{ padding: '0 20px 20px', marginTop: -30 }}>
        {/* Avatar */}
        <div style={{
          width: 64, height: 64, borderRadius: 18,
          background: `linear-gradient(135deg, ${lime}, #86efac)`,
          border: '4px solid #040806',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 8px 24px ${lime}33`,
        }}>
          <Store size={28} color="#06231a" strokeWidth={1.5} />
        </div>

        {/* Shop info */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginTop: 12 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <h1 style={{ fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: -0.5 }}>Maison Diallo</h1>
              <BadgeCheck size={16} color={lime} strokeWidth={2} />
            </div>
            <p style={{ fontSize: 11, fontWeight: 500, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>Mode & Accessoires · Médina, Dakar</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Star size={11} color={lime} fill={lime} strokeWidth={1} />
                <span style={{ fontSize: 11, fontWeight: 700, color: '#fff' }}>4,8</span>
                <span style={{ fontSize: 10, fontWeight: 500, color: 'rgba(255,255,255,0.35)' }}>(128)</span>
              </div>
              <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
              <span style={{ fontSize: 10, fontWeight: 500, color: 'rgba(255,255,255,0.4)' }}>312 ventes</span>
            </div>
          </div>
          <button style={{
            width: 36, height: 36, borderRadius: 11,
            background: `${lime}15`, border: `1px solid ${lime}33`,
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}>
            <QrCode size={16} color={lime} strokeWidth={1.5} />
          </button>
        </div>

        {/* Badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>
          {[
            { label: '✓ Vérifié', color: lime, bg: `${lime}12`, border: `${lime}22` },
            { label: 'Top vendeur', color: 'rgba(255,255,255,0.7)', bg: 'rgba(255,255,255,0.06)', border: 'rgba(255,255,255,0.1)' },
            { label: 'Livraison rapide', color: 'rgba(255,255,255,0.7)', bg: 'rgba(255,255,255,0.06)', border: 'rgba(255,255,255,0.1)' },
          ].map(({ label, color, bg, border }) => (
            <span key={label} style={{
              padding: '3px 10px', borderRadius: 8,
              background: bg, border: `1px solid ${border}`,
              fontSize: 10, fontWeight: 700, color,
            }}>{label}</span>
          ))}
        </div>

        {/* Tabs */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 20,
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          marginTop: 20, marginLeft: -20, marginRight: -20, paddingLeft: 20,
        }}>
          {['Produits 24', 'À propos', 'Avis', 'Photos'].map((tab, i) => (
            <button key={tab} style={{
              paddingBottom: 10, fontSize: 12, fontWeight: i === 0 ? 700 : 500,
              color: i === 0 ? lime : 'rgba(255,255,255,0.4)',
              background: 'none', border: 'none', borderBottom: i === 0 ? `2px solid ${lime}` : '2px solid transparent',
              cursor: 'pointer', whiteSpace: 'nowrap',
            }}>{tab}</button>
          ))}
        </div>

        {/* Products grid */}
        <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {PRODUCTS.map((p) => (
            <div key={p.name} style={{
              borderRadius: 16, overflow: 'hidden',
              border: '1px solid rgba(255,255,255,0.07)',
              background: 'rgba(255,255,255,0.03)',
            }}>
              <div style={{
                aspectRatio: '1', background: p.bg,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 42,
              }}>
                {p.emoji}
              </div>
              <div style={{ padding: '10px 10px' }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</p>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
                  <span style={{ fontSize: 11, fontWeight: 800, color: lime, fontFamily: 'JetBrains Mono, monospace' }}>{p.price} XOF</span>
                  <span style={{ fontSize: 9, fontWeight: 600, color: 'rgba(255,255,255,0.35)' }}>{p.stock} en stock</span>
                </div>
              </div>
            </div>
          ))}

          <button style={{
            borderRadius: 16, border: `2px dashed rgba(255,255,255,0.12)`,
            background: 'rgba(255,255,255,0.02)', aspectRatio: '1',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer',
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: '50%',
              background: `${lime}12`, border: `1px solid ${lime}30`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Plus size={20} color={lime} strokeWidth={2} />
            </div>
            <p style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.55)' }}>Ajouter</p>
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
