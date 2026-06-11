import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../../components/BottomNav';

const lime = '#a3e635';
const ink = '#06231a';
const gold = '#f5d04a';

// ── Types ─────────────────────────────────────────────────────────
interface VendorProfile {
  name: string;
  shopName: string;
  slug: string;
  location: string;
  initials: string;
  serial: string;
  tier: 'Or' | 'Platine' | 'Argent';
  xp: number;
  xpNext: number;
  kycVerified: boolean;
  memberSince: string;
  reputationScore: number;
  ratingScore: number;
  paymentRate: number;
  responseMin: number;
  shopOpen: boolean;
  openSince: string;
  notifCount: number;
}

interface WalletData {
  balance: number;
  pending: number;
  hidden: boolean;
  movements: Movement[];
  methods: WithdrawMethod[];
}

interface Movement {
  id: number;
  date: string;
  label: string;
  amount: number;
  sign: 1 | -1;
  type: 'scan' | 'link' | 'withdraw' | 'fee';
}

interface WithdrawMethod {
  id: number;
  name: string;
  masked: string;
  color: string;
  delay: string;
}

// ── Mock API ──────────────────────────────────────────────────────
function useProfileData() {
  const [profile, setProfile] = useState<VendorProfile | null>(null);
  const [wallet, setWallet] = useState<WalletData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setProfile({
        name: 'Aïcha Diallo', shopName: 'Maison Diallo', slug: 'maison-diallo',
        location: 'Cocody', initials: 'AD', serial: 'EP-2K94-1248',
        tier: 'Or', xp: 2480, xpNext: 3000,
        kycVerified: true, memberSince: '2023',
        reputationScore: 94, ratingScore: 4.8,
        paymentRate: 98, responseMin: 12,
        shopOpen: true, openSince: '03h 24m',
        notifCount: 3,
      });
      setWallet({
        balance: 847250,
        pending: 28000,
        hidden: false,
        methods: [
          { id: 1, name: 'Orange Money', masked: '+225 07 84 ••• 12', color: '#fb923c', delay: 'Instantané · gratuit' },
          { id: 2, name: 'MTN Money',    masked: '+225 05 47 ••• 88', color: '#facc15', delay: 'Instantané · 100 XOF' },
          { id: 3, name: 'NSIA Banque',  masked: 'NSIA •••• 4521',   color: '#60a5fa', delay: '24–48h · gratuit' },
        ],
        movements: [
          { id: 1, date: '9 juin',  label: 'Encaissement · Fatou Soro',  amount: 15000,  sign: 1,  type: 'scan' },
          { id: 2, date: '9 juin',  label: 'Lien #LP-3421',              amount: 42500,  sign: 1,  type: 'link' },
          { id: 3, date: '8 juin',  label: 'Retrait · Orange Money',     amount: 200000, sign: -1, type: 'withdraw' },
          { id: 4, date: '8 juin',  label: 'Frais EyesPay',              amount: 3450,   sign: -1, type: 'fee' },
          { id: 5, date: '7 juin',  label: 'Encaissement · Adjoua K.',   amount: 8500,   sign: 1,  type: 'scan' },
        ],
      });
      setLoading(false);
    }, 380);
    return () => clearTimeout(t);
  }, []);

  return { profile, wallet, loading };
}

function fmt(n: number) {
  return n.toLocaleString('fr-FR');
}

// ── Skeleton ──────────────────────────────────────────────────────
function Skel({ w, h, radius = 8 }: { w: string | number; h: number; radius?: number }) {
  return <div style={{ width: w, height: h, borderRadius: radius, background: 'rgba(255,255,255,0.06)', animation: 'shimmer 1.4s ease-in-out infinite' }} />;
}

