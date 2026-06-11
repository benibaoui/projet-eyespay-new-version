import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, KeyRound, Lock, Mail, ShieldCheck } from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import BackButton from '@/components/layout/BackButton';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { api, ApiError } from '@/lib/api';

type Step = 'email' | 'code' | 'password' | 'success';

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('email');

  const [email, setEmail]         = useState('');
  const [code, setCode]           = useState('');
  const [newPassword, setNew]     = useState('');
  const [confirmPassword, setConfirm] = useState('');
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState<string | null>(null);

  const [devCode, setDevCode] = useState<string | null>(null);

  /* ── Étape 1 : envoi de l'email ── */
  async function handleSendEmail(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!/.+@.+\..+/.test(email)) { setError('Adresse email invalide'); return; }
    setLoading(true);
    try {
      const res = await api.post<{ message: string; code?: string }>('/auth/forgot-password', { email });
      if (res.data.code) {
        setDevCode(res.data.code);
        setCode(res.data.code);
      }
      setStep('code');
    } catch (err) {
      const e = err as ApiError;
      setError(e.status === 404
        ? 'Aucun compte associé à cette adresse email.'
        : e.message || 'Impossible d\'envoyer le code. Réessayez.');
    } finally { setLoading(false); }
  }

  /* ── Étape 2 : vérification du code ── */
  async function handleVerifyCode(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (code.length !== 6) { setError('Le code doit contenir 6 chiffres'); return; }
    setLoading(true);
    try {
      await api.post('/auth/verify-reset-code', { email, code });
      setStep('password');
    } catch (err) {
      const e = err as ApiError;
      setError(e.message || 'Code incorrect ou expiré. Réessayez.');
    } finally { setLoading(false); }
  }

  /* ── Étape 3 : nouveau mot de passe ── */
  async function handleResetPassword(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (newPassword.length < 8) { setError('8 caractères minimum'); return; }
    if (newPassword !== confirmPassword) { setError('Les mots de passe ne correspondent pas'); return; }
    setLoading(true);
    try {
      await api.post('/auth/reset-password', { email, code, nouveauMotDePasse: newPassword });
      setStep('success');
    } catch (err) {
      const e = err as ApiError;
      setError(e.message || 'Erreur lors de la réinitialisation. Réessayez.');
    } finally { setLoading(false); }
  }

  /* ── Écran succès ── */
  if (step === 'success') {
    return (
      <AppShell>
        <div className="flex min-h-full flex-col items-center justify-center px-6 xs:px-8 text-center">
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-emerald-500/15 border border-emerald-500/30">
            <CheckCircle2 className="h-12 w-12 text-emerald-400" strokeWidth={1.5} />
          </div>
          <h1 className="mb-2 text-3xl font-medium tracking-tight text-white">
            Mot de passe réinitialisé !
          </h1>
          <p className="mb-10 text-base font-light leading-relaxed text-slate-400">
            Votre nouveau mot de passe est actif. Vous pouvez maintenant vous connecter.
          </p>
          <Button onClick={() => navigate('/login')}>
            Se connecter
          </Button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="flex min-h-full flex-col px-6 xs:px-8 pt-6 pb-6">
        <BackButton to="/login" />

        {/* ── Étape 1 : Email ── */}
        {step === 'email' && (
          <form onSubmit={handleSendEmail} className="flex flex-col flex-1">
            <div className="mb-8 mt-8">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-500/30">
                <Mail className="h-8 w-8 text-emerald-400" strokeWidth={1.5} />
              </div>
              <h1 className="text-3xl font-medium tracking-tight text-white">
                Mot de passe oublié
              </h1>
              <p className="mt-2 text-base font-light text-slate-400">
                Entrez votre email. Nous vous enverrons un code de vérification à 6 chiffres.
              </p>
            </div>

            <Input
              label="Adresse email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="exemple@gmail.com"
              icon={<Mail className="h-4 w-4" strokeWidth={1.5} />}
              autoComplete="email"
              required
            />

            {error && <ErrorBox message={error} />}

            <div className="mt-auto pt-6 space-y-3">
              <Button type="submit" loading={loading}>
                Envoyer le code
              </Button>
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="w-full py-4 text-sm font-light text-slate-400"
              >
                Retour à la connexion
              </button>
            </div>
          </form>
        )}

        {/* ── Étape 2 : Code ── */}
        {step === 'code' && (
          <form onSubmit={handleVerifyCode} className="flex flex-col flex-1">
            <div className="mb-8 mt-8">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10 border border-amber-500/30">
                <ShieldCheck className="h-8 w-8 text-amber-400" strokeWidth={1.5} />
              </div>
              <h1 className="text-3xl font-medium tracking-tight text-white">
                Vérification
              </h1>
              <p className="mt-2 text-base font-light text-slate-400">
                Un code à 6 chiffres a été envoyé à{' '}
                <span className="font-medium text-white">{email}</span>.
              </p>
              {devCode && (
                <div className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3">
                  <p className="text-xs font-light text-amber-300">
                    SMTP non configuré — code de test :{' '}
                    <span className="font-semibold tracking-widest">{devCode}</span>
                  </p>
                </div>
              )}
            </div>

            {/* Code à 6 chiffres */}
            <div>
              <label className="mb-2 block text-sm font-light text-slate-500">
                Code de vérification
              </label>
              <input
                className="input-base text-center text-2xl tracking-[1rem] font-medium"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                placeholder="——————"
                inputMode="numeric"
                maxLength={6}
                required
              />
            </div>

            {error && <ErrorBox message={error} />}

            <div className="mt-auto pt-6 space-y-3">
              <Button type="submit" loading={loading} disabled={code.length !== 6}>
                Vérifier le code
              </Button>
              <button
                type="button"
                onClick={() => { setStep('email'); setCode(''); setError(null); }}
                className="w-full py-4 text-sm font-light text-emerald-400"
              >
                Renvoyer le code
              </button>
            </div>
          </form>
        )}

        {/* ── Étape 3 : Nouveau mot de passe ── */}
        {step === 'password' && (
          <form onSubmit={handleResetPassword} className="flex flex-col flex-1">
            <div className="mb-8 mt-8">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 border border-emerald-500/30">
                <KeyRound className="h-8 w-8 text-emerald-400" strokeWidth={1.5} />
              </div>
              <h1 className="text-3xl font-medium tracking-tight text-white">
                Nouveau mot de passe
              </h1>
              <p className="mt-2 text-base font-light text-slate-400">
                Choisissez un mot de passe solide d'au moins 8 caractères.
              </p>
            </div>

            <div className="space-y-4">
              <Input
                label="Nouveau mot de passe"
                type="password"
                value={newPassword}
                onChange={(e) => setNew(e.target.value)}
                placeholder="8 caractères minimum"
                icon={<Lock className="h-4 w-4" strokeWidth={1.5} />}
                minLength={8}
                required
                error={newPassword.length > 0 && newPassword.length < 8 ? '8 caractères minimum' : undefined}
              />
              <Input
                label="Confirmer le mot de passe"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Répétez le mot de passe"
                icon={<Lock className="h-4 w-4" strokeWidth={1.5} />}
                required
                error={confirmPassword.length > 0 && confirmPassword !== newPassword ? 'Ne correspond pas' : undefined}
              />
            </div>

            {/* Indicateur de force */}
            {newPassword.length > 0 && (
              <PasswordStrength password={newPassword} />
            )}

            {error && <ErrorBox message={error} />}

            <div className="mt-auto pt-6">
              <Button
                type="submit"
                loading={loading}
                disabled={newPassword.length < 8 || newPassword !== confirmPassword}
              >
                Réinitialiser le mot de passe
              </Button>
            </div>
          </form>
        )}
      </div>
    </AppShell>
  );
}

/* ── Composants internes ── */

function ErrorBox({ message }: { message: string }) {
  return (
    <div className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm font-light text-red-300">
      {message}
    </div>
  );
}

function PasswordStrength({ password }: { password: string }) {
  const checks = [
    password.length >= 8,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ];
  const score = checks.filter(Boolean).length;
  const colors = ['bg-red-500', 'bg-orange-500', 'bg-amber-400', 'bg-emerald-500'];
  const labels = ['Faible', 'Moyen', 'Bien', 'Fort'];

  return (
    <div className="mt-3">
      <div className="flex gap-1 mb-1">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all ${i < score ? colors[score - 1] : 'bg-slate-800'}`}
          />
        ))}
      </div>
      <p className="text-xs font-light text-slate-500">
        Force : <span className={`font-medium ${score <= 1 ? 'text-red-400' : score === 2 ? 'text-orange-400' : score === 3 ? 'text-amber-400' : 'text-emerald-400'}`}>
          {labels[score - 1] ?? 'Faible'}
        </span>
      </p>
    </div>
  );
}
