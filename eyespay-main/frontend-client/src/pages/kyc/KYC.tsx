import { BookOpen, Camera, Car, CheckCircle2, CreditCard, Info } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppShell from '@/components/layout/AppShell';
import BackButton from '@/components/layout/BackButton';
import Button from '@/components/ui/Button';
import StepDots from '@/components/ui/StepDots';

type DocType = 'CNI' | 'PASSEPORT' | 'PERMIS';

const DOCS = [
  { id: 'CNI' as DocType, label: "Carte Nationale d'Identité", icon: CreditCard },
  { id: 'PASSEPORT' as DocType, label: 'Passeport', icon: BookOpen },
  { id: 'PERMIS' as DocType, label: 'Permis de conduire', icon: Car },
];

export default function KYC() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<DocType>('CNI');

  return (
    <AppShell>
      <div className="flex min-h-full flex-col px-6 pt-6 pb-6">
        <div className="flex items-center justify-between mb-6">
          <BackButton to="/signup" />
          <button
            onClick={() => navigate('/home')}
            className="text-xs font-light text-slate-500"
          >
            Passer
          </button>
        </div>

        <h1 className="text-2xl font-medium tracking-tight text-white mb-1">
          Vérification d'identité
        </h1>
        <p className="text-sm font-light text-slate-400 mb-6">
          Sécurisez votre compte en 2 minutes
        </p>

        <StepDots total={3} current={1} className="mb-7" />

        <p className="text-xs font-light text-slate-500 mb-3">Type de document</p>
        <div className="space-y-2 mb-6">
          {DOCS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setSelected(id)}
              className={`w-full flex items-center gap-3 p-3.5 rounded-xl border transition ${
                selected === id
                  ? 'border-emerald-500/40 bg-emerald-500/10'
                  : 'border-slate-800 bg-slate-900/40'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                  selected === id ? 'bg-emerald-500/20' : 'bg-slate-800'
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${selected === id ? 'text-emerald-300' : 'text-slate-400'}`}
                  strokeWidth={1.5}
                />
              </div>
              <span
                className={`flex-1 text-left text-sm ${
                  selected === id ? 'font-medium text-white' : 'font-normal text-slate-300'
                }`}
              >
                {label}
              </span>
              {selected === id && (
                <CheckCircle2 className="w-5 h-5 text-emerald-400" strokeWidth={1.5} />
              )}
            </button>
          ))}
        </div>

        {/* Upload zone */}
        <div className="border-2 border-dashed border-slate-800 rounded-2xl p-5 text-center mb-4">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-slate-900 flex items-center justify-center mb-3">
            <Camera className="w-6 h-6 text-emerald-400" strokeWidth={1.5} />
          </div>
          <p className="text-sm font-medium text-white mb-1">Photo recto-verso</p>
          <p className="text-xs font-light text-slate-500">Format JPG ou PNG · Max 5 Mo</p>
        </div>

        {/* Info */}
        <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 flex gap-2 mb-6">
          <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" strokeWidth={1.5} />
          <p className="text-xs font-light text-amber-200/80">
            Une selfie vidéo vous sera demandée à l'étape suivante.
          </p>
        </div>

        <Button onClick={() => navigate('/home')}>Continuer</Button>
      </div>
    </AppShell>
  );
}
