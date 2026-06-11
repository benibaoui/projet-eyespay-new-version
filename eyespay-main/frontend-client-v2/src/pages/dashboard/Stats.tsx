import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, ArrowDownLeft, ShoppingBag, TrendingUp, TrendingDown } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';

const MONTHS = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun'];

const CHART_DATA = {
  revenus:  [95, 142, 118, 195, 168, 485],
  depenses: [72, 110, 88, 145, 120, 320],
};

const TRANSACTIONS = [
  { name: 'Transfert vers Awa D.',  date: '8 juin 2025',  amount: '-20 000 FCFA', positive: false, Icon: Send },
  { name: 'Reçu de Moussa K.',      date: '7 juin 2025',  amount: '+15 000 FCFA', positive: true,  Icon: ArrowDownLeft },
  { name: 'Boutique Le Marché',     date: '6 juin 2025',  amount: '-7 500 FCFA',  positive: false, Icon: ShoppingBag },
  { name: 'Virement EyesPay',       date: '5 juin 2025',  amount: '+50 000 FCFA', positive: true,  Icon: ArrowDownLeft },
];

/* ── Génère un path SVG courbe à partir de valeurs ──────────── */
function buildPath(values: number[], W: number, H: number, pad: number): { d: string; points: { x: number; y: number }[] } {
  const globalMax = Math.max(...CHART_DATA.revenus, ...CHART_DATA.depenses);
  const step = W / (values.length - 1);
  const points = values.map((v, i) => ({
    x: i * step,
    y: H - pad - (v / globalMax) * (H - pad * 2),
  }));

  let d = `M ${points[0].x.toFixed(1)},${points[0].y.toFixed(1)}`;
  for (let i = 1; i < points.length; i++) {
    const cx = step * 0.40;
    d += ` C ${(points[i - 1].x + cx).toFixed(1)},${points[i - 1].y.toFixed(1)} ${(points[i].x - cx).toFixed(1)},${points[i].y.toFixed(1)} ${points[i].x.toFixed(1)},${points[i].y.toFixed(1)}`;
  }
  return { d, points };
}

function buildAreaPath(linePath: string, W: number, H: number): string {
  return `${linePath} L ${W},${H} L 0,${H} Z`;
}

