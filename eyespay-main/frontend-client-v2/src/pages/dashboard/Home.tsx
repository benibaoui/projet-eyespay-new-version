import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, ArrowDownLeft, ShoppingBag, Plus, Bell, Eye, EyeOff, ArrowUpRight, Repeat } from 'lucide-react';
import AppLayout from '@/components/layout/AppLayout';

const CONTACTS = [
  { initials: 'ES', name: 'Emily S.',   bg: 'linear-gradient(135deg,#fcd34d,#f59e0b)' },
  { initials: 'OW', name: 'Olivia W.', bg: 'linear-gradient(135deg,#f472b6,#db2777)' },
  { initials: 'JD', name: 'James D.',  bg: 'linear-gradient(135deg,#93c5fd,#3b82f6)' },
  { initials: 'RS', name: 'Robert S.', bg: 'linear-gradient(135deg,#fdba74,#ea580c)' },
  { initials: 'WS', name: 'William S.', bg: 'linear-gradient(135deg,#c4b5fd,#7c3aed)' },
  { initials: 'AD', name: 'Awa D.',    bg: 'linear-gradient(135deg,#6ee7b7,#059669)' },
];

const TRANSACTIONS = [
  { name: 'Transfert vers Awa D.',  date: '8 juin 2025',  amount: '-20 000 FCFA', positive: false, Icon: Send },
  { name: 'Reçu de Moussa K.',      date: '7 juin 2025',  amount: '+15 000 FCFA', positive: true,  Icon: ArrowDownLeft },
  { name: 'Boutique Le Marché',     date: '6 juin 2025',  amount: '-7 500 FCFA',  positive: false, Icon: ShoppingBag },
  { name: 'Virement EyesPay',       date: '5 juin 2025',  amount: '+50 000 FCFA', positive: true,  Icon: ArrowDownLeft },
  { name: 'Facture Orange Money',   date: '4 juin 2025',  amount: '-12 000 FCFA', positive: false, Icon: ShoppingBag },
];

const QUICK_ACTIONS = [
  { icon: Send,          label: 'Envoyer',   color: '#37d67a' },
  { icon: ArrowDownLeft, label: 'Recevoir',  color: '#60a5fa' },
  { icon: Repeat,        label: 'Recharge',  color: '#f472b6' },
  { icon: ArrowUpRight,  label: 'Payer',     color: '#fb923c' },
];

