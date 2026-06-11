import { BadgeCheck, Check, Share2, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AppShell from '@/components/layout/AppShell';
import Button from '@/components/ui/Button';
import { formatXOF } from '@/lib/format';

export default function PaymentConfirm() {
  const navigate = useNavigate();

  return (
    <AppShell>
      <div className="flex min-h-full flex-col">
        {/* Success area */}
        <div className="relative flex flex-1 flex-col items-center justify-center px-6 text-center">
          {/* Glow */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-emerald-500/10 blur-3xl rounded-full pointer-events-none" />

          {/* Check icon */}
          <div className="relative w-24 h-24 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mb-6 shadow-2xl shadow-emerald-500/20">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/40">
              <Check className="w-8 h-8 text-white" strokeWidth={2.5} />
            </div>
          </div>

          <h2 className="text-2xl font-medium tracking-tight text-white mb-2">
            Paiement réussi 🎉
          </h2>
          <p className="text-sm font-light text-slate-400 mb-6">
            Votre paiement a été effectué avec succès
          </p>

          <div className="text-center mb-7">
            <p className="text-4xl font-medium text-white tracking-tighter">
              {formatXOF(7500)}{' '}
              <span className="text-base font-light text-slate-400">XOF</span>
            </p>
            <p className="text-xs font-light text-slate-500 mt-1">vers Boutique Le Marché</p>
          </div>

          {/* Receipt */}
          <div className="w-full p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3 text-left">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-orange-500/20 flex items-center justify-center text-sm">
                  🍽️
                </div>
                <div>
                  <p className="text-xs font-medium text-white">Le Marché Yopougon</p>
                  <p className="text-[10px] font-light text-slate-500">Marchand vérifié</p>
                </div>
              </div>
              <BadgeCheck className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
            </div>
            <div className="space-y-2 text-xs font-light">
              {[
                { label: 'Référence', value: 'EYE-PAY-8821' },
                { label: 'Date', value: '15 mai 2026, 09:42' },
                { label: 'Articles', value: '3 articles' },
                { label: 'Frais', value: '0 XOF' },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between">
                  <span className="text-slate-500">{label}</span>
                  <span className="text-slate-200 font-normal">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="px-6 pb-10 space-y-3">
          <button
            onClick={() => navigate('/review')}
            className="w-full py-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 text-emerald-300 text-sm font-medium flex items-center justify-center gap-2"
          >
            <Star className="w-4 h-4" strokeWidth={1.5} />
            Laisser un avis
          </button>
          <div className="grid grid-cols-2 gap-3">
            <button className="py-3 rounded-2xl bg-slate-900/60 border border-slate-800 text-slate-200 text-xs font-normal flex items-center justify-center gap-2">
              <Share2 className="w-4 h-4" strokeWidth={1.5} /> Partager
            </button>
            <Button onClick={() => navigate('/home')} className="py-3 text-xs font-medium">
              Terminer
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
