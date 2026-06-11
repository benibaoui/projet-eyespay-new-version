import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Fingerprint, Lock, User } from 'lucide-react';
import AppShell from '@/components/layout/AppShell';
import BackButton from '@/components/layout/BackButton';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { authApi } from '@/lib/auth';
import { useAuthStore } from '@/store/useAuthStore';
import type { ApiError } from '@/lib/api';

export default function Login() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);

  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await authApi.login({ email, motDePasse });
      setAuth(res.user, res.token);
      navigate('/home', { replace: true });
    } catch (err) {
      setError((err as ApiError).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell>
      <form onSubmit={handleSubmit} className="flex min-h-full flex-col px-6 xs:px-8 pt-6">
        <BackButton to="/" />

        <h1 className="mt-8 text-3xl font-medium tracking-tight text-white">
          Bon retour <span className="inline-block">👋</span>
        </h1>
        <p className="mb-8 mt-1 text-base font-light text-slate-400">
          Connectez-vous pour continuer
        </p>

        <div className="space-y-4">
          <Input
            label="Email"
            type="email"
            placeholder="exemple@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={<User className="h-4 w-4" strokeWidth={1.5} />}
            autoComplete="email"
            required
          />

          <Input
            label="Mot de passe"
            type={showPwd ? 'text' : 'password'}
            value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
            icon={<Lock className="h-4 w-4" strokeWidth={1.5} />}
            autoComplete="current-password"
            minLength={8}
            required
            endAdornment={
              <button
                type="button"
                onClick={() => setShowPwd((v) => !v)}
                className="text-slate-500 hover:text-slate-300"
                aria-label={showPwd ? 'Masquer' : 'Afficher'}
              >
                {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
          />
        </div>

        <div className="mb-6 mt-3 flex justify-end">
          <Link to="/forgot-password" className="text-xs font-light text-brand-400">
            Mot de passe oublié ?
          </Link>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-xs font-light text-red-300">
            {error}
          </div>
        )}

        <Button type="submit" loading={loading}>
          Se connecter
        </Button>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-800" />
          <span className="text-xs font-light text-slate-500">ou</span>
          <div className="h-px flex-1 bg-slate-800" />
        </div>

        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/60 py-3 text-sm font-normal text-slate-200"
        >
          <Fingerprint className="h-4 w-4 text-brand-400" strokeWidth={1.5} />
          Empreinte digitale
        </button>

        <p className="mt-6 pb-6 text-center text-xs font-light text-slate-500">
          Pas encore de compte ?{' '}
          <Link to="/signup" className="font-normal text-brand-400">
            S'inscrire
          </Link>
        </p>
      </form>
    </AppShell>
  );
}