export default function Stats() {
  const navigate     = useNavigate();
  const [activeIdx,  setActiveIdx] = useState(5);
  const [hovered,    setHovered]   = useState<'revenus' | 'depenses' | null>(null);

  const W = 300, H = 110, PAD = 8;

  const revPath  = useMemo(() => buildPath(CHART_DATA.revenus,  W, H, PAD), []);
  const depPath  = useMemo(() => buildPath(CHART_DATA.depenses, W, H, PAD), []);

  const activeRev = CHART_DATA.revenus[activeIdx];
  const activeDep = CHART_DATA.depenses[activeIdx];
  const activeRevPt  = revPath.points[activeIdx];
  const activeDepPt  = depPath.points[activeIdx];

  return (
    <AppLayout>
      <div className="h-full relative overflow-hidden">

        {/* Halos */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-20 w-[500px] h-[400px] opacity-35 rounded-full"
            style={{ background: 'radial-gradient(circle, #3de877 0%, transparent 60%)', filter: 'blur(70px)' }} />
        </div>

        <div className="page-scroll relative z-10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-5 md:pt-8">

            {/* Header */}
            <div className="flex items-center justify-between mb-6 md:mb-8">
              <div>
                <p className="text-sm mb-0.5" style={{ color: 'rgba(255,255,255,0.50)' }}>Aperçu financier</p>
                <h1 className="text-xl font-bold text-white tracking-tight">Statistiques</h1>
              </div>
              <button
                onClick={() => navigate('/home')}
                className="px-4 py-2 rounded-xl text-sm font-medium transition-all hover:opacity-80"
                style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.09)', color: 'rgba(255,255,255,0.70)' }}
              >
                ← Accueil
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

              {/* ── Col gauche (KPI + chart) ── */}
              <div className="lg:col-span-2 flex flex-col gap-5">

                {/* KPI cards */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Solde',    value: '485 000', suffix: 'FCFA', delta: '+7,05%', up: true },
                    { label: 'Revenus',  value: '485 000', suffix: 'FCFA', delta: '+12%',   up: true },
                    { label: 'Dépenses', value: '320 000', suffix: 'FCFA', delta: '-3%',    up: false },
                  ].map(k => (
                    <div key={k.label} className="rounded-2xl px-4 py-3.5"
                      style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.07)' }}>
                      <p className="text-[11px] mb-1" style={{ color: 'rgba(255,255,255,0.45)' }}>{k.label}</p>
                      <p className="text-sm font-bold text-white leading-tight">{k.value}</p>
                      <p className="text-[10px] mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>{k.suffix}</p>
                      <div className="flex items-center gap-1 mt-2">
                        {k.up ? <TrendingUp size={11} style={{ color: '#37d67a' }} /> : <TrendingDown size={11} style={{ color: '#f43f5e' }} />}
                        <span className="text-[10px] font-semibold" style={{ color: k.up ? '#37d67a' : '#f43f5e' }}>{k.delta}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Graphique */}
                <div className="rounded-3xl p-5" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)' }}>

                  {/* Légende */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-4">
                      <button
                        className="flex items-center gap-2 transition-opacity"
                        style={{ opacity: hovered === 'depenses' ? 0.40 : 1 }}
                        onMouseEnter={() => setHovered('revenus')}
                        onMouseLeave={() => setHovered(null)}
                      >
                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#eab308' }} />
                        <span className="text-[12px] font-semibold text-white">Revenus</span>
                      </button>
                      <button
                        className="flex items-center gap-2 transition-opacity"
                        style={{ opacity: hovered === 'revenus' ? 0.40 : 1 }}
                        onMouseEnter={() => setHovered('depenses')}
                        onMouseLeave={() => setHovered(null)}
                      >
                        <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#3b82f6' }} />
                        <span className="text-[12px] font-semibold text-white">Dépenses</span>
                      </button>
                    </div>
                    <p className="text-[12px] font-medium" style={{ color: 'rgba(255,255,255,0.40)' }}>
                      {MONTHS[activeIdx]} 2025
                    </p>
                  </div>

                  {/* SVG Chart */}
                  <div className="relative">
                    {/* Tooltip */}
                    <div
                      className="absolute z-10 rounded-xl px-3 py-2 text-center pointer-events-none"
                      style={{
                        background: '#fff',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.30)',
                        left: `${(activeRevPt.x / W) * 100}%`,
                        top: -8,
                        transform: 'translateX(-50%)',
                      }}
                    >
                      <p className="text-[11px] font-extrabold text-gray-900">{activeRev * 1000 / 1000} k FCFA</p>
                      <p className="text-[9px] text-gray-500">{MONTHS[activeIdx]} 2025</p>
                      <div className="absolute left-1/2 -translate-x-1/2 -bottom-1.5 w-3 h-1.5 bg-white"
                        style={{ clipPath: 'polygon(50% 100%, 0 0, 100% 0)' }} />
                    </div>

                    <svg
                      width="100%" height="120"
                      viewBox={`0 0 ${W} ${H}`}
                      preserveAspectRatio="none"
                      className="overflow-visible mt-8"
                    >
                      <defs>
                        <linearGradient id="gradYellow" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#eab308" stopOpacity="0.28"/>
                          <stop offset="100%" stopColor="#eab308" stopOpacity="0"/>
                        </linearGradient>
                        <linearGradient id="gradBlue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.22"/>
                          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0"/>
                        </linearGradient>
                      </defs>

                      {/* Grille */}
                      {[H * 0.25, H * 0.5, H * 0.75].map((y, i) => (
                        <line key={i} x1="0" y1={y} x2={W} y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                      ))}

                      {/* Ligne verticale active */}
                      <line
                        x1={activeRevPt.x} y1={PAD}
                        x2={activeRevPt.x} y2={H}
                        stroke="rgba(255,255,255,0.15)" strokeWidth="1" strokeDasharray="3 3"
                      />

                      {/* Revenus (jaune) */}
                      <path d={buildAreaPath(revPath.d, W, H)} fill="url(#gradYellow)"
                        style={{ opacity: hovered === 'depenses' ? 0.30 : 1, transition: 'opacity 0.2s' }} />
                      <path d={revPath.d} stroke="#eab308" strokeWidth="2.2" fill="none" strokeLinecap="round"
                        style={{ opacity: hovered === 'depenses' ? 0.30 : 1, transition: 'opacity 0.2s' }} />

                      {/* Dépenses (bleu) */}
                      <path d={buildAreaPath(depPath.d, W, H)} fill="url(#gradBlue)"
                        style={{ opacity: hovered === 'revenus' ? 0.30 : 1, transition: 'opacity 0.2s' }} />
                      <path d={depPath.d} stroke="#3b82f6" strokeWidth="2.2" fill="none" strokeLinecap="round"
                        style={{ opacity: hovered === 'revenus' ? 0.30 : 1, transition: 'opacity 0.2s' }} />

                      {/* Points actifs */}
                      <circle cx={activeRevPt.x} cy={activeRevPt.y} r="5" fill="#fff" stroke="#eab308" strokeWidth="2.5"/>
                      <circle cx={activeDepPt.x} cy={activeDepPt.y} r="4" fill="#fff" stroke="#3b82f6" strokeWidth="2"
                        style={{ opacity: hovered === 'revenus' ? 0.40 : 1, transition: 'opacity 0.2s' }} />
                    </svg>

                    {/* Sélecteur mois */}
                    <div className="flex justify-between mt-3">
                      {MONTHS.map((m, i) => (
                        <button
                          key={m}
                          onClick={() => setActiveIdx(i)}
                          className="px-1.5 py-1 rounded-lg text-[12px] font-medium transition-all duration-150"
                          style={{
                            color:      i === activeIdx ? '#fff' : 'rgba(255,255,255,0.40)',
                            fontWeight: i === activeIdx ? 700 : 400,
                            background: i === activeIdx ? 'rgba(255,255,255,0.10)' : 'transparent',
                          }}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Comparaison mois sélectionné */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl px-5 py-4 flex items-center gap-4"
                    style={{ background: 'rgba(234,179,8,0.08)', border: '1px solid rgba(234,179,8,0.20)' }}>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(234,179,8,0.14)' }}>
                      <TrendingUp size={18} style={{ color: '#eab308' }} />
                    </div>
                    <div>
                      <p className="text-[11px] mb-0.5" style={{ color: 'rgba(255,255,255,0.50)' }}>Revenus — {MONTHS[activeIdx]}</p>
                      <p className="text-base font-bold text-white">{activeRev} k FCFA</p>
                    </div>
                  </div>
                  <div className="rounded-2xl px-5 py-4 flex items-center gap-4"
                    style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.20)' }}>
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(59,130,246,0.14)' }}>
                      <TrendingDown size={18} style={{ color: '#3b82f6' }} />
                    </div>
                    <div>
                      <p className="text-[11px] mb-0.5" style={{ color: 'rgba(255,255,255,0.50)' }}>Dépenses — {MONTHS[activeIdx]}</p>
                      <p className="text-base font-bold text-white">{activeDep} k FCFA</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Col droite (transactions) ── */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-white">Transactions récentes</h3>
                </div>
                <div className="flex flex-col gap-2">
                  {TRANSACTIONS.map((tx, i) => {
                    const Icon = tx.Icon;
                    return (
                      <div key={i} className="card-tx">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                          style={{ background: tx.positive ? 'rgba(55,214,122,0.14)' : 'rgba(255,255,255,0.07)', border: `1px solid ${tx.positive ? 'rgba(55,214,122,0.22)' : 'rgba(255,255,255,0.07)'}` }}
                        >
                          <Icon size={16} strokeWidth={1.8} style={{ color: tx.positive ? '#37d67a' : 'rgba(255,255,255,0.65)' }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-white truncate">{tx.name}</p>
                          <p className="text-[12px] mt-0.5" style={{ color: 'rgba(255,255,255,0.40)' }}>{tx.date}</p>
                        </div>
                        <p className="text-sm font-bold flex-shrink-0" style={{ color: tx.positive ? '#37d67a' : 'rgba(255,255,255,0.85)' }}>
                          {tx.amount}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
