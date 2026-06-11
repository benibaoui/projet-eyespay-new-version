import {
  Camera,
  Check,
  Copy,
  Loader2,
  Mail,
  Phone,
  User,
} from 'lucide-react';
import { useRef, useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import BackButton from '@/components/layout/BackButton';
import { api, type ApiError } from '@/lib/api';
import { useAuthStore } from '@/store/useAuthStore';
import { useToast } from '@/store/useToast';

// Génère un ID court de type EYE-XXXX-XXXX depuis l'UUID
function formatEyespayId(uuid: string): string {
  const hex = uuid.replace(/-/g, '');
  const a = hex.slice(0, 4).toUpperCase();
  const b = hex.slice(4, 8).toUpperCase();
  return `EYE-${a}-${b}`;
}

// Les photos sont proxiées via Vite (/uploads → localhost:3000/uploads)
// Pas besoin d'URL absolue — le chemin relatif fonctionne en dev et en prod
function buildPhotoUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  // Déjà une URL absolue (http/https) → on la garde
  if (path.startsWith('http')) return path;
  // Chemin relatif → proxy Vite ou même serveur en prod
  return path;
}

export default function PersonalInfo() {
  const user       = useAuthStore((s) => s.user);
  const updateUser = useAuthStore((s) => s.updateUser);
  const toast      = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [nom,       setNom]       = useState(user?.nom ?? '');
  const [email,     setEmail]     = useState(user?.email ?? '');
  const [telephone, setTelephone] = useState(user?.telephone ?? '');
  const [saving,    setSaving]    = useState(false);
  const [uploading, setUploading] = useState(false);
  const [copied,    setCopied]    = useState(false);
  const [imgError,  setImgError]  = useState(false);

  const eyespayId = user ? formatEyespayId(user.id) : '—';
  const avatarUrl = buildPhotoUrl(user?.photoProfil);
  const initials  = user?.nom
    ? user.nom.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  // ── Photo upload ──────────────────────────────────────────────
  async function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    setUploading(true);
    const form = new FormData();
    form.append('photo', file);

    try {
      // Content-Type: undefined retire le header de l'instance (application/json)
      // et laisse le navigateur le définir avec le boundary multipart correct
      const { data } = await api.patch(`/users/${user.id}/photo`, form, {
        headers: { 'Content-Type': undefined },
      });
      updateUser({ photoProfil: data.photoProfil });
      setImgError(false); // reset pour afficher la nouvelle photo
      toast.success('Photo mise à jour');
    } catch (err) {
      const e = err as ApiError;
      toast.error(e.message ?? 'Erreur lors du téléchargement');
    } finally {
      setUploading(false);
      // Réinitialise l'input pour permettre de sélectionner le même fichier
      e.target.value = '';
    }
  }

  // ── Sauvegarde infos ──────────────────────────────────────────
  async function handleSave() {
    if (!user) return;
    if (!nom.trim() || !email.trim() || !telephone.trim()) {
      toast.warning('Tous les champs sont obligatoires');
      return;
    }
    setSaving(true);
    try {
      const { data } = await api.put(`/users/${user.id}`, {
        nom:       nom.trim(),
        email:     email.trim(),
        telephone: telephone.trim(),
      });
      updateUser({ nom: data.nom, email: data.email, telephone: data.telephone });
      toast.success('Informations mises à jour');
    } catch (err) {
      const e = err as ApiError;
      toast.error(e.message ?? 'Erreur lors de la mise à jour');
    } finally {
      setSaving(false);
    }
  }

  // ── Copier ID ─────────────────────────────────────────────────
  function handleCopyId() {
    navigator.clipboard.writeText(eyespayId).then(() => {
      setCopied(true);
      toast.success('ID EyesPay copié');
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const hasChanges =
    nom.trim() !== (user?.nom ?? '') ||
    email.trim() !== (user?.email ?? '') ||
    telephone.trim() !== (user?.telephone ?? '');

  return (
    <AppShell>
      <div className="flex h-full flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto scrollbar-hide pb-8">

        {/* Header */}
        <div className="px-5 pt-3 pb-4 flex items-center justify-between">
          <BackButton />
          <h2 className="text-base font-medium text-white">Informations personnelles</h2>
          <div className="w-9" />
        </div>

        {/* Photo */}
        <div className="flex flex-col items-center pt-4 pb-8">
          <div className="relative">
            <div className="w-28 h-28 rounded-3xl overflow-hidden border-2 border-emerald-500/40">
              {avatarUrl && !imgError ? (
                <img
                  src={avatarUrl}
                  alt={user?.nom}
                  className="w-full h-full object-cover"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center">
                  <span className="text-3xl font-bold text-white">{initials}</span>
                </div>
              )}
              {uploading && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <Loader2 className="w-7 h-7 text-white animate-spin" strokeWidth={2} />
                </div>
              )}
            </div>

            {/* Bouton caméra */}
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="absolute -bottom-2 -right-2 w-9 h-9 rounded-full bg-emerald-500 border-2 border-black flex items-center justify-center shadow-lg active:scale-95 transition-transform"
            >
              <Camera className="w-4 h-4 text-white" strokeWidth={1.5} />
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={handlePhotoChange}
            />
          </div>

          <p className="mt-4 text-base font-medium text-white">{user?.nom ?? '—'}</p>
          <p className="text-xs font-light text-slate-500 mt-0.5">
            Appuyez sur l'icône pour changer la photo
          </p>
        </div>

        {/* ID EyesPay */}
        <div className="mx-5 mb-6 p-4 rounded-2xl glass-green flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-medium text-emerald-400 uppercase tracking-wider mb-0.5">
              ID EyesPay
            </p>
            <p className="text-base font-semibold text-white tracking-wider">{eyespayId}</p>
          </div>
          <button
            onClick={handleCopyId}
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors ${
              copied
                ? 'bg-emerald-500 text-white'
                : 'bg-white/10 text-slate-400 active:bg-white/20'
            }`}
          >
            {copied
              ? <Check className="w-4 h-4" strokeWidth={2} />
              : <Copy className="w-4 h-4" strokeWidth={1.5} />
            }
          </button>
        </div>

        {/* Formulaire */}
        <div className="px-5 space-y-4">

          {/* Nom */}
          <div>
            <label className="text-xs font-medium text-slate-500 mb-2 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" strokeWidth={1.5} />
              Nom complet
            </label>
            <input
              value={nom}
              onChange={(e) => setNom(e.target.value)}
              placeholder="Votre nom complet"
              autoComplete="name"
              className="input-base"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-xs font-medium text-slate-500 mb-2 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
              Adresse email
            </label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="votre@email.com"
              type="email"
              inputMode="email"
              autoComplete="email"
              className="input-base"
            />
          </div>

          {/* Téléphone */}
          <div>
            <label className="text-xs font-medium text-slate-500 mb-2 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" strokeWidth={1.5} />
              Numéro de téléphone
            </label>
            <input
              value={telephone}
              onChange={(e) => setTelephone(e.target.value)}
              placeholder="+221 77 000 00 00"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              className="input-base"
            />
          </div>

          {/* Bouton enregistrer */}
          <div className="pt-2">
            <button
              onClick={handleSave}
              disabled={saving || !hasChanges}
              className="btn-primary flex items-center justify-center gap-2"
            >
              {saving
                ? <><Loader2 className="w-4 h-4 animate-spin" strokeWidth={2} /> Enregistrement…</>
                : <><Check className="w-4 h-4" strokeWidth={2} /> Enregistrer les modifications</>
              }
            </button>
          </div>

          {/* Info compte */}
          <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60 space-y-2.5">
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Infos du compte</p>
            <div className="flex justify-between items-center">
              <span className="text-sm font-light text-slate-400">Type</span>
              <span className="text-sm text-white">
                {user?.typeCompte === 'VENDEUR' ? 'Vendeur' : user?.typeCompte === 'ADMIN' ? 'Admin' : 'Client'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-light text-slate-400">Statut</span>
              <span className={`text-xs px-2.5 py-0.5 rounded-full border ${
                user?.statut === 'ACTIF'
                  ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
                  : 'bg-rose-500/10 text-rose-300 border-rose-500/20'
              }`}>
                {user?.statut === 'ACTIF' ? 'Actif' : 'Suspendu'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-light text-slate-400">Membre depuis</span>
              <span className="text-sm text-white">
                {user?.createdAt
                  ? new Date(user.createdAt).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })
                  : '—'}
              </span>
            </div>
          </div>
        </div>
      </div>
      </div>
    </AppShell>
  );
}
