import { Clock, MoreHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AppShell from '@/components/layout/AppShell';
import BackButton from '@/components/layout/BackButton';
import { formatXOF } from '@/lib/format';

const MEMBERS = [
  {
    id: '1',
    name: 'Mamadou Diallo',
    role: 'Administrateur',
    avatar: '10',
    status: 'Payé',
    statusColor: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
  },
  {
    id: '2',
    name: 'Aïcha Diallo',
    role: 'Membre',
    avatar: '47',
    status: 'En attente',
    statusColor: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    isMe: true,
  },
  {
    id: '3',
    name: 'Fatou Konaté',
    role: 'Membre',
    avatar: '33',
    status: 'Payé',
    statusColor: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
  },
];

export default function TontineDetail() {
  const navigate = useNavigate();

  return (
    <AppShell>
      <div className="flex min-h-full flex-col overflow-y-auto scrollbar-hide pb-6">
        {/* Header */}
        <div className="px-5 pt-3 pb-4 flex items-center justify-between">
          <BackButton />
          <h2 className="text-base font-medium text-white">Détail Tontine</h2>
          <button className="w-9 h-9 rounded-full bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-400">
            <MoreHorizontal className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Hero card */}
        <div className="mx-5 p-5 rounded-3xl bg-gradient-to-br from-pink-500/20 via-rose-500/10 to-emerald-500/20 border border-pink-500/30 relative overflow-hidden mb-5">
          <div className="absolute -top-8 -right-8 w-32 h-32 bg-pink-500/20 blur-3xl rounded-full pointer-events-none" />
          <div className="relative">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center text-2xl">
                👨‍👩‍👧
              </div>
              <div>
                <h3 className="text-lg font-medium text-white tracking-tight">Tontine Famille</h3>
                <p className="text-xs font-light text-slate-400">Créée par Mamadou Diallo</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div>
                <p className="text-[10px] font-light text-slate-500 uppercase tracking-wider mb-1">
                  Collecté
                </p>
                <p className="text-lg font-medium text-white">
                  {formatXOF(300000)}{' '}
                  <span className="text-xs font-light text-slate-400">XOF</span>
                </p>
              </div>
              <div>
                <p className="text-[10px] font-light text-slate-500 uppercase tracking-wider mb-1">
                  Objectif
                </p>
                <p className="text-lg font-medium text-slate-300">
                  {formatXOF(400000)}{' '}
                  <span className="text-xs font-light text-slate-400">XOF</span>
                </p>
              </div>
            </div>
            <div className="w-full h-2.5 rounded-full bg-black/30 overflow-hidden mb-1.5">
              <div
                className="h-full bg-gradient-to-r from-pink-500 via-rose-400 to-emerald-500 rounded-full"
                style={{ width: '75%' }}
              />
            </div>
            <p className="text-right text-[10px] font-medium text-white">75%</p>
          </div>
        </div>

        {/* Payment alert */}
        <div className="mx-5 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
            <Clock className="w-5 h-5 text-amber-400" strokeWidth={1.5} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white">Versement dans 4 jours</p>
            <p className="text-xs font-light text-amber-200/70">
              {formatXOF(25000)} XOF · 20 mai 2026
            </p>
          </div>
          <button className="px-3 py-1.5 bg-amber-500 text-amber-950 rounded-lg text-xs font-medium">
            Payer
          </button>
        </div>

        {/* Members */}
        <div className="px-5">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-medium text-white">Membres (8)</h4>
            <button className="text-xs text-emerald-400 font-light">+ Inviter</button>
          </div>
          <div className="space-y-2">
            {MEMBERS.map((m) => (
              <div
                key={m.id}
                className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-900/40 border border-slate-800/60"
              >
                <img
                  src={`https://i.pravatar.cc/100?img=${m.avatar}`}
                  className="w-9 h-9 rounded-full border border-slate-700"
                  alt={m.name}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-normal text-slate-200">
                    {m.name}
                    {m.isMe && (
                      <span className="text-[10px] text-slate-500 ml-1">(vous)</span>
                    )}
                  </p>
                  <p className="text-[11px] font-light text-slate-500">{m.role}</p>
                </div>
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-full border ${m.statusColor}`}
                >
                  {m.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
