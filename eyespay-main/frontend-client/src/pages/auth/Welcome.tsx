import { Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AppShell from '@/components/layout/AppShell';
import Button from '@/components/ui/Button';

/**
 * Écran 01 — Onboarding / Bienvenue
 * Source : mobile-user-mockups.html, section "01 — Onboarding & Authentification"
 */
export default function Welcome() {
  const navigate = useNavigate();

  return (
    <AppShell>
      <div className="relative flex h-full min-h-full flex-col">
        {/* Glow */}
        <div className="pointer-events-none absolute left-0 right-0 top-0 h-2/3 bg-[radial-gradient(ellipse_at_center,rgba(22,163,74,0.28),transparent_70%)] opacity-60" />

        {/* Contenu central */}
        <div className="relative flex flex-1 flex-col items-center justify-center px-8 xs:px-12 text-center">
          <div className="mb-8 flex h-28 w-28 items-center justify-center rounded-3xl bg-brand-gradient shadow-2xl shadow-brand-500/40">
            <Eye className="h-14 w-14 text-white" strokeWidth={1.5} />
          </div>
          <h1 className="mb-3 text-4xl font-medium tracking-tight text-white">
            Bienvenue sur EyesPay
          </h1>
          <p className="mb-10 text-base font-light leading-relaxed text-slate-400">
            Envoyez de l'argent, payez vos achats et créez des tontines en toute sécurité avec votre regard.
          </p>

          {/* Carrousel dots (placeholder, écran statique) */}
          <div className="mb-12 flex gap-2">
            <span className="h-1.5 w-6 rounded-full bg-brand-500" />
            <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
            <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
          </div>
        </div>

        {/* CTAs */}
        <div className="relative space-y-3 px-6 xs:px-8 pb-10">
          <Button onClick={() => navigate('/signup')}>Commencer</Button>
          <Button variant="secondary" onClick={() => navigate('/login')}>
            J'ai déjà un compte
          </Button>
        </div>
      </div>
    </AppShell>
  );
}