// ── Score ring ────────────────────────────────────────────────────
function ScoreRing({ value, max, sub, label, color, size = 64 }: { value: number; max: number; sub: string; label: string; color: string; size?: number }) {
  const stroke = 5;
  const r = (size - stroke) / 2;
  const C = 2 * Math.PI * r;
  const pct = Math.min(1, value / max);
  return (
    <div style={{ padding: '12px 10px', borderRadius: 16, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={stroke} />
          <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
            strokeDasharray={`${C * pct} ${C}`} strokeLinecap="round"
            transform={`rotate(-90 ${size/2} ${size/2})`}
            style={{ filter: `drop-shadow(0 0 5px ${color}77)`, transition: 'stroke-dasharray 0.6s ease' }} />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', fontFamily: 'JetBrains Mono, monospace', lineHeight: 1 }}>{value}</div>
          <div style={{ fontSize: 7, color: 'rgba(255,255,255,0.45)', fontWeight: 700 }}>{sub}</div>
        </div>
      </div>
      <span style={{ fontSize: 8.5, fontWeight: 800, color: 'rgba(255,255,255,0.7)', letterSpacing: 0.3, textTransform: 'uppercase', textAlign: 'center' }}>{label}</span>
    </div>
  );
}

// ── Hex badge ─────────────────────────────────────────────────────
function HexBadge({ unlocked, color, icon, label }: { unlocked: boolean; color: string; icon: React.ReactNode; label: string }) {
  const size = 52;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, width: 62, flexShrink: 0 }}>
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg viewBox="0 0 100 100" width={size} height={size} style={{ filter: unlocked ? `drop-shadow(0 5px 12px ${color}55)` : 'none' }}>
          <defs>
            <linearGradient id={`hg-${label}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={unlocked ? color : '#1f2a25'} />
              <stop offset="1" stopColor={unlocked ? '#0e3a25' : '#0d1411'} />
            </linearGradient>
          </defs>
          <polygon points="50,5 90,28 90,72 50,95 10,72 10,28" fill={`url(#hg-${label})`} stroke={unlocked ? color : 'rgba(255,255,255,0.08)'} strokeWidth="2" />
          <polygon points="50,5 90,28 90,72 50,95 10,72 10,28" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" transform="scale(0.78) translate(14 14)" />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: unlocked ? '#fff' : 'rgba(255,255,255,0.2)' }}>
          {icon}
        </div>
      </div>
      <span style={{ fontSize: 8, fontWeight: 800, letterSpacing: 0.3, textTransform: 'uppercase', color: unlocked ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.3)', textAlign: 'center', lineHeight: 1.2 }}>{label}</span>
    </div>
  );
}

// ── Mini QR ───────────────────────────────────────────────────────
function MiniQR({ size = 44 }: { size?: number }) {
  const cell = size / 7;
  const pattern = [
    [1,1,1,1,1,1,1],
    [1,0,0,0,0,0,1],
    [1,0,1,0,1,0,1],
    [1,0,0,0,0,0,1],
    [1,0,1,0,1,0,1],
    [1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1],
  ];
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {pattern.flatMap((row, r) => row.map((v, c) =>
        v ? <rect key={`${r}-${c}`} x={c * cell} y={r * cell} width={cell - 0.5} height={cell - 0.5} fill="#040806" /> : null
      ))}
    </svg>
  );
}

// ── Withdraw modal ────────────────────────────────────────────────
function WithdrawModal({ balance, methods, onClose }: { balance: number; methods: WithdrawMethod[]; onClose: () => void }) {
  const [amount, setAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState(methods[0]?.id);
  const [step, setStep] = useState<'form' | 'confirm' | 'success'>('form');

  function handleConfirm() {
    if (!amount || Number(amount) <= 0) return;
    setStep('confirm');
  }

  function handleSend() {
    setStep('success');
    setTimeout(onClose, 1800);
  }

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.65)', backdropFilter: 'blur(4px)' }} />
      <div style={{ position: 'relative', background: '#0a1a10', borderRadius: '24px 24px 0 0', padding: '20px 22px', paddingBottom: 'calc(20px + env(safe-area-inset-bottom))', border: '1px solid rgba(255,255,255,0.1)', animation: 'slide-up 0.3s ease' }}>
        <style>{`@keyframes slide-up { from{transform:translateY(100%)} to{transform:translateY(0)} }`}</style>
        <div style={{ width: 36, height: 4, borderRadius: 999, background: 'rgba(255,255,255,0.15)', margin: '0 auto 16px' }} />

        {step === 'form' && (
          <>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginBottom: 16 }}>Retirer des fonds</div>
            <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>Montant</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 16 }}>
              <input
                type="number"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                placeholder="0"
                autoFocus
                style={{ flex: 1, background: 'none', border: 'none', outline: 'none', fontSize: 42, fontWeight: 700, color: '#fff', fontFamily: 'JetBrains Mono, monospace' }}
              />
              <span style={{ fontSize: 16, color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>XOF</span>
            </div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)', fontWeight: 700, marginBottom: 16 }}>Disponible : {fmt(balance)} XOF</div>
            {/* Méthode */}
            <div style={{ fontSize: 11, fontWeight: 700, color: 'rgba(255,255,255,0.45)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>Méthode</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 20 }}>
              {methods.map(m => (
                <button
                  key={m.id}
                  onClick={() => setSelectedMethod(m.id)}
                  style={{ padding: '12px 14px', borderRadius: 14, background: selectedMethod === m.id ? `${m.color}14` : 'rgba(255,255,255,0.04)', border: `1px solid ${selectedMethod === m.id ? `${m.color}44` : 'rgba(255,255,255,0.07)'}`, display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', transition: 'all 0.15s' }}
                >
                  <div style={{ width: 34, height: 34, borderRadius: 10, background: `${m.color}1f`, color: m.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800 }}>{m.name[0]}</div>
                  <div style={{ flex: 1, textAlign: 'left' }}>
                    <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>{m.name}</div>
                    <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>{m.masked}</div>
                  </div>
                  <div style={{ width: 18, height: 18, borderRadius: '50%', border: `2px solid ${selectedMethod === m.id ? m.color : 'rgba(255,255,255,0.2)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {selectedMethod === m.id && <div style={{ width: 10, height: 10, borderRadius: '50%', background: m.color }} />}
                  </div>
                </button>
              ))}
            </div>
            <button onClick={handleConfirm} disabled={!amount || Number(amount) <= 0} style={{ width: '100%', padding: '15px 0', borderRadius: 18, background: amount && Number(amount) > 0 ? `linear-gradient(135deg, ${lime}, #86efac)` : 'rgba(255,255,255,0.06)', color: amount && Number(amount) > 0 ? ink : 'rgba(255,255,255,0.3)', fontWeight: 800, fontSize: 15, border: 'none', cursor: amount ? 'pointer' : 'not-allowed' }}>
              Continuer
            </button>
          </>
        )}

        {step === 'confirm' && (
          <>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginBottom: 20 }}>Confirmer le retrait</div>
            <div style={{ padding: 16, borderRadius: 18, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', fontWeight: 700 }}>Montant</span>
                <span style={{ fontSize: 15, fontWeight: 800, color: '#fff', fontFamily: 'JetBrains Mono, monospace' }}>{fmt(Number(amount))} XOF</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', fontWeight: 700 }}>Vers</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: '#fff' }}>{methods.find(m => m.id === selectedMethod)?.name}</span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setStep('form')} style={{ flex: 1, padding: '14px 0', borderRadius: 16, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)', color: 'rgba(255,255,255,0.7)', fontWeight: 700, fontSize: 14, cursor: 'pointer' }}>Modifier</button>
              <button onClick={handleSend} style={{ flex: 2, padding: '14px 0', borderRadius: 16, background: `linear-gradient(135deg, ${lime}, #86efac)`, color: ink, fontWeight: 800, fontSize: 14, border: 'none', cursor: 'pointer' }}>Confirmer</button>
            </div>
          </>
        )}

        {step === 'success' && (
          <div style={{ padding: '20px 0', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: `${lime}22`, border: `2px solid ${lime}55`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>
            </div>
            <div style={{ fontSize: 16, fontWeight: 800, color: '#fff' }}>Retrait en cours</div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>Fonds envoyés vers {methods.find(m => m.id === selectedMethod)?.name}</div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Section paramètres ────────────────────────────────────────────
function SettingsSection({ kicker, items }: { kicker: string; items: { ic: React.ReactNode; l: string; sub?: string; c: string; action?: () => void }[] }) {
  return (
    <div style={{ padding: '22px 20px 0' }}>
      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8, paddingLeft: 4 }}>{kicker}</div>
      <div style={{ borderRadius: 18, overflow: 'hidden', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
        {items.map((it, i) => (
          <button
            key={it.l}
            onClick={it.action}
            style={{
              width: '100%', padding: '13px 14px',
              borderBottom: i < items.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
              display: 'flex', alignItems: 'center', gap: 12,
              background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left',
            }}
          >
            <div style={{ width: 32, height: 32, borderRadius: 10, background: it.c === '#fff' ? 'rgba(255,255,255,0.06)' : `${it.c}1a`, color: it.c, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{it.ic}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>{it.l}</div>
              {it.sub && <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 600, marginTop: 1 }}>{it.sub}</div>}
            </div>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Page principale ───────────────────────────────────────────────
export default function Profile() {
  const navigate = useNavigate();
  const { profile, wallet, loading } = useProfileData();
  const [tab, setTab] = useState<'portefeuille' | 'profil'>('portefeuille');
  const [balanceHidden, setBalanceHidden] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);

  const xpPct = profile ? (profile.xp / profile.xpNext) * 100 : 0;

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#040806', display: 'flex', flexDirection: 'column' }}>
      <style>{`
        @keyframes shimmer { 0%,100%{opacity:0.5} 50%{opacity:1} }
        @keyframes fade-in { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
        @keyframes spin    { to{transform:rotate(360deg)} }
        input[type=number]::-webkit-inner-spin-button { display: none; }
      `}</style>

      {/* Header */}
      <div style={{ padding: 'calc(env(safe-area-inset-top) + 10px) 20px 0', display: 'flex', alignItems: 'center', gap: 14, flexShrink: 0 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 17, fontWeight: 800, color: '#fff' }}>Compte</div>
        </div>
        <button style={{ width: 38, height: 38, borderRadius: 12, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" /></svg>
          {profile && profile.notifCount > 0 && <span style={{ position: 'absolute', top: 6, right: 6, width: 8, height: 8, borderRadius: '50%', background: lime, border: '1.5px solid #040806' }} />}
        </button>
      </div>

      {/* Tabs portefeuille / profil */}
      <div style={{ display: 'flex', padding: '10px 20px 0', gap: 4, flexShrink: 0 }}>
        {([['portefeuille', 'Portefeuille'], ['profil', 'Profil']] as const).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            style={{
              flex: 1, padding: '9px 4px', borderRadius: 12, cursor: 'pointer',
              background: tab === id ? `${lime}18` : 'rgba(255,255,255,0.04)',
              border: `1px solid ${tab === id ? `${lime}44` : 'rgba(255,255,255,0.07)'}`,
              color: tab === id ? lime : 'rgba(255,255,255,0.55)',
              fontSize: 13, fontWeight: 800,
              transition: 'all 0.2s',
            }}
          >{label}</button>
        ))}
      </div>

      {/* Scroll content */}
      <div style={{ flex: 1, overflowY: 'auto', marginTop: 12, paddingBottom: 80 }}>

        {/* ══════════════ PORTEFEUILLE ══════════════ */}
        {tab === 'portefeuille' && (
          <div style={{ animation: 'fade-in 0.3s ease' }}>
            {loading ? (
              <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                <Skel w="100%" h={200} radius={22} />
                <Skel w="100%" h={140} radius={18} />
              </div>
            ) : (
              <>
                {/* Hero balance */}
                <div style={{ padding: '0 20px' }}>
                  <div style={{
                    padding: 18, borderRadius: 24, position: 'relative', overflow: 'hidden',
                    background: 'linear-gradient(180deg, #0e3a22 0%, #081f14 100%)',
                    border: `1px solid ${lime}22`,
                  }}>
                    <div style={{ position: 'absolute', top: -40, right: -30, width: 180, height: 180, borderRadius: '50%', background: `radial-gradient(circle, ${lime}44 0%, transparent 70%)` }} />
                    {/* Topo lines */}
                    <svg width="360" height="150" viewBox="0 0 360 150" style={{ position: 'absolute', top: 0, left: 0, opacity: 0.15, pointerEvents: 'none' }}>
                      {[...Array(4)].map((_, i) => {
                        const y = 30 + i * 35;
                        const pts = [...Array(7)].map((_, j) => [j * 65, y + Math.sin((i + j) * 0.8) * 12] as [number, number]);
                        const d = pts.map(([x, py], idx) => `${idx === 0 ? 'M' : 'L'}${x},${py}`).join(' ');
                        return <path key={i} d={d} fill="none" stroke="#fff" strokeWidth="1" />;
                      })}
                    </svg>

                    <div style={{ position: 'relative' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: 1 }}>Solde disponible</span>
                        <button onClick={() => setBalanceHidden(h => !h)} style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.45)', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            {balanceHidden ? <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></> : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>}
                          </svg>
                          {balanceHidden ? 'Afficher' : 'Masquer'}
                        </button>
                      </div>

                      <div style={{ marginTop: 8, fontFamily: 'JetBrains Mono, monospace', fontSize: 40, fontWeight: 700, color: '#fff', letterSpacing: -1.5, display: 'flex', alignItems: 'baseline', gap: 8 }}>
                        <span>{balanceHidden ? '•••••••' : fmt(wallet!.balance)}</span>
                        {!balanceHidden && <span style={{ fontSize: 14, fontFamily: 'Inter, sans-serif', color: 'rgba(255,255,255,0.45)', fontWeight: 600 }}>XOF</span>}
                      </div>
                      <div style={{ marginTop: 4, fontSize: 11, color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>
                        + {fmt(wallet!.pending)} XOF en attente · libère sous 24h
                      </div>

                      {/* CTA retrait + encaisser */}
                      <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
                        <button
                          onClick={() => setShowWithdraw(true)}
                          style={{ flex: 1.4, padding: '12px 14px', borderRadius: 16, background: `linear-gradient(135deg, ${lime}, #86efac)`, color: ink, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: 13, fontWeight: 800, border: 'none', cursor: 'pointer', boxShadow: `0 8px 20px ${lime}44` }}
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg>
                          Retirer
                        </button>
                        <button
                          onClick={() => navigate('/collect')}
                          style={{ flex: 1, padding: '12px 14px', borderRadius: 16, background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 13, fontWeight: 700, cursor: 'pointer' }}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>
                          Encaisser
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Méthodes de retrait */}
                <div style={{ padding: '22px 20px 0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
                    <div>
                      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8 }}>Retirer vers</div>
                      <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', marginTop: 2 }}>Mes méthodes</div>
                    </div>
                    <span style={{ fontSize: 11, color: lime, fontWeight: 700, cursor: 'pointer' }}>Gérer →</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {wallet!.methods.map(m => (
                      <button
                        key={m.id}
                        onClick={() => setShowWithdraw(true)}
                        style={{ padding: 14, borderRadius: 16, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', textAlign: 'left' }}
                      >
                        <div style={{ width: 40, height: 40, borderRadius: 12, background: `${m.color}1f`, color: m.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, flexShrink: 0 }}>{m.name[0]}</div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>{m.name}</div>
                          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 600, marginTop: 1 }}>{m.masked}</div>
                        </div>
                        <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 700 }}>{m.delay}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mouvements */}
                <div style={{ padding: '22px 20px 0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
                    <div>
                      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8 }}>Mouvements</div>
                      <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', marginTop: 2 }}>Cette semaine</div>
                    </div>
                    <span style={{ fontSize: 11, color: lime, fontWeight: 700, cursor: 'pointer' }}>Tout →</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {wallet!.movements.map((m, i) => {
                      const typeColor = m.type === 'scan' || m.type === 'link' ? lime : m.type === 'withdraw' ? '#fb7185' : 'rgba(255,255,255,0.4)';
                      const typeIcon = m.type === 'scan'
                        ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M4 17v2a1 1 0 0 0 1 1h2M17 20h2a1 1 0 0 0 1-1v-2M3 12h18" /></svg>
                        : m.type === 'link'
                        ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" /></svg>
                        : m.type === 'withdraw'
                        ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7" /></svg>
                        : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>;

                      return (
                        <div key={m.id} style={{ padding: '11px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', gap: 10, animation: `fade-in 0.3s ease ${i * 0.05}s both` }}>
                          <div style={{ width: 32, height: 32, borderRadius: 10, background: `${typeColor}1a`, color: typeColor, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{typeIcon}</div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 12, fontWeight: 700, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.label}</div>
                            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 600, marginTop: 1 }}>{m.date}</div>
                          </div>
                          <div style={{ fontSize: 13, fontWeight: 800, fontFamily: 'JetBrains Mono, monospace', color: m.sign > 0 ? lime : '#fff' }}>
                            {m.sign > 0 ? '+' : '−'}{fmt(m.amount)}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* ══════════════ PROFIL ══════════════ */}
        {tab === 'profil' && (
          <div style={{ animation: 'fade-in 0.3s ease' }}>
            {loading ? (
              <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
                <Skel w="100%" h={240} radius={24} />
                <Skel w="100%" h={120} radius={18} />
                <Skel w="100%" h={180} radius={18} />
              </div>
            ) : profile && (
              <>
                {/* ── Pro Pass card ── */}
                <div style={{ padding: '0 18px' }}>
                  <div style={{ position: 'relative', borderRadius: 26, overflow: 'hidden', padding: 18, background: '#06120c', border: '1px solid rgba(255,255,255,0.10)', boxShadow: '0 30px 60px rgba(0,0,0,0.6)' }}>
                    {/* Holographic foil */}
                    <div style={{ position: 'absolute', inset: 0, background: 'conic-gradient(from 200deg at 30% 20%, #a3e635 0deg, #4ade80 60deg, #34d399 120deg, #f5d04a 200deg, #fb923c 260deg, #a3e635 360deg)', opacity: 0.20, filter: 'blur(2px)' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(120% 80% at 80% 100%, transparent 0%, rgba(4,8,6,0.85) 70%)' }} />
                    <div style={{ position: 'absolute', inset: 0, opacity: 0.10, background: 'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px) 0 0 / 100% 18px' }} />
                    <div style={{ position: 'absolute', top: -20, right: -40, width: 200, height: 220, borderRadius: '50%', background: `radial-gradient(circle, ${lime}55 0%, transparent 65%)`, filter: 'blur(8px)' }} />

                    {/* Tier chip + serial */}
                    <div style={{ position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 10px 5px 6px', borderRadius: 999, background: `linear-gradient(135deg, ${gold}, #c8941a)`, color: '#1a1308', fontSize: 9, fontWeight: 900, letterSpacing: 0.8, textTransform: 'uppercase', boxShadow: `0 8px 18px ${gold}55` }}>
                        <span style={{ width: 18, height: 18, borderRadius: '50%', background: '#fff8d6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="#1a1308"><path d="M5 18h14l2-10-5 4-4-7-4 7-5-4z" /></svg>
                        </span>
                        Vendeur Pro · {profile.tier}
                      </div>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: 'rgba(255,255,255,0.35)', letterSpacing: 0.5 }}>{profile.serial}</span>
                    </div>

                    {/* Avatar + identity */}
                    <div style={{ position: 'relative', marginTop: 16, display: 'flex', alignItems: 'center', gap: 14 }}>
                      <div style={{ position: 'relative', width: 76, height: 76 }}>
                        <div style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: 'conic-gradient(from 90deg, #a3e635, #4ade80, #f5d04a, #fb923c, #a3e635)', padding: 2.5 }}>
                          <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: '#06120c', padding: 3 }}>
                            <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: `linear-gradient(135deg, ${lime}, #86efac)`, color: ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 800 }}>{profile.initials}</div>
                          </div>
                        </div>
                        <span style={{ position: 'absolute', bottom: -2, right: -2, width: 22, height: 22, borderRadius: '50%', background: lime, color: ink, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '3px solid #06120c', boxShadow: `0 4px 10px ${lime}77` }}>
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg>
                        </span>
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.35)', letterSpacing: 1.5, textTransform: 'uppercase' }}>Identité vendeur</div>
                        <div style={{ fontSize: 20, fontWeight: 800, color: '#fff', letterSpacing: -0.5, marginTop: 2 }}>{profile.name}</div>
                        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', fontWeight: 600, marginTop: 2 }}>{profile.shopName} · {profile.location}</div>
                        <div style={{ marginTop: 8, display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                          {profile.kycVerified && (
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, padding: '3px 8px', borderRadius: 999, background: `${lime}1a`, border: `1px solid ${lime}44`, color: lime, fontSize: 8, fontWeight: 800, textTransform: 'uppercase' }}>
                              <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 12 2 2 4-4M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" /></svg>
                              KYC vérifié
                            </span>
                          )}
                          <span style={{ padding: '3px 8px', borderRadius: 999, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)', color: 'rgba(255,255,255,0.7)', fontSize: 8, fontWeight: 800, textTransform: 'uppercase' }}>Depuis {profile.memberSince}</span>
                        </div>
                      </div>
                    </div>

                    {/* XP bar */}
                    <div style={{ position: 'relative', marginTop: 18 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
                        <span style={{ fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.45)', letterSpacing: 0.8, textTransform: 'uppercase' }}>{profile.xp} XP</span>
                        <span style={{ fontSize: 9, fontWeight: 800, color: gold, fontFamily: 'JetBrains Mono, monospace' }}>{profile.xpNext - profile.xp} → Platine</span>
                      </div>
                      <div style={{ height: 7, borderRadius: 999, overflow: 'hidden', background: 'rgba(255,255,255,0.06)' }}>
                        <div style={{ height: '100%', width: `${xpPct}%`, background: `linear-gradient(90deg, ${gold}, ${lime})`, borderRadius: 999, boxShadow: `0 0 12px ${gold}66`, transition: 'width 0.8s ease' }} />
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 3 }}>
                        <span style={{ fontSize: 8, color: 'rgba(255,255,255,0.35)', fontWeight: 700 }}>Or</span>
                        <span style={{ fontSize: 8, color: 'rgba(255,255,255,0.35)', fontWeight: 700 }}>Platine</span>
                      </div>
                    </div>

                    {/* QR + handle */}
                    <div style={{ position: 'relative', marginTop: 16, paddingTop: 14, borderTop: '1px dashed rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ padding: 4, background: '#fff', borderRadius: 8, boxShadow: '0 4px 12px rgba(0,0,0,0.4)' }}>
                        <MiniQR size={40} />
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.4)', letterSpacing: 0.6, textTransform: 'uppercase' }}>Lien boutique</div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: '#fff', fontFamily: 'JetBrains Mono, monospace', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>eyespay.me/{profile.slug}</div>
                      </div>
                      <div style={{ padding: '6px 12px', borderRadius: 999, background: lime, color: ink, fontSize: 10, fontWeight: 800, cursor: 'pointer', flexShrink: 0 }}>Partager</div>
                    </div>
                  </div>
                </div>

                {/* ── Score de réputation ── */}
                <div style={{ padding: '20px 20px 0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
                    <div>
                      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8 }}>Score de réputation</div>
                      <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', marginTop: 2 }}>Excellent · <span style={{ color: lime, fontFamily: 'JetBrains Mono, monospace' }}>{profile.reputationScore}/100</span></div>
                    </div>
                    <span style={{ fontSize: 11, color: lime, fontWeight: 700 }}>Détails →</span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
                    <ScoreRing value={profile.ratingScore} max={5} sub="/ 5" label="Note client" color={gold} />
                    <ScoreRing value={profile.paymentRate} max={100} sub="%" label="Taux paiement" color={lime} />
                    <ScoreRing value={profile.responseMin} max={60} sub="min" label="Délai réponse" color="#60a5fa" />
                  </div>
                </div>

                {/* ── Accomplissements ── */}
                <div style={{ padding: '20px 0 0' }}>
                  <div style={{ padding: '0 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 10 }}>
                    <div>
                      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8 }}>Accomplissements</div>
                      <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', marginTop: 2 }}>5 sur 12 débloqués</div>
                    </div>
                    <span style={{ fontSize: 11, color: lime, fontWeight: 700, paddingRight: 20 }}>Tout →</span>
                  </div>
                  <div style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '4px 20px 10px' }}>
                    {[
                      { l: '1ère vente',  c: lime,       u: true,  ic: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 9.2 9.2 2 12l7.2 2.8L12 22l2.8-7.2L22 12l-7.2-2.8z" /></svg> },
                      { l: '100 ventes',  c: gold,       u: true,  ic: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M5 18h14l2-10-5 4-4-7-4 7-5-4z" /></svg> },
                      { l: '4,8 étoiles', c: '#facc15',  u: true,  ic: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.6 6 6.4.5-4.9 4.2 1.5 6.3L12 16.8 6.4 20l1.5-6.3L3 9.5 9.4 9z" /></svg> },
                      { l: '30j actif',   c: '#60a5fa',  u: true,  ic: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18v15H3zM3 10h18M8 3v5M16 3v5"/></svg> },
                      { l: 'Pro Or',      c: gold,       u: true,  ic: <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3 6 6 1-4.5 4.5L18 20l-6-3-6 3 1.5-6.5L3 9l6-1z" /></svg> },
                      { l: '500 ventes',  c: '#a78bfa',  u: false, ic: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M8 12l2.5 2.5L16 9"/></svg> },
                      { l: 'Top quartier', c: '#fb923c', u: false, ic: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-8 8-13a8 8 0 1 0-16 0c0 5 8 13 8 13z"/></svg> },
                    ].map((b, i) => <HexBadge key={i} unlocked={b.u} color={b.c} icon={b.ic} label={b.l} />)}
                  </div>
                </div>

                {/* ── Bento accès rapides ── */}
                <div style={{ padding: '20px 20px 0' }}>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>Accès rapide</div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gridTemplateRows: 'auto auto', gap: 10 }}>
                    {/* Boutique status — tall */}
                    <div style={{ gridRow: 'span 2', padding: 14, borderRadius: 20, position: 'relative', overflow: 'hidden', background: `linear-gradient(135deg, ${lime}1a, ${lime}06)`, border: `1px solid ${lime}33` }}>
                      <div style={{ position: 'absolute', top: -20, right: -20, width: 100, height: 100, borderRadius: '50%', background: `radial-gradient(circle, ${lime}44 0%, transparent 70%)` }} />
                      <div style={{ position: 'relative' }}>
                        <div style={{ width: 34, height: 34, borderRadius: 11, background: `linear-gradient(135deg, ${lime}, #86efac)`, color: ink, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 10 }}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8l1.6-4h14.8L21 8M3 8h18v3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V8zM5 11v9h14v-9" /></svg>
                        </div>
                        <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Boutique {profile.shopOpen ? 'ouverte' : 'fermée'}</div>
                        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', fontWeight: 600, marginTop: 2, lineHeight: 1.4 }}>Tu reçois les paiements et commandes</div>
                        <div style={{ marginTop: 12, display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 10px 4px 6px', borderRadius: 999, background: lime, color: ink }}>
                          <span style={{ width: 7, height: 7, borderRadius: 999, background: ink, boxShadow: `0 0 0 3px ${lime}`, display: 'inline-block' }} />
                          <span style={{ fontSize: 9, fontWeight: 800, letterSpacing: 0.5, textTransform: 'uppercase' }}>En ligne</span>
                        </div>
                        <div style={{ marginTop: 12, fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: 'rgba(255,255,255,0.35)' }}>Ouvert depuis {profile.openSince}</div>
                      </div>
                    </div>
                    {/* Notifs */}
                    <div style={{ padding: 14, borderRadius: 20, background: 'rgba(96,165,250,0.08)', border: '1px solid rgba(96,165,250,0.22)' }}>
                      <div style={{ width: 28, height: 28, borderRadius: 9, background: 'rgba(96,165,250,0.18)', color: '#60a5fa', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 7 }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" /></svg>
                      </div>
                      <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>Notifs</div>
                      <div style={{ fontSize: 9, color: 'rgba(96,165,250,0.85)', fontWeight: 700, marginTop: 1 }}>{profile.notifCount} nouvelles</div>
                    </div>
                    {/* Parrainage */}
                    <div style={{ padding: 14, borderRadius: 20, background: `linear-gradient(135deg, ${gold}14, ${gold}06)`, border: `1px solid ${gold}33` }}>
                      <div style={{ width: 28, height: 28, borderRadius: 9, background: `${gold}24`, color: gold, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 7 }}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13" /></svg>
                      </div>
                      <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>Parrainer</div>
                      <div style={{ fontSize: 9, color: gold, fontWeight: 700, marginTop: 1 }}>+5 000 / amis</div>
                    </div>
                  </div>
                </div>

                {/* ── Paramètres ── */}
                <SettingsSection kicker="Compte" items={[
                  { ic: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>, l: 'Informations personnelles', sub: 'Nom, téléphone, email', c: '#fff' },
                  { ic: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8l1.6-4h14.8L21 8M3 8h18v3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V8z"/></svg>, l: 'Ma boutique', sub: 'Nom, logo, couverture', c: lime, action: () => navigate('/catalogue') },
                  { ic: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>, l: 'Méthodes de retrait', sub: '3 méthodes configurées', c: '#60a5fa', action: () => setShowWithdraw(true) },
                ]} />

                <SettingsSection kicker="Sécurité" items={[
                  { ic: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>, l: 'Code PIN & Face ID', sub: 'Verrouillage app actif', c: lime },
                  { ic: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, l: 'Authentification à 2 facteurs', sub: 'SMS · activé', c: lime },
                  { ic: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/></svg>, l: 'Appareils connectés', sub: '2 appareils actifs', c: '#fff' },
                ]} />

                {/* ── Changer de dashboard ── */}
                <div style={{ padding: '22px 20px 0' }}>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8, paddingLeft: 4 }}>Vue dashboard</div>
                  <div style={{
                    borderRadius: 16, overflow: 'hidden',
                    border: '1px solid rgba(255,255,255,0.07)',
                  }}>
                    {/* Option Aurora Pro (actuelle) */}
                    <div
                      onClick={() => navigate('/splash')}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 12,
                        padding: '14px 14px',
                        background: window.location.pathname !== '/dashboard-simple'
                          ? `${lime}12` : 'rgba(255,255,255,0.03)',
                        borderBottom: '1px solid rgba(255,255,255,0.06)',
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{
                        width: 38, height: 38, borderRadius: 11, flexShrink: 0,
                        background: `linear-gradient(140deg, #1f5b3b, #06241a)`,
                        border: window.location.pathname !== '/dashboard-simple' ? `1.5px solid ${lime}66` : '1.5px solid transparent',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>
                        </svg>
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>Aurora Pro</div>
                        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 600, marginTop: 1 }}>Vue complète · stats, courbes, actions</div>
                      </div>
                      {window.location.pathname !== '/dashboard-simple' && (
                        <div style={{ width: 8, height: 8, borderRadius: 999, background: lime, boxShadow: `0 0 8px ${lime}` }} />
                      )}
                    </div>
                    {/* Option Cash Drawer */}
                    <div
                      onClick={() => navigate('/splash-simple')}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 12,
                        padding: '14px 14px',
                        background: window.location.pathname === '/dashboard-simple'
                          ? `${lime}12` : 'rgba(255,255,255,0.03)',
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{
                        width: 38, height: 38, borderRadius: 11, flexShrink: 0,
                        background: 'rgba(255,255,255,0.04)',
                        border: window.location.pathname === '/dashboard-simple' ? `1.5px solid ${lime}66` : '1.5px solid transparent',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 5v14M19 12l-7 7-7-7"/>
                        </svg>
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 700, color: '#fff' }}>Cash Drawer</div>
                        <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 600, marginTop: 1 }}>Vue simplifiée · caisse, solde, ventes</div>
                      </div>
                      {window.location.pathname === '/dashboard-simple' && (
                        <div style={{ width: 8, height: 8, borderRadius: 999, background: lime, boxShadow: `0 0 8px ${lime}` }} />
                      )}
                    </div>
                  </div>
                </div>

                <SettingsSection kicker="Préférences" items={[
                  { ic: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/></svg>, l: 'Notifications', sub: 'Push, email, SMS', c: '#fff' },
                  { ic: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>, l: 'Confidentialité', sub: 'Visibilité boutique, données', c: '#fff' },
                  { ic: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>, l: 'Langue & région', sub: 'Français · XOF', c: '#fff' },
                ]} />

                {/* Logout */}
                <div style={{ padding: '22px 20px 0' }}>
                  <button style={{ width: '100%', padding: '14px 14px', borderRadius: 16, background: 'rgba(251,113,133,0.08)', border: '1px solid rgba(251,113,133,0.22)', color: '#fb7185', fontSize: 13, fontWeight: 800, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" /></svg>
                    Déconnexion
                  </button>
                  <div style={{ marginTop: 14, textAlign: 'center', fontSize: 9, color: 'rgba(255,255,255,0.2)', fontWeight: 700, fontFamily: 'JetBrains Mono, monospace', letterSpacing: 0.5 }}>EYESPAY PRO · v2.4.0 · Build 1248</div>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {/* Withdraw modal */}
      {showWithdraw && wallet && (
        <WithdrawModal
          balance={wallet.balance}
          methods={wallet.methods}
          onClose={() => setShowWithdraw(false)}
        />
      )}

      <BottomNav />
    </div>
  );
}
