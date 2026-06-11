import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AppShell from '@/components/layout/AppShell';
import BackButton from '@/components/layout/BackButton';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import StepDots from '@/components/ui/StepDots';
import { authApi } from '@/lib/auth';
import { useAuthStore } from '@/store/useAuthStore';
import type { ApiError } from '@/lib/api';
import type { TypeCompte } from '@/types';

/**
 * Écran 03 — Inscription (étape 1/3 - Informations).
 * Backend DTO `RegisterDto` (eyespay-backend/src/auth/dto/register.dto.ts) :
 *  - nom (string)
 *  - email (email valide)
 *  - telephone (9 chiffres exactement)
 *  - motDePasse (8 caractères min)
 *  - typeCompte (CLIENT | VENDEUR | ADMIN)
 * Note : on force CLIENT côté UI (cette app est l'app client). Le sélecteur est
 * affiché par fidélité aux maquettes mais désactivé sur "Vendeur".
 */
export default function Signup() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [typeCompte] = useState<TypeCompte>('CLIENT');
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [telephone, setTelephone] = useState('');
  const [motDePasse, setMotDePasse] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Validation locale alignée sur le DTO backend
  const phoneValid = /^[0-9]{9}$/.test(telephone);
  const pwdValid = motDePasse.length >= 8;
  const emailValid = /.+@.+\..+/.test(email);
  const canSubmit = nom && emailValid && phoneValid && pwdValid;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!canSubmit) return;
    setError(null);
    setLoading(true);
    try {
      const res = await authApi.register({
        nom,
        email,
        telephone,
        motDePasse,
        typeCompte,
      });
      setAuth(res.user, res.token);
      // Étape suivante du parcours : KYC
      navigate('/kyc', { replace: true });
    } catch (err) {
      setError((err as ApiError).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell>
      <form onSubmit={handleSubmit} className="flex min-h-full flex-col px-6 xs:px-8 pt-6 pb-6">
        <BackButton to="/" />

        <h1 className="mt-6 text-3xl font-medium tracking-tight text-white">
          Créer un compte
        </h1>
        <p className="mb-6 mt-1 text-base font-light text-slate-400">
          Renseignez vos informations pour commencer
        </p>

        <StepDots total={3} current={0} className="mb-7" />

        <div className="space-y-3">
          <Input
            label="Nom complet"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            placeholder="Aïcha Diallo"
            required
          />
          <Input
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="exemple@gmail.com"
            required
          />

          <div>
            <label className="mb-1 block text-xs font-light text-slate-500">Téléphone</label>
            <div className="flex gap-2">
              <button
                type="button"
                className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/60 px-3 text-sm text-slate-200"
              >
                🇨🇮 +225
              </button>
              <input
                className="input-base flex-1"
                value={telephone}
                onChange={(e) => setTelephone(e.target.value.replace(/\D/g, '').slice(0, 9))}
                placeholder="0712345678"
                inputMode="numeric"
                required
              />
            </div>
            {telephone.length > 0 && !phoneValid && (
              <p className="mt-1.5 text-[11px] font-light text-red-400">
                9 chiffres requis ({telephone.length}/9)
              </p>
            )}
          </div>

          <Input
            label="Mot de passe"
            type="password"
            value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
            placeholder="8 caractères minimum"
            minLength={8}
            required
            error={motDePasse.length > 0 && !pwdValid ? '8 caractères minimum' : undefined}
          />
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-xs font-light text-red-300">
            {error}
          </div>
        )}

        <Button type="submit" loading={loading} disabled={!canSubmit} className="mt-6">
          Continuer
        </Button>

        <p className="mt-6 text-center text-xs font-light text-slate-500">
          Déjà inscrit ?{' '}
          <Link to="/login" className="font-normal text-brand-400">
            Se connecter
          </Link>
        </p>
      </form>
    </AppShell>
  );
}
