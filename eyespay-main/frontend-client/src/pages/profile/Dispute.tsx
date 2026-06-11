import { Check, Loader, MessageSquare, MoreHorizontal, Scale, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AppShell from '@/components/layout/AppShell';
import BackButton from '@/components/layout/BackButton';
import { formatXOF } from '@/lib/format';

const STEPS = [
  { label: 'Ouvert', done: true, active: false },
  { label: 'Instruction', done: false, active: true },
  { label: 'Décision', done: false, active: false },
  { label: 'Résolu', done: false, active: false },
];

const CONVERSATION = [
  {
    id: '1',
    from: 'support',
    author: 'EyesPay Support',
    date: '14 mai 10:30',
    text: "Bonjour Aïcha, votre litige a été ouvert. Merci d'ajouter des photos comme preuves.",
  },
  {
    id: '2',
    from: 'me',
    author: 'Vous',
    date: '14 mai 11:42',
    text: "Voici les photos de l'écran fissuré 📸",
    hasImages: true,
  },
];

export default function Dispute() {
  const navigate = useNavigate();

  return (
    <AppShell>
      <div className="flex min-h-full flex-col overflow-y-auto scrollbar-hide pb-6">
        {/* Header */}
        <div className="px-5 pt-3 pb-4 flex items-center justify-between">
          <BackButton />
          <h2 className="text-base font-medium text-white">Litige #LTG-441</h2>
          <button className="w-9 h-9 rounded-full bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-400">
            <MoreHorizontal className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="px-5 space-y-4">
          {/* Status card */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-500/10 to-rose-500/10 border border-amber-500/30">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center">
                <Scale className="w-5 h-5 text-amber-400" strokeWidth={1.5} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-white">En instruction</p>
                <p className="text-[11px] font-light text-slate-400">
                  Ouvert le 13 mai · Réponse sous 48h
                </p>
              </div>
            </div>

            {/* Steps */}
            <div className="flex items-center justify-between text-[10px] font-light">
              {STEPS.map((step, idx) => (
                <div key={step.label} className="flex items-center flex-1">
                  <div className="flex flex-col items-center gap-1 flex-1">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        step.done
                          ? 'bg-emerald-500'
                          : step.active
                          ? 'bg-amber-500 animate-pulse'
                          : 'bg-slate-800 border border-slate-700'
                      }`}
                    >
                      {step.done ? (
                        <Check className="w-3 h-3 text-white" strokeWidth={2} />
                      ) : step.active ? (
                        <Loader className="w-3 h-3 text-white" strokeWidth={2} />
                      ) : (
                        <span className="text-slate-500 text-[10px]">{idx + 1}</span>
                      )}
                    </div>
                    <span
                      className={
                        step.done
                          ? 'text-emerald-400'
                          : step.active
                          ? 'text-amber-400'
                          : 'text-slate-500'
                      }
                    >
                      {step.label}
                    </span>
                  </div>
                  {idx < STEPS.length - 1 && (
                    <div
                      className={`flex-1 h-px -mx-1 ${
                        step.done ? 'bg-emerald-500' : 'bg-slate-700'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Order */}
          <div>
            <p className="text-[10px] font-medium text-slate-500 uppercase tracking-widest mb-2">
              Commande concernée
            </p>
            <div className="p-3.5 rounded-2xl bg-slate-900/40 border border-slate-800/60 flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-xl">
                📱
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">TechStore CI</p>
                <p className="text-[11px] font-light text-slate-500">CMD-7821 · 1 article</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-rose-400">{formatXOF(85000)}</p>
                <p className="text-[10px] font-light text-slate-500">En séquestre</p>
              </div>
            </div>
          </div>

          {/* Reason */}
          <div>
            <p className="text-[10px] font-medium text-slate-500 uppercase tracking-widest mb-2">
              Motif
            </p>
            <div className="p-3 rounded-2xl bg-slate-900/40 border border-slate-800/60">
              <p className="text-sm font-medium text-white mb-1">Produit non conforme</p>
              <p className="text-xs font-light text-slate-400 leading-relaxed">
                Le téléphone reçu présente un écran fissuré, différent de la description "neuf"
                annoncée par le vendeur.
              </p>
            </div>
          </div>

          {/* Conversation */}
          <div>
            <p className="text-[10px] font-medium text-slate-500 uppercase tracking-widest mb-2">
              Conversation
            </p>
            <div className="space-y-3">
              {CONVERSATION.map((msg) => (
                <div key={msg.id} className="flex gap-2 items-start">
                  {msg.from === 'support' ? (
                    <div className="w-7 h-7 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0">
                      <Shield className="w-3.5 h-3.5 text-emerald-400" strokeWidth={1.5} />
                    </div>
                  ) : (
                    <img
                      src="https://i.pravatar.cc/100?img=47"
                      className="w-7 h-7 rounded-full shrink-0"
                      alt="Moi"
                    />
                  )}
                  <div className="flex-1">
                    <p
                      className={`text-[10px] font-medium mb-1 ${
                        msg.from === 'support' ? 'text-emerald-300' : 'text-slate-300'
                      }`}
                    >
                      {msg.author} · {msg.date}
                    </p>
                    <div
                      className={`p-3 rounded-xl ${
                        msg.from === 'support'
                          ? 'bg-emerald-500/5 border border-emerald-500/20'
                          : 'bg-slate-900/60 border border-slate-800'
                      }`}
                    >
                      <p className="text-xs font-light text-slate-300">{msg.text}</p>
                    </div>
                    {msg.hasImages && (
                      <div className="flex gap-2 mt-2">
                        <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-2xl">
                          📱
                        </div>
                        <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center text-2xl">
                          📷
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button className="w-full py-3 rounded-2xl bg-slate-900/60 border border-slate-800 text-slate-200 text-xs font-normal flex items-center justify-center gap-2">
            <MessageSquare className="w-4 h-4" strokeWidth={1.5} />
            Ajouter un message
          </button>
        </div>
      </div>
    </AppShell>
  );
}
