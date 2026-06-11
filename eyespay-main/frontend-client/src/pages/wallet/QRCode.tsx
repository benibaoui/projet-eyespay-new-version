// QRCode — nouveau design V3 Plus
import { Copy, Share2, X } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import BottomNav from '@/components/layout/BottomNav';
import { useAuthStore } from '@/store/useAuthStore';
import { useToast } from '@/store/useToast';

const GREEN       = '#4ade80';
const GREEN_MID   = '#16a34a';
const GREEN_DEEP  = '#0d4a2e';
const BG          = '#040806';
const TEXT_MUTED  = 'rgba(255,255,255,0.40)';
const TEXT_SOFT   = 'rgba(255,255,255,0.62)';

function Icon({ d, size = 20, stroke = 1.6, color = 'currentColor' }: {
  d: string; size?: number; stroke?: number; color?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0 }}>
      <path d={d} />
    </svg>
  );
}

function Avatar({ name, size = 72 }: { name: string; size?: number }) {
  const init = (name || '?').split(' ').map((w: string) => w[0]).slice(0, 2).join('').toUpperCase();
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 360;
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: `linear-gradient(135deg, oklch(0.78 0.18 ${h}), oklch(0.55 0.20 ${(h + 30) % 360}))`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: '#fff', fontWeight: 800, fontSize: size * 0.34,
      boxShadow: `0 0 0 3px ${BG}, 0 0 0 5px ${GREEN}66`,
      flexShrink: 0,
    }}>{init}</div>
  );
}

