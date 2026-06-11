import {
  ArrowDownLeft,
  Bell,
  Download,
  Eye,
  EyeOff,
  PlusCircle,
  QrCode,
  ScanLine,
  Send,
  ShoppingBag,
  Users,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppShell from '@/components/layout/AppShell';
import BottomNav from '@/components/layout/BottomNav';
import PullToRefresh from '@/components/ui/PullToRefresh';
import { api } from '@/lib/api';
import { formatXOF } from '@/lib/format';
import { useAuthStore } from '@/store/useAuthStore';
import { useToast } from '@/store/useToast';

const QUICK_ACTIONS = [
  { label: 'Envoyer',   icon: Send,       path: '/send',     from: '#16a34a', to: '#4ade80' },
  { label: 'Recevoir',  icon: Download,   path: '/qrcode',   from: '#059669', to: '#34d399' },
  { label: 'Payer',     icon: QrCode,     path: '/scan',     from: '#d97706', to: '#fbbf24' },
  { label: 'Recharger', icon: PlusCircle, path: '/recharge', from: '#db2777', to: '#f472b6' },
] as const;

const TRANSACTIONS = [
  {
    id: '1',
    nom: 'Kouamé Adjoua',
    label: 'Reçu · 09:12',
    amount: 15000,
    positive: true,
    icon: ArrowDownLeft,
    glow: 'rgba(16,185,129,0.3)',
    iconGrad: ['#059669', '#34d399'],
  },
  {
    id: '2',
    nom: 'Boutique Le Marché',
    label: 'Hier · 18:45',
    amount: -7500,
    positive: false,
    icon: ShoppingBag,
    glow: 'rgba(244,63,94,0.25)',
    iconGrad: ['#be123c', '#f43f5e'],
  },
  {
    id: '3',
    nom: 'Moussa Traoré',
    label: 'Hier · 12:30',
    amount: -30000,
    positive: false,
    icon: Send,
    glow: 'rgba(99,84,215,0.25)',
    iconGrad: ['#4f46e5', '#818cf8'],
  },
];

interface WalletSummary { solde: string; totalEnvoye: string; totalRecu: string; }

export default function Home() {
  const navigate  = useNavigate();
  const toast     = useToast();
  const user      = useAuthStore((s) => s.user);
  const [wallet, setWallet]           = useState<WalletSummary | null>(null);
  const [hideBalance, setHideBalance] = useState(false);

  async function fetchWallet() {
    if (!user?.portefeuille?.id) return;
    const r = await api.get<WalletSummary>(`/portefeuilles/${user.portefeuille.id}/summary`);
    setWallet(r.data);
  }

  useEffect(() => { fetchWallet(); }, [user?.portefeuille?.id]);

  async function handleRefresh() {
    await fetchWallet();
    toast.success('Solde mis à jour');
  }

  const solde = wallet ? parseFloat(wallet.solde) : null;
  const initiale = user?.nom?.[0]?.toUpperCase() ?? '?';

  return (
    <AppShell>
      <div className="relative flex h-full flex-col overflow-hidden">
        <PullToRefresh onRefresh={handleRefresh} className="flex-1 pb-24">

          {/* ── Header ── */}
          <div className="px-5 pt-4 pb-5 flex items-center justify-between">

            {/* Avatar + nom */}
            <div className="flex items-center gap-3">
              <div
                className="relative w-11 h-11 rounded-full flex items-center justify-center text-base font-semibold text-white"
                style={{
                  background: 'linear-gradient(135deg, #16a34a, #4ade80)',
                  boxShadow: '0 0 20px rgba(22,163,74,0.50), inset 0 1px 0 rgba(255,255,255,0.25)',
                }}
              >
                {initiale}
                {/* Anneau verre */}
                <div className="absolute inset-0 rounded-full" style={{ border: '1px solid rgba(255,255,255,0.20)' }} />
              </div>
              <div>
                <p className="text-[11px] font-light" style={{ color: 'rgba(255,255,255,0.45)' }}>Bonjour 👋</p>
                <p className="text-[15px] font-semibold text-white leading-tight">{user?.nom ?? '…'}</p>
              </div>
            </div>

            {/* Actions header */}
            <div className="flex gap-2">
              <button
                onClick={() => navigate('/notifications')}
                className="relative w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(255,255,255,0.07)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.10)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12)',
                }}
              >
                <Bell className="w-[18px] h-[18px] text-white/80" strokeWidth={1.5} />
                <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-emerald-400" style={{ boxShadow: '0 0 6px rgba(74,222,128,0.8)' }} />
              </button>
              <button
                onClick={() => navigate('/scan')}
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{
                  background: 'rgba(255,255,255,0.07)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.10)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12)',
                }}
              >
                <ScanLine className="w-[18px] h-[18px] text-white/80" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* ── Carte de solde (Crystal Gradient Card) ── */}
          <div className="mx-5 rounded-[28px] relative overflow-hidden" style={{ height: 200 }}>

            {/* Fond dégradé vivant */}
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(135deg, #16a34a 0%, #0d9488 35%, #0f766e 65%, #0d4a2e 100%)',
              }}
            />

            {/* Reflets / noise de verre */}
            <div className="absolute inset-0" style={{
              background:
                'radial-gradient(ellipse 80% 60% at 20% 20%, rgba(255,255,255,0.25) 0%, transparent 60%),' +
                'radial-gradient(ellipse 60% 50% at 80% 80%, rgba(255,255,255,0.12) 0%, transparent 60%)',
            }} />

            {/* Bulles décoratives */}
            <div className="absolute -top-8 -right-8 w-36 h-36 rounded-full" style={{ background: 'rgba(255,255,255,0.12)' }} />
            <div className="absolute -bottom-10 -left-8 w-32 h-32 rounded-full" style={{ background: 'rgba(0,0,0,0.15)' }} />

            {/* Contenu */}
            <div className="relative h-full flex flex-col justify-between p-6">

              {/* Top row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.20)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.25)' }}>
                    <Sparkles className="w-4 h-4 text-white" strokeWidth={1.5} />
                  </div>
                  <span className="text-[11px] font-semibold text-white/80 tracking-widest uppercase">EyesPay</span>
                </div>
                <button
                  onClick={() => setHideBalance(v => !v)}
                  className="w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.20)' }}
                >
                  {hideBalance
                    ? <EyeOff className="w-4 h-4 text-white" strokeWidth={1.5} />
                    : <Eye    className="w-4 h-4 text-white" strokeWidth={1.5} />}
                </button>
              </div>

              {/* Solde */}
              <div>
                <p className="text-[11px] font-light mb-1" style={{ color: 'rgba(255,255,255,0.65)' }}>Solde disponible</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-[38px] font-bold text-white tracking-tight leading-none">
                    {hideBalance
                      ? '••••••'
                      : solde !== null ? formatXOF(solde) : '—'}
                  </span>
                  <span className="text-base font-light text-white/60">XOF</span>
                </div>
              </div>

              {/* Bottom row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="text-[12px] font-light text-white/70">
                    {wallet && parseFloat(wallet.totalRecu) > 0
                      ? `+${formatXOF(parseFloat(wallet.totalRecu))} reçu`
                      : 'Portefeuille actif'}
                  </span>
                </div>
                <div
                  className="px-3 py-1 rounded-full text-[11px] font-semibold text-white"
                  style={{ background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.25)' }}
                >
                  {user?.typeCompte ?? 'CLIENT'}
                </div>
              </div>
            </div>
          </div>

          {/* ── Actions rapides ── */}
          <div className="grid grid-cols-4 gap-3 px-5 mt-5">
            {QUICK_ACTIONS.map(({ label, icon: Icon, path, from, to }) => (
              <button
                key={label}
                onClick={() => navigate(path)}
                className="flex flex-col items-center gap-2.5"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center relative overflow-hidden"
                  style={{
                    background: 'rgba(255,255,255,0.07)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255,255,255,0.10)',
                    boxShadow: `0 0 20px ${from}33, inset 0 1px 0 rgba(255,255,255,0.14)`,
                  }}
                >
                  {/* Reflet haut */}
                  <div className="absolute top-0 left-0 right-0 h-1/2 rounded-t-2xl" style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.10) 0%, transparent 100%)' }} />
                  <Icon
                    className="w-6 h-6 relative z-10"
                    strokeWidth={1.5}
                    style={{ color: to }}
                  />
                </div>
                <span className="text-[11px] font-medium" style={{ color: 'rgba(255,255,255,0.65)' }}>{label}</span>
              </button>
            ))}
          </div>

          {/* ── Widget Tontine ── */}
          <button
            onClick={() => navigate('/tontines')}
            className="mx-5 mt-5 p-4 rounded-2xl flex items-center gap-3 w-[calc(100%-40px)] active:scale-[0.98] transition-transform"
            style={{
              background: 'rgba(255,255,255,0.06)',
              backdropFilter: 'blur(24px)',
              border: '1px solid rgba(255,255,255,0.09)',
              boxShadow: '0 4px 24px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.10)',
            }}
          >
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: 'linear-gradient(135deg, rgba(244,63,94,0.25), rgba(251,113,133,0.15))',
                border: '1px solid rgba(244,63,94,0.25)',
                boxShadow: '0 0 16px rgba(244,63,94,0.20)',
              }}
            >
              <Users className="w-5 h-5 text-rose-300" strokeWidth={1.5} />
            </div>
            <div className="flex-1 min-w-0 text-left">
              <p className="text-[14px] font-semibold text-white">Tontine "Famille"</p>
              <p className="text-[12px] font-light mt-0.5" style={{ color: 'rgba(255,255,255,0.45)' }}>Prochain versement dans 4 jours</p>
            </div>
            <div className="flex items-center gap-2">
              <span
                className="text-[11px] font-semibold px-2.5 py-1 rounded-full text-rose-300"
                style={{ background: 'rgba(244,63,94,0.15)', border: '1px solid rgba(244,63,94,0.22)' }}
              >
                25 000
              </span>
              <ChevronRight className="w-4 h-4 text-white/30" strokeWidth={1.5} />
            </div>
          </button>

          {/* ── Transactions récentes ── */}
          <div className="px-5 mt-5">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-[15px] font-semibold text-white">Transactions récentes</h3>
              <button
                onClick={() => navigate('/transactions')}
                className="text-[12px] font-medium flex items-center gap-0.5"
                style={{ color: 'rgba(74,222,128,0.90)' }}
              >
                Voir tout <ChevronRight className="w-3.5 h-3.5" strokeWidth={2} />
              </button>
            </div>

            {/* Liste verre */}
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: 'rgba(255,255,255,0.045)',
                backdropFilter: 'blur(28px)',
                border: '1px solid rgba(255,255,255,0.08)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.30), inset 0 1px 0 rgba(255,255,255,0.10)',
              }}
            >
              {TRANSACTIONS.map((tx, idx) => {
                const Icon = tx.icon;
                return (
                  <div key={tx.id}>
                    <div className="flex items-center gap-3 px-4 py-3.5">
                      {/* Icône */}
                      <div
                        className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center"
                        style={{
                          background: `linear-gradient(135deg, ${tx.iconGrad[0]}40, ${tx.iconGrad[1]}30)`,
                          border: `1px solid ${tx.iconGrad[1]}35`,
                          boxShadow: `0 0 14px ${tx.glow}`,
                        }}
                      >
                        <Icon className="w-4 h-4" style={{ color: tx.iconGrad[1] }} strokeWidth={1.5} />
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-[13px] font-semibold text-white truncate">{tx.nom}</p>
                        <p className="text-[11px] font-light mt-0.5" style={{ color: 'rgba(255,255,255,0.40)' }}>{tx.label}</p>
                      </div>

                      {/* Montant */}
                      <div className="text-right">
                        <p
                          className="text-[13px] font-semibold"
                          style={{ color: tx.positive ? '#34d399' : '#fb7185' }}
                        >
                          {tx.positive ? '+' : ''}{formatXOF(Math.abs(tx.amount))}
                        </p>
                        <p className="text-[10px] font-light mt-0.5" style={{ color: 'rgba(255,255,255,0.30)' }}>XOF</p>
                      </div>
                    </div>

                    {/* Séparateur verre */}
                    {idx < TRANSACTIONS.length - 1 && (
                      <div className="mx-4" style={{ height: 1, background: 'rgba(255,255,255,0.05)' }} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </PullToRefresh>

        <BottomNav />
      </div>
    </AppShell>
  );
}