export default function Home() {
  const navigate      = useNavigate();
  const [hideBalance, setHideBalance] = useState(false);

  return (
    <AppLayout>
      <div className="h-full relative overflow-hidden">

        {/* Halos */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -left-20 w-[500px] h-[400px] opacity-40 rounded-full"
            style={{ background: 'radial-gradient(circle, #3de877 0%, transparent 60%)', filter: 'blur(70px)' }} />
          <div className="absolute -bottom-40 -right-20 w-[400px] h-[400px] opacity-30 rounded-full"
            style={{ background: 'radial-gradient(circle, #3de877 0%, transparent 60%)', filter: 'blur(70px)' }} />
        </div>

        <div className="page-scroll relative z-10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-5 md:pt-8">

            {/* ── Header ── */}
            <div className="flex items-center justify-between mb-6 md:mb-8">
              <div>
                <p className="text-sm mb-0.5" style={{ color: 'rgba(255,255,255,0.50)' }}>Bonjour,</p>
                <h1 className="text-xl font-bold text-white tracking-tight">Alpha Diallo 👋</h1>
              </div>
              <button
                className="w-11 h-11 rounded-full flex items-center justify-center relative transition-all hover:scale-105 active:scale-95"
                style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.09)' }}
              >
                <Bell size={19} strokeWidth={1.6} className="text-white" />
                <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full" style={{ background: '#37d67a' }} />
              </button>
            </div>

            {/* ── Grid principale ── */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

              {/* ── Colonne gauche (balance + actions + contacts) ── */}
              <div className="lg:col-span-2 flex flex-col gap-5">

                {/* Balance */}
                <div
                  className="rounded-3xl p-6 relative overflow-hidden"
                  style={{ background: 'linear-gradient(135deg, rgba(55,214,122,0.18) 0%, rgba(6,182,212,0.10) 100%)', border: '1px solid rgba(55,214,122,0.22)' }}
                >
                  <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-20"
                    style={{ background: 'radial-gradient(circle, #37d67a, transparent)', filter: 'blur(30px)', transform: 'translate(30%, -30%)' }} />

                  <div className="flex items-start justify-between mb-1">
                    <p className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.60)' }}>Solde total</p>
                    <button onClick={() => setHideBalance(v => !v)} className="transition-opacity hover:opacity-70">
                      {hideBalance
                        ? <EyeOff size={17} strokeWidth={1.5} style={{ color: 'rgba(255,255,255,0.50)' }} />
                        : <Eye    size={17} strokeWidth={1.5} style={{ color: 'rgba(255,255,255,0.50)' }} />}
                    </button>
                  </div>

                  <p className="text-4xl font-extrabold text-white tracking-tight mb-1">
                    {hideBalance ? '•••••• FCFA' : '485 000 FCFA'}
                  </p>
                  <p className="text-sm font-semibold" style={{ color: '#37d67a' }}>+7,05% aujourd'hui</p>

                  {/* Mini stats */}
                  <div className="flex gap-4 mt-5">
                    <div className="flex-1 rounded-2xl px-4 py-3" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.07)' }}>
                      <p className="text-[11px] mb-1" style={{ color: 'rgba(255,255,255,0.45)' }}>Revenus</p>
                      <p className="text-sm font-bold text-white">{hideBalance ? '••••' : '+485 000'}</p>
                    </div>
                    <div className="flex-1 rounded-2xl px-4 py-3" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.07)' }}>
                      <p className="text-[11px] mb-1" style={{ color: 'rgba(255,255,255,0.45)' }}>Dépenses</p>
                      <p className="text-sm font-bold text-white">{hideBalance ? '••••' : '-320 000'}</p>
                    </div>
                    <div className="flex-1 rounded-2xl px-4 py-3" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.07)' }}>
                      <p className="text-[11px] mb-1" style={{ color: 'rgba(255,255,255,0.45)' }}>Épargne</p>
                      <p className="text-sm font-bold" style={{ color: '#37d67a' }}>{hideBalance ? '••••' : '+165 000'}</p>
                    </div>
                  </div>
                </div>

                {/* Actions rapides */}
                <div className="grid grid-cols-4 gap-3">
                  {QUICK_ACTIONS.map(({ icon: Icon, label, color }) => (
                    <button key={label} className="quick-action group">
                      <div
                        className="w-11 h-11 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110"
                        style={{ background: `${color}18`, border: `1px solid ${color}30` }}
                      >
                        <Icon size={20} strokeWidth={1.8} style={{ color }} />
                      </div>
                      <span className="text-[12px] font-medium" style={{ color: 'rgba(255,255,255,0.70)' }}>{label}</span>
                    </button>
                  ))}
                </div>

                {/* Envoi rapide */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-bold text-white">Envoi rapide</h3>
                    <button
                      className="w-7 h-7 rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-90"
                      style={{ background: 'rgba(55,214,122,0.14)', border: '1px solid rgba(55,214,122,0.28)' }}
                    >
                      <Plus size={14} strokeWidth={2.5} style={{ color: '#37d67a' }} />
                    </button>
                  </div>

                  <div className="flex gap-5 overflow-x-auto scrollbar-hide pb-1">
                    {CONTACTS.map(c => (
                      <button
                        key={c.initials}
                        className="flex-shrink-0 flex flex-col items-center gap-2 group"
                      >
                        <div
                          className="w-13 h-13 rounded-full flex items-center justify-center text-sm font-bold text-white transition-transform group-hover:scale-110 group-active:scale-95"
                          style={{ width: 52, height: 52, background: c.bg, boxShadow: '0 4px 14px rgba(0,0,0,0.30)' }}
                        >
                          {c.initials}
                        </div>
                        <p className="text-[11px] font-medium whitespace-nowrap" style={{ color: 'rgba(255,255,255,0.55)' }}>{c.name}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Transactions (version mobile + tablet gauche) */}
                <div className="lg:hidden">
                  <TransactionList navigate={navigate} />
                </div>
              </div>

              {/* ── Colonne droite (carte + transactions desktop) ── */}
              <div className="flex flex-col gap-5">

                {/* Carte */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-base font-bold text-white">Ma carte</h3>
                    <button className="text-[13px] font-medium transition-opacity hover:opacity-70" style={{ color: '#37d67a', background: 'none', border: 'none', cursor: 'pointer' }}>
                      Gérer
                    </button>
                  </div>

                  {/* Stack de cartes */}
                  <div className="relative" style={{ height: 220 }}>
                    {/* Carte 3 (arrière) */}
                    <div className="absolute inset-x-0 rounded-3xl"
                      style={{ top: 0, height: 170, background: '#2dd47c', transform: 'scale(0.88)', transformOrigin: 'top center', opacity: 0.40, boxShadow: '0 4px 20px rgba(0,0,0,0.20)' }} />
                    {/* Carte 2 (milieu) */}
                    <div className="absolute inset-x-0 rounded-3xl"
                      style={{ top: 12, height: 170, background: '#2dd47c', transform: 'scale(0.94)', transformOrigin: 'top center', opacity: 0.65, boxShadow: '0 4px 20px rgba(0,0,0,0.20)' }} />
                    {/* Carte principale */}
                    <div
                      className="absolute inset-x-0 rounded-3xl flex flex-col justify-between"
                      style={{ top: 26, height: 176, background: 'linear-gradient(135deg, #141414 0%, #1c1c1c 100%)', boxShadow: '0 16px 48px rgba(0,0,0,0.55)', border: '1px solid rgba(255,255,255,0.09)', padding: '18px 20px', zIndex: 3 }}
                    >
                      {/* Top */}
                      <div className="flex justify-between items-start">
                        <div
                          className="w-8 h-6 rounded"
                          style={{ background: 'linear-gradient(135deg,#fcd34d,#f59e0b)', opacity: 0.90 }}
                        />
                        <span className="text-xl font-extrabold italic text-white tracking-wider">VISA</span>
                      </div>
                      {/* Numéro */}
                      <p className="text-base tracking-widest font-mono text-white/90">1234  ••••  ••••  5678</p>
                      {/* Bottom */}
                      <div className="flex justify-between items-end">
                        <div>
                          <p className="text-[10px] mb-1" style={{ color: 'rgba(255,255,255,0.40)' }}>Titulaire</p>
                          <p className="text-sm font-bold text-white tracking-wide">ALPHA DIALLO</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] mb-1" style={{ color: 'rgba(255,255,255,0.40)' }}>Expire</p>
                          <p className="text-sm font-bold text-white">05 / 28</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Transactions desktop seulement */}
                <div className="hidden lg:block">
                  <TransactionList navigate={navigate} />
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

function TransactionList({ navigate }: { navigate: ReturnType<typeof useNavigate> }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-bold text-white">Transactions</h3>
        <button
          onClick={() => navigate('/stats')}
          className="text-[13px] font-medium transition-opacity hover:opacity-70"
          style={{ color: 'rgba(255,255,255,0.45)', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          Voir tout
        </button>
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
  );
}
