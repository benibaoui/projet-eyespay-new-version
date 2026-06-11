import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, QrCode } from 'lucide-react';
import BottomNav from '../../components/BottomNav';

const lime = '#a3e635';
const ink = '#06231a';

// ── Types ──────────────────────────────────────────────────────────
interface Transaction {
  id: number;
  name: string;
  method: string;
  amount: number;
  pending: boolean;
  type: 'scan' | 'link' | 'pending';
  time: string;
}

// ── Mock API — remplacer par fetch() réel ──────────────────────────
function useDashboardData() {
  const [revenue, setRevenue] = useState<number | null>(null);
  const [balance, setBalance] = useState<number | null>(null);
  const [pending, setPending] = useState<number | null>(null);
  const [rating, setRating] = useState<number | null>(null);
  const [salesCount, setSalesCount] = useState<number | null>(null);
  const [sparkData, setSparkData] = useState<number[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [shopName, setShopName] = useState('');
  const [vendorInitial, setVendorInitial] = useState('');
  const [vendorName, setVendorName] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simuler appel API — remplacer par fetch('/api/vendor/dashboard')
    const timer = setTimeout(() => {
      setRevenue(142850);
      setBalance(847250);
      setPending(28000);
      setRating(4.8);
      setSalesCount(23);
      setSparkData([42, 38, 55, 48, 60, 72, 84]);
      setShopName('Maison Diallo');
      setVendorName('Aïcha');
      setVendorInitial('A');
      setTransactions([
        { id: 1, name: 'Fatou Soro',    method: 'Scan QR · il y a 5 min', amount: 15000, pending: false, type: 'scan', time: '5 min' },
        { id: 2, name: 'Lien #LP-3421', method: 'Payé · 11:23',           amount: 42500, pending: false, type: 'link', time: '11:23' },
        { id: 3, name: 'Adjoua K.',     method: 'Scan QR · 10:58',        amount:  8500, pending: false, type: 'scan', time: '10:58' },
        { id: 4, name: 'Lien #LP-3420', method: 'En attente · 10:45',     amount: 28000, pending: true,  type: 'pending', time: '10:45' },
        { id: 5, name: 'Kouamé B.',     method: 'Scan QR · 09:34',        amount: 12000, pending: false, type: 'scan', time: '09:34' },
      ]);
      setLoading(false);
    }, 420);
    return () => clearTimeout(timer);
  }, []);

  return { revenue, balance, pending, rating, salesCount, sparkData, transactions, shopName, vendorName, vendorInitial, loading };
}

// ── Sparkline ─────────────────────────────────────────────────────
function Spark({ data }: { data: number[] }) {
  const W = 400; const H = 52;
  if (data.length < 2) return null;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const step = W / (data.length - 1);
  const pts = data.map((v, i) => [i * step, H - ((v - min) / range) * (H * 0.8) - H * 0.1] as [number, number]);
  const d = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  return (
    <svg width="100%" height={H} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ display: 'block' }}>
      <defs>
        <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={lime} stopOpacity="0.22" />
          <stop offset="100%" stopColor={lime} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${d} L${pts[pts.length-1][0]},${H} L0,${H} Z`} fill="url(#sg)" />
      <path d={d} fill="none" stroke={lime} strokeWidth="2.5" strokeLinecap="round"
        style={{ filter: `drop-shadow(0 0 4px ${lime}88)` }} />
      <circle cx={pts[pts.length-1][0]} cy={pts[pts.length-1][1]} r="5" fill={lime}
        style={{ filter: `drop-shadow(0 0 6px ${lime})` }} />
    </svg>
  );
}

// ── Skeleton bloc ─────────────────────────────────────────────────
function Skel({ w, h, radius = 8 }: { w: string | number; h: number; radius?: number }) {
  return (
    <div style={{
      width: w, height: h, borderRadius: radius,
      background: 'rgba(255,255,255,0.06)',
      animation: 'shimmer 1.4s ease-in-out infinite',
    }} />
  );
}

// ── Icône type transaction ─────────────────────────────────────────
function TxIcon({ type, pending }: { type: string; pending: boolean }) {
  const color = pending ? '#f5d04a' : lime;
  const bg = pending ? 'rgba(245,208,74,0.12)' : `${lime}15`;
  const border = pending ? 'rgba(245,208,74,0.3)' : `${lime}44`;

  let svg;
  if (type === 'scan') svg = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M4 17v2a1 1 0 0 0 1 1h2M17 20h2a1 1 0 0 0 1-1v-2M3 12h18" />
    </svg>
  );
  else if (type === 'link') svg = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
  else svg = (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><path d="M12 8v4l2 2" />
    </svg>
  );

  return (
    <div style={{
      width: 36, height: 36, borderRadius: 11, flexShrink: 0,
      background: bg, border: `1px solid ${border}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>{svg}</div>
  );
}

