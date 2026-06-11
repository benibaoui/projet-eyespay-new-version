import {
  AlertTriangle,
  ArrowDownLeft,
  BadgeCheck,
  Clock,
  Gift,
} from 'lucide-react';
import { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import BackButton from '@/components/layout/BackButton';
import { formatXOF } from '@/lib/format';

const TABS = ['Tout (5)', 'Transactions', 'Alertes', 'Système'] as const;
type Tab = (typeof TABS)[number];

export default function Notifications() {
  const [tab, setTab] = useState<Tab>('Tout (5)');

  return (
    <AppShell>
      <div className="flex min-h-full flex-col overflow-y-auto scrollbar-hide pb-6">
        {/* Header */}
        <div className="px-5 xs:px-6 pt-4 pb-4 flex items-center justify-between">
          <BackButton />
          <h2 className="text-lg font-medium text-white">Notifications</h2>
          <button className="text-sm text-emerald-400 font-light">Tout lire</button>
        </div>

        {/* Tabs */}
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

        <div className="px-5 xs:px-6 space-y-2">
          <p className="text-xs font-light text-slate-500 uppercase tracking-widest mt-2 mb-1">
            Nouveau
          </p>

          {/* Unread 1 */}
          <div className="flex gap-3 p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 relative">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 flex items-center justify-center shrink-0">
              <ArrowDownLeft className="w-6 h-6 text-emerald-400" strokeWidth={1.5} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-base font-medium text-white">Paiement reçu</p>
              <p className="text-sm font-light text-slate-400 mt-0.5">
                Vous avez reçu{' '}
                <span className="text-emerald-400 font-normal">{formatXOF(15000)} XOF</span> de
                Kouamé Adjoua
              </p>
              <p className="text-xs font-light text-slate-500 mt-1.5">il y a 12 min</p>
            </div>
            <span className="absolute top-4 right-4 w-2.5 h-2.5 rounded-full bg-emerald-500" />
          </div>

          {/* Unread 2 */}
          <div className="flex gap-3 p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 relative">
            <div className="w-12 h-12 rounded-xl bg-amber-500/15 flex items-center justify-center shrink-0">
              <Clock className="w-6 h-6 text-amber-400" strokeWidth={1.5} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-base font-medium text-white">Rappel tontine</p>
              <p className="text-sm font-light text-slate-400 mt-0.5">
                Votre versement de {formatXOF(25000)} XOF est dû dans 4 jours pour{' '}
                <span className="text-pink-400 font-normal">Tontine Famille</span>.
              </p>
              <p className="text-xs font-light text-slate-500 mt-1.5">il y a 1h</p>
            </div>
            <span className="absolute top-4 right-4 w-2.5 h-2.5 rounded-full bg-emerald-500" />
          </div>

          <p className="text-xs font-light text-slate-500 uppercase tracking-widest mt-4 mb-1">
            Plus tôt
          </p>

          {/* Read 1 */}
          <div className="flex gap-3 p-4 rounded-2xl bg-slate-900/30 border border-slate-800/60">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 flex items-center justify-center shrink-0">
              <BadgeCheck className="w-6 h-6 text-emerald-400" strokeWidth={1.5} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-base font-normal text-slate-200">KYC validé</p>
              <p className="text-sm font-light text-slate-500 mt-0.5">
                Votre identité a été vérifiée. Plafond augmenté à{' '}
                {formatXOF(500000)} XOF/mois.
              </p>
              <p className="text-xs font-light text-slate-500 mt-1.5">Hier · 14:22</p>
            </div>
          </div>

          {/* Read 2 */}
          <div className="flex gap-3 p-4 rounded-2xl bg-slate-900/30 border border-slate-800/60">
            <div className="w-12 h-12 rounded-xl bg-rose-500/15 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-6 h-6 text-rose-400" strokeWidth={1.5} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-base font-normal text-slate-200">Connexion détectée</p>
              <p className="text-sm font-light text-slate-500 mt-0.5">
                Nouvelle connexion depuis Chrome · Abidjan. Si ce n'était pas vous,
                sécurisez votre compte.
              </p>
              <p className="text-xs font-light text-slate-500 mt-1.5">14 mai · 08:01</p>
            </div>
          </div>

          {/* Read 3 */}
          <div className="flex gap-3 p-4 rounded-2xl bg-slate-900/30 border border-slate-800/60">
            <div className="w-12 h-12 rounded-xl bg-fuchsia-500/15 flex items-center justify-center shrink-0">
              <Gift className="w-6 h-6 text-fuchsia-400" strokeWidth={1.5} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-base font-normal text-slate-200">Promo Tech Store</p>
              <p className="text-sm font-light text-slate-500 mt-0.5">
                -30% sur les smartphones cette semaine. Profitez-en avant dimanche !
              </p>
              <p className="text-xs font-light text-slate-500 mt-1.5">13 mai</p>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