export default function QRCode() {
  const navigate   = useNavigate();
  const { user }   = useAuthStore();
  const toast      = useToast();
  const [tab, setTab] = useState<'recevoir' | 'scanner'>('recevoir');

  const walletId  = user?.portefeuille?.id ?? '';
  const qrData    = `eyespay:${walletId}`;
  const eyespayId = walletId
    ? `EYE-${walletId.slice(0, 4).toUpperCase()}-${walletId.slice(4, 8).toUpperCase()}`
    : '—';

  function handleCopy() {
    navigator.clipboard.writeText(eyespayId)
      .then(() => toast.success('Identifiant copié !'))
      .catch(() => toast.error('Impossible de copier'));
  }

  function handleShare() {
    const msg = `Envoyez-moi de l'argent sur EyesPay\nID : ${eyespayId}`;
    if (navigator.share) {
      navigator.share({ title: 'Mon QR Code EyesPay', text: msg }).catch(() => {});
    } else {
      navigator.clipboard.writeText(msg).then(() => toast.success('Lien copié !'));
    }
  }

  return (
    <div style={{
      background: BG, minHeight: '100%',
      fontFamily: 'Inter, system-ui, sans-serif', color: '#fff',
      display: 'flex', flexDirection: 'column',
    }}>

      {/* ── En-tête dégradé ── */}
      <div style={{ position: 'relative' }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, height: 180,
          background: `linear-gradient(180deg, ${GREEN_MID} 0%, ${GREEN_DEEP} 100%)`,
          overflow: 'hidden',
        }}>
          {/* topo */}
          <svg width="390" height="180" viewBox="0 0 390 180" style={{ position: 'absolute', inset: 0, opacity: 0.15 }}>
            {[30, 70, 110].map((y) => (
              <ellipse key={y} cx="195" cy={y} rx={300 - y} ry={y * 0.38} fill="none" stroke="#fff" strokeWidth="1" />
            ))}
          </svg>
          <svg width="390" height="40" viewBox="0 0 390 40" style={{ position: 'absolute', bottom: -1, left: 0 }}>
            <path d="M0 40 Q 195 0 390 40 L 390 40 L 0 40 Z" fill={BG} />
          </svg>
        </div>

        {/* Barre top */}
        <div style={{
          position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '56px 22px 0',
        }}>
          <button onClick={() => navigate(-1)} style={{
            width: 40, height: 40, borderRadius: '50%',
            background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', cursor: 'pointer',
          }}>
            <X size={18} strokeWidth={1.5} />
          </button>
          <span style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>Mon QR Code</span>
          <button onClick={handleShare} style={{
            width: 40, height: 40, borderRadius: '50%',
            background: 'rgba(0,0,0,0.30)', border: '1px solid rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#fff', cursor: 'pointer',
          }}>
            <Share2 size={18} strokeWidth={1.5} />
          </button>
        </div>

        <div style={{ height: 26 }} />
      </div>

      {/* ── Tabs ── */}
      <div style={{ padding: '0 22px 20px', display: 'flex', gap: 6 }}>
        {(['recevoir', 'scanner'] as const).map((t) => (
          <button key={t} onClick={() => { setTab(t); if (t === 'scanner') navigate('/scan'); }} style={{
            flex: 1, padding: '10px 0', borderRadius: 14,
            background: tab === t ? `${GREEN}22` : 'rgba(255,255,255,0.04)',
            border: tab === t ? `1px solid ${GREEN}66` : '1px solid rgba(255,255,255,0.08)',
            color: tab === t ? '#fff' : TEXT_SOFT,
            fontSize: 13, fontWeight: 700, cursor: 'pointer',
          }}>
            {t === 'recevoir' ? 'Recevoir' : 'Scanner'}
          </button>
        ))}
      </div>

      {/* ── Profil ── */}
      <div style={{ textAlign: 'center', padding: '0 22px 24px' }}>
        <div style={{ display: 'inline-block', marginBottom: 12 }}>
          <Avatar name={user?.nom ?? 'U'} size={72} />
        </div>
        <p style={{ fontSize: 18, fontWeight: 800, color: '#fff', margin: '0 0 4px' }}>
          {user?.nom ?? '—'}
        </p>
        <p style={{ fontSize: 12, color: TEXT_MUTED, margin: 0 }}>{user?.telephone ?? ''}</p>
      </div>

      {/* ── QR Frame ── */}
      <div style={{ display: 'flex', justifyContent: 'center', padding: '0 22px 20px' }}>
        <div style={{
          position: 'relative', padding: 20, borderRadius: 28,
          background: '#fff',
          boxShadow: `0 0 0 1px rgba(255,255,255,0.10), 0 24px 60px rgba(0,0,0,0.60), 0 0 40px ${GREEN}33`,
        }}>
          {/* Coins colorés */}
          {[
            { top: 8, left: 8, borderTop: `4px solid ${GREEN}`, borderLeft: `4px solid ${GREEN}`, borderRadius: '14px 0 0 0' },
            { top: 8, right: 8, borderTop: `4px solid ${GREEN}`, borderRight: `4px solid ${GREEN}`, borderRadius: '0 14px 0 0' },
            { bottom: 8, left: 8, borderBottom: `4px solid ${GREEN}`, borderLeft: `4px solid ${GREEN}`, borderRadius: '0 0 0 14px' },
            { bottom: 8, right: 8, borderBottom: `4px solid ${GREEN}`, borderRight: `4px solid ${GREEN}`, borderRadius: '0 0 14px 0' },
          ].map((s, i) => (
            <div key={i} style={{ position: 'absolute', width: 24, height: 24, ...s }} />
          ))}

          {walletId ? (
            <div style={{ position: 'relative' }}>
              <QRCodeSVG
                value={qrData}
                size={220}
                bgColor="#ffffff"
                fgColor="#040806"
                level="H"
              />
              {/* Logo central EyesPay */}
              <div style={{
                position: 'absolute', top: '50%', left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 44, height: 44, borderRadius: 12,
                background: `linear-gradient(135deg, ${GREEN}, ${GREEN_MID})`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '3px solid #fff',
                boxShadow: `0 4px 12px ${GREEN}66`,
              }}>
                <Icon d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9 9h.01M15 9h.01M9 15s1 2 3 2 3-2 3-2" size={22} color="#06231a" stroke={2} />
              </div>
            </div>
          ) : (
            <div style={{ width: 220, height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <p style={{ color: '#888', fontSize: 13, textAlign: 'center' }}>
                Connectez-vous pour voir votre QR
              </p>
            </div>
          )}
        </div>
      </div>

      {/* ── Carte identifiant ── */}
      <div style={{
        margin: '0 22px 12px', padding: '14px 16px', borderRadius: 20,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: 11, color: TEXT_MUTED, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.6 }}>
            Identifiant EyesPay
          </span>
          <button onClick={handleCopy} style={{
            display: 'flex', alignItems: 'center', gap: 4,
            fontSize: 11, color: GREEN, fontWeight: 700,
            background: 'none', border: 'none', cursor: 'pointer', padding: 0,
          }}>
            <Copy size={12} strokeWidth={1.5} /> Copier
          </button>
        </div>
        <p style={{ fontSize: 16, fontWeight: 700, color: '#fff', margin: '0 0 4px', letterSpacing: 1.5, fontFamily: 'monospace' }}>
          {eyespayId}
        </p>
        <p style={{ fontSize: 11, color: TEXT_MUTED, margin: 0 }}>
          Partagez cet ID pour recevoir des paiements sans QR
        </p>
      </div>

      {/* ── Actions ── */}
      <div style={{ padding: '0 22px 8px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <button onClick={handleCopy} style={{
          padding: '14px 0', borderRadius: 18,
          background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
          color: '#fff', fontSize: 13, fontWeight: 700,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer',
        }}>
          <Copy size={16} strokeWidth={1.5} /> Copier l'ID
        </button>
        <button onClick={handleShare} style={{
          padding: '14px 0', borderRadius: 18,
          background: `linear-gradient(135deg, ${GREEN}, ${GREEN_MID})`,
          color: '#06231a', fontSize: 13, fontWeight: 800,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer',
          border: 'none', boxShadow: `0 6px 20px ${GREEN}44`,
        }}>
          <Share2 size={16} strokeWidth={1.5} /> Partager
        </button>
      </div>

      {/* ── Note sécurité ── */}
      <div style={{
        margin: '0 22px 16px', padding: '10px 14px', borderRadius: 14,
        background: `${GREEN}0f`, border: `1px solid ${GREEN}22`,
        display: 'flex', alignItems: 'center', gap: 10,
      }}>
        <Icon d="M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 8v4M12 16h.01" size={16} color={GREEN} />
        <p style={{ fontSize: 11, color: TEXT_SOFT, margin: 0, lineHeight: 1.4 }}>
          Ne partagez ce QR qu'avec des personnes de confiance. Chaque scan déclenche un paiement vers votre portefeuille.
        </p>
      </div>

      <BottomNav />
    </div>
  );
}