function fmt(n: number) {
  return n.toLocaleString('fr-FR');
}

// ── Composant principal ────────────────────────────────────────────
export default function Dashboard() {
  const navigate = useNavigate();
  const { revenue, balance, pending, rating, salesCount, sparkData, transactions, shopName, vendorName, vendorInitial, loading } = useDashboardData();
  const [balanceHidden, setBalanceHidden] = useState(false);
  const [notifCount] = useState(3);

  return (
    <div className="page" style={{ background: '#040806', display: 'block', overflowY: 'auto', minHeight: '100dvh', minHeight: '-webkit-fill-available' as any, paddingBottom: 'calc(110px + env(safe-area-inset-bottom))' }}>
      <style>{`
        @keyframes shimmer { 0%,100%{opacity:0.5} 50%{opacity:1} }
        @keyframes fade-in { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      {/* ── Hero ────────────────────────────────────────────────── */}
      <div style={{
        position: 'relative', paddingBottom: 22, overflow: 'hidden',
        background: 'linear-gradient(180deg, #0e3a22 0%, #081f14 65%, #040806 100%)',
      }}>
        {/* Topo lines */}
        <svg width="100%" height="340" viewBox="0 0 402 340"
          style={{ position: 'absolute', top: 0, left: 0, opacity: 0.22, pointerEvents: 'none' }}>
          {[...Array(9)].map((_, i) => {
            const y = 40 + i * 36;
            const pts = Array.from({ length: 8 }, (_, j) =>
              `${j === 0 ? `M0,${y + Math.sin(i * 0.7) * 16}` : `L${j * 60},${y + Math.sin((i + j) * 0.7) * 16}`}`
            );
            return <path key={i} d={pts.join(' ')} fill="none" stroke="#fff" strokeWidth="1" />;
          })}
        </svg>
        {/* Glow */}
        <div style={{
          position: 'absolute', top: -100, right: -60, width: 280, height: 280,
          borderRadius: '50%', background: `radial-gradient(circle, ${lime}55 0%, transparent 70%)`,
          filter: 'blur(10px)', pointerEvents: 'none',
        }} />

        {/* Top bar */}
        <div style={{ position: 'relative', padding: 'calc(env(safe-area-inset-top) + 10px) 22px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 38, height: 38, borderRadius: '50%',
              background: `linear-gradient(135deg, ${lime}, #86efac)`,
              color: ink, fontWeight: 800, fontSize: 15,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: `0 4px 12px ${lime}55`,
            }}>
              {loading ? '·' : vendorInitial}
            </div>
            <div>
              <div style={{ fontSize: 10, fontWeight: 600, color: 'rgba(255,255,255,0.45)', lineHeight: 1 }}>Bonjour 👋</div>
              <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', marginTop: 2 }}>
                {loading ? <Skel w={72} h={14} /> : vendorName}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button style={{
              width: 38, height: 38, borderRadius: '50%',
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', position: 'relative',
            }}>
              <Bell size={16} color="rgba(255,255,255,0.7)" strokeWidth={1.5} />
              {notifCount > 0 && (
                <span style={{
                  position: 'absolute', top: 6, right: 6, width: 8, height: 8,
                  borderRadius: '50%', background: lime, border: '1.5px solid #040806',
                }} />
              )}
            </button>
            <button onClick={() => navigate('/shop')} style={{
              width: 38, height: 38, borderRadius: '50%',
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
            }}>
              <QrCode size={16} color={lime} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Revenue bloc */}
        <div style={{ position: 'relative', padding: '16px 22px 0', animation: loading ? 'none' : 'fade-in 0.4s ease' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: 1 }}>
            CA aujourd'hui · {new Date().toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })}
          </div>

          {loading ? (
            <div style={{ marginTop: 8 }}><Skel w={200} h={46} radius={10} /></div>
          ) : (
            <div style={{
              marginTop: 6, fontFamily: 'JetBrains Mono, monospace',
              fontSize: 44, fontWeight: 700, color: '#fff', letterSpacing: -1.5,
              display: 'flex', alignItems: 'baseline', gap: 8,
            }}>
              <span>{fmt(revenue!)}</span>
              <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif', fontWeight: 600 }}>XOF</span>
            </div>
          )}

          {loading ? (
            <div style={{ marginTop: 6 }}><Skel w={160} h={22} radius={999} /></div>
          ) : (
            <div style={{ marginTop: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{
                fontSize: 12, fontWeight: 800, color: lime,
                background: `${lime}1a`, padding: '3px 10px', borderRadius: 999,
                display: 'inline-flex', alignItems: 'center', gap: 3,
              }}>↗ +15,2%</span>
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', fontWeight: 600 }}>
                vs hier · {salesCount} ventes
              </span>
            </div>
          )}

          {/* Sparkline semaine */}
          <div style={{ marginTop: 12 }}>
            {loading ? (
              <Skel w="100%" h={44} radius={6} />
            ) : (
              <>
                <Spark data={sparkData} />
                <div style={{ marginTop: 4, display: 'flex', justifyContent: 'space-between', fontSize: 10, color: 'rgba(255,255,255,0.35)', fontWeight: 700 }}>
                  {['L','M','M','J','V','S','D'].map((d, i) => <span key={i}>{d}</span>)}
                </div>
              </>
            )}
          </div>

          {/* KPI strip */}
          <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
            {[
              { l: 'Solde',      v: balance,  c: '#fff',   fmt: true },
              { l: 'En attente', v: pending,  c: '#f5d04a', fmt: true },
              { l: 'Note',       v: rating,   c: lime,     fmt: false, suffix: ' ★' },
            ].map((k, i) => (
              <div key={i} style={{
                padding: '10px 12px', borderRadius: 14,
                background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)',
                backdropFilter: 'blur(8px)',
              }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: 0.6 }}>{k.l}</div>
                {loading ? (
                  <div style={{ marginTop: 4 }}><Skel w="80%" h={16} radius={4} /></div>
                ) : (
                  <div style={{ fontSize: 14, fontWeight: 800, color: k.c, marginTop: 3, fontFamily: 'JetBrains Mono, monospace' }}>
                    {i === 0 && balanceHidden ? '••••••' : k.fmt ? fmt(k.v!) : k.v}{k.suffix ?? ''}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Masquer solde */}
          <button
            onClick={() => setBalanceHidden(h => !h)}
            style={{ marginTop: 6, background: 'none', border: 'none', cursor: 'pointer', fontSize: 9, fontWeight: 700, color: 'rgba(255,255,255,0.35)', letterSpacing: 0.4, display: 'flex', alignItems: 'center', gap: 4 }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {balanceHidden
                ? <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></>
                : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>
              }
            </svg>
            {balanceHidden ? 'Afficher le solde' : 'Masquer le solde'}
          </button>

          {/* Dual CTA */}
          <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
            <button
              onClick={() => navigate('/collect')}
              style={{
                flex: 1.4, padding: '14px 16px', borderRadius: 18,
                background: `linear-gradient(135deg, ${lime}, #86efac)`,
                color: ink, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                boxShadow: `0 10px 26px ${lime}55, inset 0 1px 0 rgba(255,255,255,0.45)`,
                border: 'none', cursor: 'pointer',
              }}
            >
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: 10, fontWeight: 800, opacity: 0.65, textTransform: 'uppercase', letterSpacing: 0.6 }}>Encaisser</div>
                <div style={{ fontSize: 15, fontWeight: 800, marginTop: 1 }}>Scanner le client</div>
              </div>
              <div style={{ width: 38, height: 38, borderRadius: 12, background: 'rgba(6,35,26,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M4 17v2a1 1 0 0 0 1 1h2M17 20h2a1 1 0 0 0 1-1v-2M3 12h18" />
                </svg>
              </div>
            </button>
            <button
              onClick={() => navigate('/create-link')}
              style={{
                flex: 1, padding: '14px 16px', borderRadius: 18,
                background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)',
                color: '#fff', textAlign: 'left', cursor: 'pointer',
              }}
            >
              <div style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: 0.6 }}>Partager</div>
              <div style={{ fontSize: 14, fontWeight: 700, marginTop: 1 }}>Lien paiement</div>
            </button>
          </div>
        </div>
      </div>

      {/* ── Body ────────────────────────────────────────────────── */}
      <div style={{ padding: '20px 22px 0' }}>

        {/* Actions rapides (5 boutons comme Aurora Pro) */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 8 }}>
          {[
            { l: 'Catalogue', c: lime,      path: '/catalogue', icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 11V7a4 4 0 0 0-8 0v4M5 9h14l1 12H4L5 9z"/></svg> },
            { l: 'Clients',   c: '#60a5fa', path: '/collect',   icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> },
            { l: 'Retirer',   c: '#f5d04a', path: '/profile',   icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg> },
            { l: 'Stats',     c: '#fb7185', path: '/stats',     icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg> },
            { l: 'Plus',      c: '#a78bfa', path: '/shop',      icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg> },
          ].map(({ l, c, path, icon }) => (
            <button key={l} onClick={() => navigate(path)} style={{
              padding: '12px 4px 10px', borderRadius: 16,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, cursor: 'pointer',
            }}>
              <div style={{ width: 36, height: 36, borderRadius: 11, background: `${c}1f`, color: c, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</div>
              <span style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.7)', letterSpacing: 0.2 }}>{l}</span>
            </button>
          ))}
        </div>

        {/* Transactions du jour */}
        <div style={{ marginTop: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>Aujourd'hui</div>
              <div style={{ fontSize: 17, fontWeight: 800, color: '#fff', marginTop: 2 }}>Encaissements en direct</div>
            </div>
            <button style={{ fontSize: 13, color: lime, fontWeight: 700, background: 'none', border: 'none', cursor: 'pointer' }}>Tout →</button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {loading
              ? Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} style={{ padding: '12px 14px', borderRadius: 16, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Skel w={36} h={36} radius={11} />
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 5 }}>
                      <Skel w="60%" h={12} radius={4} />
                      <Skel w="40%" h={10} radius={4} />
                    </div>
                    <Skel w={60} h={16} radius={4} />
                  </div>
                ))
              : transactions.map((tx, i) => (
                  <div
                    key={tx.id}
                    onClick={() => navigate(`/transaction/${tx.id}`)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 12,
                      padding: '12px 14px', borderRadius: 16,
                      background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
                      opacity: tx.pending ? 0.75 : 1, cursor: 'pointer',
                      animation: `fade-in 0.3s ease ${i * 0.06}s both`,
                    }}
                  >
                    <TxIcon type={tx.type} pending={tx.pending} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{tx.name}</div>
                      <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', marginTop: 1, fontWeight: 600 }}>{tx.method}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: 13, fontWeight: 800, color: tx.pending ? 'rgba(255,255,255,0.45)' : lime, fontFamily: 'JetBrains Mono, monospace' }}>
                        {tx.pending ? '' : '+'}{fmt(tx.amount)}
                      </div>
                      <div style={{ fontSize: 9, fontWeight: 600, color: 'rgba(255,255,255,0.3)', marginTop: 1 }}>XOF</div>
                    </div>
                  </div>
                ))
            }
          </div>
        </div>

        {/* Boutique mini-card */}
        {!loading && (
          <div style={{ marginTop: 20, animation: 'fade-in 0.4s ease 0.3s both' }}>
            <button
              onClick={() => navigate('/catalogue')}
              style={{
                width: '100%', padding: 14, borderRadius: 20, cursor: 'pointer',
                background: `linear-gradient(135deg, ${lime}0d, ${lime}05)`,
                border: `1px solid ${lime}33`,
                display: 'flex', alignItems: 'center', gap: 12, textAlign: 'left',
              }}
            >
              <div style={{
                width: 46, height: 46, borderRadius: 14,
                background: `linear-gradient(135deg, ${lime}, #86efac)`,
                color: ink, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8l1.6-4h14.8L21 8M3 8h18v3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V8zM5 11v9h14v-9" />
                </svg>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.45)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>Ma boutique</div>
                <div style={{ fontSize: 14, fontWeight: 800, color: '#fff', marginTop: 1 }}>{shopName}</div>
                <div style={{ fontSize: 11, color: lime, fontWeight: 700, marginTop: 2 }}>
                  eyespay.me/{shopName.toLowerCase().replace(/ /g, '-')} · 128 avis
                </div>
              </div>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
            </button>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
