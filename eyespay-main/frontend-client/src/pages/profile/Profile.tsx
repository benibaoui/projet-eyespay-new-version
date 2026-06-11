import {
  BadgeCheck,
  Check,
  ChevronRight,
  Copy,
  CreditCard,
  Fingerprint,
  Globe,
  HelpCircle,
  Lock,
  LogOut,
  PenLine,
  Scale,
  Settings,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppShell from '@/components/layout/AppShell';
import BottomNav from '@/components/layout/BottomNav';
import { useAuthStore } from '@/store/useAuthStore';
import { useToast } from '@/store/useToast';

function buildPhotoUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  if (path.startsWith('http')) return path;
  return path; // chemin relatif → proxy Vite (/uploads → localhost:3000)
}

function formatEyespayId(uuid: string): string {
  const hex = uuid.replace(/-/g, '');
  const a = hex.slice(0, 4).toUpperCase();
  const b = hex.slice(4, 8).toUpperCase();
  return `EYE-${a}-${b}`;
}

export default function Profile() {
  const navigate   = useNavigate();
  const user       = useAuthStore((s) => s.user);
  const logout     = useAuthStore((s) => s.logout);
  const toast      = useToast();
  const [copied,   setCopied]   = useState(false);
  const [imgError, setImgError] = useState(false);

  function handleLogout() {
    logout();
    navigate('/');
  }

  function handleCopyId() {
    if (!user) return;
    const id = formatEyespayId(user.id);
    navigator.clipboard.writeText(id).then(() => {
      setCopied(true);
      toast.success('ID EyesPay copié');
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const initials = user?.nom
    ? user.nom.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
    : '?';
  const avatarUrl = buildPhotoUrl(user?.photoProfil);
  const eyespayId = user ? formatEyespayId(user.id) : '—';

  return (
    <AppShell>
      <div className="relative flex h-full flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto scrollbar-hide pb-24">

          {/* Header */}
          <div className="px-5 xs:px-6 pt-4 pb-4 flex items-center justify-between">
            <h2 className="text-2xl font-medium text-white tracking-tight">Profil</h2>
            <button className="w-11 h-11 rounded-full bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-400">
              <Settings className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Profile card */}
          <div className="mx-5 xs:mx-6 p-5 rounded-3xl bg-gradient-to-br from-emerald-500/15 via-green-500/10 to-slate-900/20 border border-emerald-500/30 mb-5 relative overflow-hidden">
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-emerald-500/20 blur-3xl rounded-full pointer-events-none" />

            <div className="relative flex items-center gap-4 mb-4">
              {/* Avatar */}
              <div className="relative">
                <div className="w-20 h-20 rounded-2xl border-2 border-emerald-500/40 overflow-hidden">
                  {avatarUrl && !imgError ? (
                    <img
                      src={avatarUrl}
                      alt={user?.nom}
                      className="w-full h-full object-cover"
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center">
                      <span className="text-2xl font-bold text-white">{initials}</span>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => navigate('/profile/info')}
                  className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-emerald-500 border-2 border-slate-950 flex items-center justify-center"
                >
                  <PenLine className="w-4 h-4 text-white" strokeWidth={1.5} />
                </button>
              </div>

              {/* Infos */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-xl font-medium text-white truncate">{user?.nom ?? '—'}</h3>
                  <BadgeCheck className="w-5 h-5 text-emerald-400 shrink-0" strokeWidth={1.5} />
                </div>
                <p className="text-sm font-light text-slate-400 truncate">{user?.email ?? '—'}</p>

                {/* ID EyesPay avec bouton copier */}
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="text-xs font-mono text-slate-400">{eyespayId}</span>
                  <button
                    onClick={handleCopyId}
                    className={`w-5 h-5 rounded flex items-center justify-center transition-colors ${
                      copied
                        ? 'text-emerald-400'
                        : 'text-slate-600 active:text-emerald-400'
                    }`}
                  >
                    {copied
                      ? <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                      : <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                    }
                  </button>
                </div>

                <span className="inline-block mt-2 text-xs px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {user?.typeCompte === 'VENDEUR' ? 'Compte Vendeur' : 'Compte Premium'}
                </span>
              </div>
            </div>

            {/* Stats */}
            <div className="relative grid grid-cols-3 gap-2 pt-3 border-t border-emerald-500/20 text-center">
              <div>
                <p className="text-lg font-medium text-white">87</p>
                <p className="text-xs font-light text-slate-400">Transactions</p>
              </div>
              <div className="border-x border-slate-700/50">
                <p className="text-lg font-medium text-white">3</p>
                <p className="text-xs font-light text-slate-400">Tontines</p>
              </div>
              <div>
                <p className="text-lg font-medium text-emerald-400">90</p>
                <p className="text-xs font-light text-slate-400">Score</p>
              </div>
            </div>
          </div>

          {/* Menu */}
          <div className="px-5 xs:px-6 space-y-2">
            <SectionLabel>Mon compte</SectionLabel>
            <MenuGroup>
              <MenuItem
                icon={<User />}
                label="Informations personnelles"
                onClick={() => navigate('/profile/info')}
              />
              <MenuItem
                icon={<ShieldCheck className="text-emerald-400" />}
                label="Vérification d'identité"
                badge={<span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">Validé</span>}
              />
              <MenuItem icon={<CreditCard className="text-amber-400" />} label="Moyens de paiement" />
            </MenuGroup>

            <SectionLabel>Sécurité</SectionLabel>
            <MenuGroup>
              <MenuItem icon={<Lock className="text-rose-400" />} label="Mot de passe" />
              <MenuItem
                icon={<Fingerprint className="text-cyan-400" />}
                label="Biométrie"
                right={
                  <span className="relative w-9 h-5 rounded-full bg-emerald-500 inline-block">
                    <span className="absolute right-0.5 top-0.5 w-4 h-4 rounded-full bg-white" />
                  </span>
                }
              />
              <MenuItem
                icon={<Scale className="text-purple-400" />}
                label="Mes litiges"
                badge={<span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-300 border border-rose-500/20">1</span>}
                onClick={() => navigate('/dispute/LTG-441')}
              />
            </MenuGroup>

            <SectionLabel>Préférences</SectionLabel>
            <MenuGroup>
              <MenuItem
                icon={<Globe />}
                label="Langue"
                right={<span className="text-xs font-light text-slate-400">Français</span>}
              />
              <MenuItem icon={<HelpCircle />} label="Centre d'aide" />
              <MenuItem
                icon={<LogOut className="text-rose-400" />}
                label="Déconnexion"
                labelClass="text-rose-400"
                noChevron
                onClick={handleLogout}
              />
            </MenuGroup>

            <p className="text-center text-xs font-light text-slate-600 mt-6 mb-2">
              EyesPay v1.0.0
            </p>
          </div>
        </div>
        <BottomNav />
      </div>
    </AppShell>
  );
}

// ── Composants helpers ────────────────────────────────────────
function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-medium text-slate-500 uppercase tracking-widest px-1 mt-4 mb-1">
      {children}
    </p>
  );
}

function MenuGroup({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-slate-900/40 border border-slate-800/60 divide-y divide-slate-800/60">
      {children}
    </div>
  );
}

function MenuItem({
  icon, label, badge, right, noChevron, labelClass = 'text-slate-200', onClick,
}: {
  icon: React.ReactNode;
  label: string;
  badge?: React.ReactNode;
  right?: React.ReactNode;
  noChevron?: boolean;
  labelClass?: string;
  onClick?: () => void;
}) {
  return (
    <button className="flex items-center gap-3 p-4 w-full" onClick={onClick}>
      <div className="w-11 h-11 rounded-xl bg-slate-800/60 flex items-center justify-center text-slate-300 [&>svg]:w-5 [&>svg]:h-5 [&>svg]:stroke-[1.5]">
        {icon}
      </div>
      <span className={`flex-1 text-left text-base font-normal ${labelClass}`}>{label}</span>
      {badge}
      {right}
      {!noChevron && !right && <ChevronRight className="w-4 h-4 text-slate-500" strokeWidth={1.5} />}
      {badge && <ChevronRight className="w-4 h-4 text-slate-500" strokeWidth={1.5} />}
    </button>
  );
}
