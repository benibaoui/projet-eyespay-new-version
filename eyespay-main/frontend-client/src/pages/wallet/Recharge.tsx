import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ChevronRight, Copy } from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import BackButton from '@/components/layout/BackButton';
import Button from '@/components/ui/Button';
import { formatXOF } from '@/lib/format';
import { api, ApiError } from '@/lib/api';
import { useAuthStore } from '@/store/useAuthStore';
import { useToast } from '@/store/useToast';

const QUICK_AMOUNTS = [1000, 2000, 5000, 10000, 25000, 50000];

const PROVIDERS = [
  {
    id: 'wave',
    name: 'Wave',
    color: 'from-blue-500 to-cyan-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/30',
    number: '90 01 78 38',
    instruction: 'Envoyez le montant au numéro Wave ci-dessous, puis confirmez.',
    emoji: '🌊',
  },
  {
    id: 'orange',
    name: 'Orange Money',
    color: 'from-orange-500 to-amber-400',
    bg: 'bg-orange-500/10',
    border: 'border-orange-500/30',
    number: '07 00 00 00 00',
    instruction: 'Composez *144# sur Orange Money, entrez ce numéro comme destinataire, puis confirmez ici.',
    emoji: '🟠',
  },
] as const;

type ProviderId = 'wave' | 'orange';
type Step = 'choose' | 'amount' | 'instructions' | 'success';

