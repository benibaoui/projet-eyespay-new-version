import {
  ArrowDownLeft,
  ArrowUpRight,
  Clock,
  Filter,
  Send,
  ShoppingBag,
  Users,
} from 'lucide-react';
import { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import BackButton from '@/components/layout/BackButton';
import BottomNav from '@/components/layout/BottomNav';
import PullToRefresh from '@/components/ui/PullToRefresh';
import { useToast } from '@/store/useToast';
import { formatXOF } from '@/lib/format';

const FILTERS = ['Tout', 'Envois', 'Paiements', 'Tontines'] as const;
type Filter = (typeof FILTERS)[number];

const TODAY = [
  {
    id: '1',
    nom: 'Kouamé Adjoua',
    label: 'Réception · Confirmé',
    amount: 15000,
    positive: true,
    icon: ArrowDownLeft,
    bg: 'bg-emerald-500/10',
    color: 'text-emerald-400',
    time: '09:12',
  },
  {
    id: '2',
    nom: 'Boutique Akwaba',
    label: 'Paiement · En attente',
    amount: -12500,
    positive: false,
    pending: true,
    icon: Clock,
    bg: 'bg-amber-500/10',
    color: 'text-amber-400',
    time: '08:45',
  },
];

const YESTERDAY = [
  {
    id: '3',
    nom: 'Boutique Le Marché',
    label: '3 articles · Confirmé',
    amount: -7500,
    positive: false,
    icon: ShoppingBag,
    bg: 'bg-rose-500/10',
    color: 'text-rose-400',
    time: '18:45',
  },
  {
    id: '4',
    nom: 'Moussa Traoré',
    label: 'Envoi · Confirmé',
    amount: -30000,
    positive: false,
    icon: Send,
    bg: 'bg-teal-500/10',
    color: 'text-teal-400',
    time: '12:30',
  },
  {
    id: '5',
    nom: 'Tontine Famille',
    label: 'Versement · Confirmé',
    amount: -25000,
    positive: false,
    icon: Users,
    bg: 'bg-pink-500/10',
    color: 'text-pink-400',
    time: '09:00',
  },
];

export default function Transactions() {
  const [filter, setFilter] = useState<Filter>('Tout');
  const toast = useToast();

  return (
    <AppShell>
      <div className="relative flex h-full flex-col overflow-hidden">
        <PullToRefresh onRefresh={async () => { await new Promise(r => setTimeout(r, 900)); toast.success('Historique mis à jour'); }} className="flex-1 pb-24">
          {/* Header */}
          <div className="px-5 xs:px-6 pt-4 pb-4 flex items-center justify-between">
            <BackButton />
            <h2 className="text-lg font-medium text-white">Historique</h2>
            <button className="w-11 h-11 rounded-full bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-400">
              <Filter className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Stats */}
          <div className="px-5 xs:px-6 grid grid-cols-2 gap-3 mb-5">
            <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20">
              <div className="flex items-center gap-1.5 mb-2">
                <ArrowDownLeft className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
                <span className="text-xs font-light text-emerald-400">Reçu</span>
              </div>
              <p className="text-base font-medium text-white">+{formatXOF(128500)}</p>
              <p className="text-xs font-light text-slate-500">Ce mois</p>
            </div>
            <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20">
              <div className="flex items-center gap-1.5 mb-2">
                <ArrowUpRight className="w-4 h-4 text-rose-400" strokeWidth={1.5} />
                <span className="text-xs font-light text-rose-400">Envoyé</span>
              </div>
              <p className="text-base font-medium text-white">-{formatXOF(86200)}</p>
              <p className="text-xs font-light text-slate-500">Ce mois</p>
            </div>
          </div>

          {/* Filter chips */}
          <div className="flex gap-2 px-5 xs:px-6 mb-4 overflow-x-auto scrollbar-hide">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`text-xs px-3 py-1.5 rounded-full border whitespace-nowrap transition ${
                  filter === f
                    ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/40'
                    : 'bg-slate-900/60 text-slate-400 border-slate-800'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Timeline */}
          <div className="px-5 xs:px-6 space-y-5">
            <TxGroup label="Aujourd'hui" items={TODAY} />
            <TxGroup label="Hier · 14 mai" items={YESTERDAY} />
          </div>
        </PullToRefresh>
        <BottomNav />
      </div>
    </AppShell>
  );
}

function TxGroup({
  label,
  items,
}: {
  label: string;
  items: typeof TODAY | typeof YESTERDAY;
}) {
  return (
    <div>
      <p className="text-xs font-light text-slate-500 uppercase tracking-widest mb-2">{label}</p>
      <div className="space-y-2">
        {items.map((tx) => {
          const Icon = tx.icon;
          return (
            <div
              key={tx.id}
              className="flex items-center gap-3 p-4 rounded-xl bg-slate-900/30 border border-slate-800/60"
            >
              <div
                className={`w-11 h-11 rounded-full ${tx.bg} flex items-center justify-center`}
              >
                <Icon className={`w-5 h-5 ${tx.color}`} strokeWidth={1.5} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-base font-normal text-slate-200">{tx.nom}</p>
                <p className="text-sm font-light text-slate-500">
                  {tx.label.includes('En attente') ? (
                    <>
                      {tx.label.split('·')[0]}·{' '}
                      <span className="text-amber-400">En attente</span>
                    </>
                  ) : (
                    tx.label
                  )}
                </p>
              </div>
              <div className="text-right">
                <p
                  className={`text-sm font-medium ${
                    tx.positive ? 'text-emerald-400' : 'text-slate-300'
                  }`}
                >
                  {tx.positive ? '+' : ''}
                  {formatXOF(Math.abs(tx.amount))}
                </p>
                <p className="text-xs font-light text-slate-500">{tx.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
