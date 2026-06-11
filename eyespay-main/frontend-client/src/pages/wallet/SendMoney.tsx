import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckCircle2, History, Phone, Send, User, X,
} from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import BackButton from '@/components/layout/BackButton';
import Button from '@/components/ui/Button';
import { formatXOF } from '@/lib/format';
import { api, ApiError } from '@/lib/api';
import { useAuthStore } from '@/store/useAuthStore';
import { useToast } from '@/store/useToast';

const QUICK_AMOUNTS = [5000, 10000, 30000, 50000];
const FEE = 150;

type Step = 'recipient' | 'amount' | 'success';

interface Recipient {
  id: string;
  nom: string;
  telephone: string;
  portefeuille: { id: string; solde: string } | null;
}

export default function SendMoney() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const toast = useToast();

  const [step, setStep] = useState<Step>('recipient');
  const [phone, setPhone] = useState('');
  const [recipient, setRecipient] = useState<Recipient | null>(null);
  const [amount, setAmount] = useState(5000);
  const [customAmount, setCustomAmount] = useState('');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [balance, setBalance] = useState<number>(
    parseFloat(user?.portefeuille?.solde ?? '0'),
  );

  useEffect(() => {
    if (!user?.id) return;
    api.get(`/portefeuilles/utilisateur/${user.id}`)
      .then(r => setBalance(parseFloat(r.data.solde)))
      .catch(() => {});
  }, [user?.id]);

  const displayAmount = customAmount ? parseInt(customAmount) || 0 : amount;
  const insufficient = balance - displayAmount - FEE < 0;

  async function handleSearchRecipient() {
    const cleaned = phone.replace(/[\s\-().+]/g, '');
    if (cleaned.length < 9) { setError('Numéro incomplet (9 chiffres minimum)'); return; }
    setLoading(true);
    setError(null);
    try {
      const tel = cleaned.slice(-9);
      const { data } = await api.get(`/users/by-phone/${tel}`);
      if (data.id === user?.id) {
        setError("Vous ne pouvez pas vous envoyer de l'argent");
        return;
      }
      if (!data.portefeuille) {
        setError('Ce compte n\'a pas de portefeuille actif');
        return;
      }
      setRecipient(data);
      setStep('amount');
    } catch (err) {
      const e = err as ApiError;
      setError(e.status === 404
        ? 'Aucun compte EyesPay avec ce numéro'
        : e.message || 'Erreur de recherche');
    } finally { setLoading(false); }
  }

  async function handleSend() {
    if (!recipient?.portefeuille?.id) return;
    if (insufficient) return;
    setLoading(true);
    setError(null);
    try {
      await api.post('/portefeuilles/transactions', {
        recepteurId: recipient.portefeuille.id,
        montant: displayAmount,
        type: 'ENVOI',
      });
      setStep('success');
    } catch (err) {
      const e = err as ApiError;
      setError(e.message || "Erreur lors de l'envoi");
      toast.error(e.message || 'Envoi échoué');
    } finally { setLoading(false); }
  }

  if (step === 'success') {
    return (
      <AppShell>
        <div className="flex min-h-full flex-col items-center justify-center px-6 xs:px-8 text-center">
          <div className="mb-6 w-24 h-24 rounded-3xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-400" strokeWidth={1.5} />
          </div>
          <h2 className="text-2xl font-medium text-white mb-2">Envoi réussi !</h2>
          <p className="text-slate-400 text-base font-light mb-1">
            {formatXOF(displayAmount)} XOF envoyés à
          </p>
          <p className="text-white text-lg font-medium mb-10">{recipient?.nom}</p>
          <div className="w-full space-y-3">
            <Button onClick={() => navigate('/transactions')}>
              Voir mes transactions
            </Button>
            <button
              onClick={() => navigate('/home')}
              className="w-full py-4 text-sm font-light text-slate-400"
            >
              Retour à l'accueil
            </button>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="flex min-h-full flex-col px-5 xs:px-6 pt-4 overflow-y-auto scrollbar-hide pb-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <BackButton />
          <h2 className="text-lg font-medium text-white">Envoyer de l'argent</h2>
          <button
            onClick={() => navigate('/transactions')}
            className="w-11 h-11 rounded-full bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-400"
          >
            <History className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Balance badge */}
        <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 flex justify-between items-center mb-6">
          <span className="text-sm font-light text-slate-400">Solde disponible</span>
          <span className="text-base font-medium text-emerald-300">{formatXOF(balance)} XOF</span>
        </div>

        {/* ── Étape 1 : Destinataire ── */}
        {step === 'recipient' && (
          <div className="flex flex-col flex-1">
            <p className="text-sm font-light text-slate-500 mb-3">
              Numéro de téléphone du destinataire
            </p>

            <div className="relative mb-4">
              <div className="absolute left-4 top-1/2 -translate-y-1/2">
                <Phone className="w-4 h-4 text-slate-500" strokeWidth={1.5} />
              </div>
              <input
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="07 00 00 00 00"
                className="input-base pl-11"
                inputMode="tel"
                autoFocus
              />
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-300 font-light mb-4">
                {error}
              </div>
            )}

            <div className="mt-auto pt-4">
              <Button
                onClick={handleSearchRecipient}
                loading={loading}
                disabled={phone.length < 9}
              >
                Rechercher le destinataire
              </Button>
            </div>
          </div>
        )}

        {/* ── Étape 2 : Montant ── */}
        {step === 'amount' && recipient && (
          <div className="flex flex-col flex-1">
            {/* Recipient card */}
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-emerald-500/30 flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                <User className="w-6 h-6 text-emerald-400" strokeWidth={1.5} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-base font-medium text-white">{recipient.nom}</p>
                <p className="text-sm font-light text-slate-500">{recipient.telephone}</p>
              </div>
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" strokeWidth={1.5} />
              <button
                onClick={() => { setStep('recipient'); setRecipient(null); setError(null); }}
                className="text-slate-500 ml-1"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Amount display */}
            <div className="text-center py-4 mb-4">
              <p className="text-sm font-light text-slate-500 mb-2">Montant à envoyer</p>
              <div className="flex items-baseline justify-center gap-2">
                <span className="text-5xl font-medium text-white tracking-tighter">
                  {formatXOF(displayAmount)}
                </span>
                <span className="text-sm font-light text-slate-400">XOF</span>
              </div>
              {insufficient ? (
                <p className="text-sm font-light text-red-400 mt-2">Solde insuffisant</p>
              ) : (
                <p className="text-sm font-light text-emerald-400 mt-2">
                  Solde après : {formatXOF(balance - displayAmount - FEE)} XOF
                </p>
              )}
            </div>

            {/* Quick amounts */}
            <div className="flex gap-2 mb-4">
              {QUICK_AMOUNTS.map(a => (
                <button
                  key={a}
                  onClick={() => { setAmount(a); setCustomAmount(''); }}
                  className={`flex-1 py-3 rounded-xl border text-xs transition ${
                    amount === a && !customAmount
                      ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 font-medium'
                      : 'bg-slate-900/60 border-slate-800 text-slate-300'
                  }`}
                >
                  {formatXOF(a)}
                </button>
              ))}
            </div>

            {/* Custom amount */}
            <input
              value={customAmount}
              onChange={e => setCustomAmount(e.target.value.replace(/\D/g, ''))}
              placeholder="Autre montant (XOF)"
              className="input-base mb-4"
              inputMode="numeric"
            />

            {/* Note */}
            <input
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="Note (optionnel)"
              className="input-base mb-4"
            />

            {/* Fee summary */}
            <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-800/60 text-sm font-light text-slate-400 space-y-2.5 mb-5">
              <div className="flex justify-between">
                <span>Frais EyesPay</span>
                <span className="text-slate-200">{formatXOF(FEE)} XOF</span>
              </div>
              <div className="flex justify-between font-medium text-white border-t border-slate-800 pt-2.5">
                <span>Total à débiter</span>
                <span>{formatXOF(displayAmount + FEE)} XOF</span>
              </div>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-300 font-light mb-4">
                {error}
              </div>
            )}

            <Button
              onClick={handleSend}
              loading={loading}
              disabled={insufficient || displayAmount <= 0 || loading}
              className="flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" strokeWidth={1.5} />
              Envoyer {formatXOF(displayAmount)} XOF
            </Button>
          </div>
        )}
      </div>
    </AppShell>
  );
}