export default function Recharge() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const toast = useToast();

  const [step, setStep] = useState<Step>('choose');
  const [provider, setProvider] = useState<ProviderId | null>(null);
  const [amount, setAmount] = useState(5000);
  const [customAmount, setCustomAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedProvider = PROVIDERS.find(p => p.id === provider);
  const displayAmount = customAmount ? parseInt(customAmount) || 0 : amount;

  function handleSelectProvider(id: ProviderId) {
    setProvider(id);
    setStep('amount');
  }

  function handleContinueToInstructions() {
    if (displayAmount < 500) { setError('Montant minimum : 500 XOF'); return; }
    setError(null);
    setStep('instructions');
  }

  function copyNumber() {
    if (!selectedProvider) return;
    navigator.clipboard.writeText(selectedProvider.number.replace(/\s/g, ''))
      .then(() => toast.success('Numéro copié !'))
      .catch(() => {});
  }

  async function handleConfirmDeposit() {
    if (!user?.portefeuille?.id) {
      toast.error('Portefeuille introuvable');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await api.post(`/portefeuilles/${user.portefeuille.id}/deposer`, {
        montant: displayAmount,
      });
      setStep('success');
    } catch (err) {
      const e = err as ApiError;
      setError(e.message || 'Erreur lors du dépôt');
      toast.error(e.message || 'Dépôt échoué');
    } finally { setLoading(false); }
  }

  if (step === 'success') {
    return (
      <AppShell>
        <div className="flex min-h-full flex-col items-center justify-center px-6 xs:px-8 text-center">
          <div className="mb-6 w-24 h-24 rounded-3xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-400" strokeWidth={1.5} />
          </div>
          <h2 className="text-2xl font-medium text-white mb-2">Recharge réussie !</h2>
          <p className="text-slate-400 font-light mb-1">Crédit ajouté à votre portefeuille</p>
          <p className="text-3xl font-medium text-emerald-400 mb-10">
            +{formatXOF(displayAmount)} XOF
          </p>
          <div className="w-full space-y-3">
            <Button onClick={() => navigate('/home')}>Retour à l'accueil</Button>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="flex min-h-full flex-col px-5 xs:px-6 pt-4 overflow-y-auto scrollbar-hide pb-8">

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          {step !== 'choose' ? (
            <button
              onClick={() => {
                if (step === 'instructions') setStep('amount');
                else if (step === 'amount') setStep('choose');
              }}
              className="w-11 h-11 rounded-full bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-400"
            >
              <ChevronRight className="w-5 h-5 rotate-180" strokeWidth={1.5} />
            </button>
          ) : (
            <BackButton />
          )}
          <h2 className="text-lg font-medium text-white">Recharger mon compte</h2>
        </div>

        {/* ── Étape 1 : Choisir opérateur ── */}
        {step === 'choose' && (
          <div>
            <p className="text-sm font-light text-slate-500 mb-4">
              Choisissez votre moyen de paiement
            </p>
            <div className="space-y-3">
              {PROVIDERS.map(p => (
                <button
                  key={p.id}
                  onClick={() => handleSelectProvider(p.id)}
                  className={`w-full p-5 rounded-2xl ${p.bg} border ${p.border} flex items-center gap-4 text-left`}
                >
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center text-2xl`}>
                    {p.emoji}
                  </div>
                  <div className="flex-1">
                    <p className="text-base font-medium text-white">{p.name}</p>
                    <p className="text-sm font-light text-slate-400">Instantané · Sans frais</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-500" strokeWidth={1.5} />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Étape 2 : Montant ── */}
        {step === 'amount' && selectedProvider && (
          <div className="flex flex-col flex-1">
            <div className={`p-4 rounded-2xl ${selectedProvider.bg} border ${selectedProvider.border} flex items-center gap-3 mb-6`}>
              <span className="text-2xl">{selectedProvider.emoji}</span>
              <p className="text-base font-medium text-white">{selectedProvider.name}</p>
            </div>

            <p className="text-sm font-light text-slate-500 mb-4">Montant à recharger</p>

            <div className="grid grid-cols-3 gap-2 mb-4">
              {QUICK_AMOUNTS.map(a => (
                <button
                  key={a}
                  onClick={() => { setAmount(a); setCustomAmount(''); }}
                  className={`py-3 rounded-xl border text-sm transition ${
                    amount === a && !customAmount
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 font-medium'
                      : 'bg-slate-900/60 border-slate-800 text-slate-300'
                  }`}
                >
                  {formatXOF(a)}
                </button>
              ))}
            </div>

            <input
              value={customAmount}
              onChange={e => setCustomAmount(e.target.value.replace(/\D/g, ''))}
              placeholder="Autre montant (XOF)"
              className="input-base mb-2"
              inputMode="numeric"
            />
            <p className="text-xs font-light text-slate-500 mb-6">Minimum : 500 XOF</p>

            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-300 font-light mb-4">
                {error}
              </div>
            )}

            <div className="mt-auto">
              <Button
                onClick={handleContinueToInstructions}
                disabled={displayAmount < 500}
              >
                Continuer — {formatXOF(displayAmount)} XOF
              </Button>
            </div>
          </div>
        )}

        {/* ── Étape 3 : Instructions paiement ── */}
        {step === 'instructions' && selectedProvider && (
          <div className="flex flex-col flex-1">
            {/* Amount recap */}
            <div className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/60 text-center mb-6">
              <p className="text-sm font-light text-slate-500 mb-1">Montant à envoyer</p>
              <p className="text-4xl font-medium text-white">{formatXOF(displayAmount)}</p>
              <p className="text-sm font-light text-slate-400 mt-1">XOF</p>
            </div>

            {/* Instructions */}
            <div className={`p-4 rounded-2xl ${selectedProvider.bg} border ${selectedProvider.border} mb-4`}>
              <p className="text-xs font-medium text-slate-300 uppercase tracking-widest mb-3">
                Instructions
              </p>
              <p className="text-sm font-light text-slate-200 leading-relaxed mb-4">
                {selectedProvider.instruction}
              </p>

              {/* Number to pay */}
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-700 flex items-center justify-between">
                <div>
                  <p className="text-xs font-light text-slate-500 mb-0.5">Numéro {selectedProvider.name}</p>
                  <p className="text-lg font-medium text-white tracking-wider">
                    {selectedProvider.number}
                  </p>
                </div>
                <button
                  onClick={copyNumber}
                  className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium"
                >
                  <Copy className="w-4 h-4" strokeWidth={1.5} />
                  Copier
                </button>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 mb-6">
              <p className="text-xs font-light text-amber-300 leading-relaxed">
                ⚠️ Effectuez le paiement sur {selectedProvider.name}, puis appuyez sur "J'ai payé" pour créditer votre compte EyesPay.
              </p>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-300 font-light mb-4">
                {error}
              </div>
            )}

            <div className="mt-auto">
              <Button onClick={handleConfirmDeposit} loading={loading}>
                J'ai payé — Créditer {formatXOF(displayAmount)} XOF
              </Button>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
