import { PiggyBank, Plus, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppShell from '@/components/layout/AppShell';
import BottomNav from '@/components/layout/BottomNav';
import PullToRefresh from '@/components/ui/PullToRefresh';
import { useToast } from '@/store/useToast';
import { formatXOF } from '@/lib/format';

const TABS = ['Actives (3)', 'Terminées', 'Invitations'];

const TONTINES = [
  {
    id: '1',
    name: 'Tontine Famille',
    emoji: '👨‍👩‍👧',
    gradient: 'from-pink-500 to-rose-600',
    barGradient: 'from-pink-500 to-emerald-500',
    members: 8,
    freq: 'Mensuel',
    status: 'En cours',
    statusColor: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    goal: 400000,
    collected: 300000,
    pct: 75,
    deadline: '4j',
    deadlineColor: 'text-amber-400',
    avatars: ['10', '11', '12'],
    extra: 5,
  },
  {
    id: '2',
    name: 'Tontine Collègues',
    emoji: '💼',
    gradient: 'from-blue-500 to-cyan-600',
    barGradient: 'from-blue-500 to-cyan-500',
    members: 12,
    freq: 'Hebdomadaire',
    status: 'En cours',
    statusColor: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
    goal: 600000,
    collected: 240000,
    pct: 40,
    deadline: '30j',
    deadlineColor: 'text-slate-500',
    avatars: ['22', '23', '24'],
    extra: 9,
  },
  {
    id: '3',
    name: 'École des enfants',
    emoji: '🎓',
    gradient: 'from-amber-500 to-orange-600',
    barGradient: 'from-amber-500 to-orange-500',
    members: 5,
    freq: 'Trimestriel',
    status: 'À payer',
    statusColor: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    goal: 250000,
    collected: 230000,
    pct: 92,
    deadline: null,
    deadlineColor: '',
    avatars: [],
    extra: 0,
  },
];

export default function TontineList() {
  const navigate = useNavigate();
  const [tab, setTab] = useState(TABS[0]);
  const toast = useToast();

  return (
    <AppShell>
      <div className="relative flex h-full flex-col overflow-hidden">
        <PullToRefresh onRefresh={async () => { await new Promise(r => setTimeout(r, 900)); toast.success('Tontines mises à jour'); }} className="flex-1 pb-24">
          {/* Header */}
          <div className="px-5 xs:px-6 pt-4 pb-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-medium text-white tracking-tight">Mes Tontines</h2>
                <p className="text-sm font-light text-slate-500 mt-0.5">3 groupes actifs</p>
              </div>
              <button className="w-12 h-12 rounded-full bg-brand-gradient flex items-center justify-center text-white shadow-brand-soft">
                <Plus className="w-6 h-6" strokeWidth={1.5} />
              </button>
            </div>

            {/* Stats card */}
            <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-green-500/5 to-teal-500/10 border border-emerald-500/20">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-light text-slate-400">Total épargné</span>
                <PiggyBank className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
              </div>
              <p className="text-2xl font-medium text-white">
                {formatXOF(175000)}{' '}
                <span className="text-sm font-light text-slate-400">XOF</span>
              </p>
              <div className="flex items-center gap-1.5 mt-1.5 text-xs font-light text-emerald-400">
                <TrendingUp className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>+{formatXOF(25000)} ce mois</span>
              </div>
            </div>
          </div>

          {/* Filter tabs */}
          <div className="px-5 xs:px-6 flex gap-2 mb-4 overflow-x-auto scrollbar-hide">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`text-xs px-3 py-1.5 rounded-full border whitespace-nowrap transition ${
                  tab === t
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-slate-900/60 text-slate-400 border-slate-800'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {/* Cards */}
          <div className="px-5 xs:px-6 space-y-3">
            {TONTINES.map((t) => (
              <button
                key={t.id}
                onClick={() => navigate(`/tontines/${t.id}`)}
                className="w-full p-5 rounded-2xl bg-slate-900/40 border border-slate-800/60 text-left"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${t.gradient} flex items-center justify-center text-xl shrink-0`}
                  >
                    {t.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-base font-medium text-white">{t.name}</p>
                    <p className="text-xs font-light text-slate-500">
                      {t.members} membres · {t.freq}
                    </p>
                  </div>
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full border ${t.statusColor}`}
                  >
                    {t.status}
                  </span>
                </div>

                {/* Progress */}
                <div className="mb-2">
                  <div className="flex justify-between text-xs font-light mb-1.5">
                    <span className="text-slate-400">Objectif {formatXOF(t.goal)}</span>
                    <span className="text-emerald-300 font-medium">{t.pct}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${t.barGradient} rounded-full`}
                      style={{ width: `${t.pct}%` }}
                    />
                  </div>
                </div>

                {t.avatars.length > 0 && (
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex -space-x-2">
                      {t.avatars.map((img) => (
                        <img
                          key={img}
                          src={`https://i.pravatar.cc/40?img=${img}`}
                          className="w-7 h-7 rounded-full border-2 border-slate-900"
                          alt=""
                        />
                      ))}
                      {t.extra > 0 && (
                        <div className="w-7 h-7 rounded-full bg-slate-800 border-2 border-slate-900 flex items-center justify-center text-[11px] font-medium text-slate-300">
                          +{t.extra}
                        </div>
                      )}
                    </div>
                    {t.deadline && (
                      <p className={`text-xs font-light ${t.deadlineColor}`}>
                        ⏱ Échéance dans {t.deadline}
                      </p>
                    )}
                  </div>
                )}
              </button>
            ))}
          </div>
        </PullToRefresh>
        <BottomNav />
      </div>
    </AppShell>
  );
}
