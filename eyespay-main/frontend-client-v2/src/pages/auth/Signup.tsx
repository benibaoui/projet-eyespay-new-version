import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Lock, Eye, EyeOff, ArrowLeft, Check } from 'lucide-react';

const STEPS = ['Identité', 'Contact', 'Sécurité'];

function pwdStrength(pwd: string) {
  if (pwd.length === 0) return null;
  if (pwd.length < 5)   return { label: 'Faible', color: '#f43f5e', pct: 33 };
  if (pwd.length < 9)   return { label: 'Moyen',  color: '#fbbf24', pct: 66 };
  return                       { label: 'Fort',   color: '#37d67a', pct: 100 };
}

export default function Signup() {
  const navigate = useNavigate();
  const [step,        setStep]        = useState(0);
  const [accountType, setAccountType] = useState<'Particulier' | 'Marchand'>('Particulier');
  const [nom,         setNom]         = useState('');
  const [email,       setEmail]       = useState('');
  const [telephone,   setTelephone]   = useState('');
  const [password,    setPassword]    = useState('');
  const [confirm,     setConfirm]     = useState('');
  const [showPwd,     setShowPwd]     = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading,     setLoading]     = useState(false);

  const strength = pwdStrength(password);
  const pwdMatch = confirm.length > 0 && password === confirm;

  async function handleNext(e: React.FormEvent) {
    e.preventDefault();
    if (step < 2) { setStep(s => s + 1); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    setLoading(false);
    navigate('/home');
  }

  return (
    <div className="min-h-dvh bg-[#09130e] relative overflow-hidden flex items-center justify-center px-5 py-10">

      {/* Halos */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-25"
          style={{ background: 'radial-gradient(circle, #3de877 0%, transparent 65%)', filter: 'blur(60px)' }} />
        <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[500px] h-[350px] rounded-full opacity-18"
          style={{ background: 'radial-gradient(circle, #3de877 0%, transparent 65%)', filter: 'blur(60px)' }} />
      </div>

      <div className="relative z-10 w-full max-w-sm flex flex-col">

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => (step > 0 ? setStep(s => s - 1) : navigate('/'))}
            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all hover:opacity-80 active:scale-90"
            style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.09)' }}
          >
            <ArrowLeft size={17} strokeWidth={1.6} style={{ color: 'rgba(255,255,255,0.70)' }} />
          </button>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">Créer un compte</h1>
            <p className="text-[13px] mt-0.5" style={{ color: 'rgba(255,255,255,0.42)' }}>Étape {step + 1} sur {STEPS.length}</p>
          </div>
        </div>

        {/* Progress */}
        <div className="flex items-center gap-2 mb-8">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center gap-2 flex-1 last:flex-none">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0 transition-all duration-300"
                style={{
                  background: i < step ? '#37d67a' : i === step ? 'rgba(55,214,122,0.16)' : 'rgba(255,255,255,0.07)',
                  border:     i === step ? '1.5px solid #37d67a' : i < step ? 'none' : '1px solid rgba(255,255,255,0.10)',
                  color:      i < step ? '#09130e' : i === step ? '#37d67a' : 'rgba(255,255,255,0.30)',
                }}
              >
                {i < step ? <Check size={13} strokeWidth={3} /> : i + 1}
              </div>
              {i < STEPS.length - 1 && (
                <div className="flex-1 h-[2px] rounded-full transition-all duration-300"
                  style={{ background: i < step ? '#37d67a' : 'rgba(255,255,255,0.08)' }} />
              )}
            </div>
          ))}
        </div>

        {/* Titre étape */}
        <p className="text-base font-semibold text-white mb-5">
          {step === 0 && 'Vos informations'}
          {step === 1 && 'Coordonnées'}
          {step === 2 && 'Sécurisez votre compte'}
        </p>

        <form onSubmit={handleNext} className="flex flex-col gap-3">

          {/* Étape 0 */}
          {step === 0 && (
            <>
              <div className="relative">
                <User size={17} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'rgba(255,255,255,0.32)' }} />
                <input type="text" placeholder="Nom complet" value={nom} onChange={e => setNom(e.target.value)} required className="input-dark pl-11" />
              </div>

              <div className="mt-1">
                <p className="text-[13px] mb-3" style={{ color: 'rgba(255,255,255,0.42)' }}>Type de compte</p>
                <div className="flex gap-3">
                  {(['Particulier', 'Marchand'] as const).map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setAccountType(type)}
                      className="flex-1 py-3.5 rounded-2xl text-sm font-semibold transition-all duration-150"
                      style={{
                        background: accountType === type ? 'rgba(55,214,122,0.12)' : 'rgba(255,255,255,0.05)',
                        border:     accountType === type ? '1.5px solid rgba(55,214,122,0.40)' : '1px solid rgba(255,255,255,0.08)',
                        color:      accountType === type ? '#37d67a' : 'rgba(255,255,255,0.45)',
                      }}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Étape 1 */}
          {step === 1 && (
            <>
              <div className="relative">
                <Mail size={17} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'rgba(255,255,255,0.32)' }} />
                <input type="email" placeholder="Adresse e-mail" value={email} onChange={e => setEmail(e.target.value)} required className="input-dark pl-11" />
              </div>
              <div className="relative">
                <Phone size={17} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'rgba(255,255,255,0.32)' }} />
                <input type="tel" placeholder="Numéro de téléphone" value={telephone} onChange={e => setTelephone(e.target.value)} required className="input-dark pl-11" />
              </div>
            </>
          )}

          {/* Étape 2 */}
          {step === 2 && (
            <>
              <div className="relative">
                <Lock size={17} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'rgba(255,255,255,0.32)' }} />
                <input type={showPwd ? 'text' : 'password'} placeholder="Mot de passe" value={password} onChange={e => setPassword(e.target.value)} required className="input-dark pl-11 pr-12" />
                <button type="button" onClick={() => setShowPwd(v => !v)} className="absolute right-4 top-1/2 -translate-y-1/2 flex p-1 hover:opacity-70 transition-opacity">
                  {showPwd ? <EyeOff size={17} strokeWidth={1.5} style={{ color: 'rgba(255,255,255,0.40)' }} /> : <Eye size={17} strokeWidth={1.5} style={{ color: 'rgba(255,255,255,0.40)' }} />}
                </button>
              </div>

              {strength && (
                <div className="-mt-1">
                  <div className="h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.08)' }}>
                    <div className="h-full rounded-full transition-all duration-300" style={{ width: `${strength.pct}%`, background: strength.color }} />
                  </div>
                  <p className="text-[11px] mt-1.5 font-medium" style={{ color: strength.color }}>{strength.label}</p>
                </div>
              )}

              <div className="relative">
                <Lock size={17} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'rgba(255,255,255,0.32)' }} />
                <input
                  type={showConfirm ? 'text' : 'password'}
                  placeholder="Confirmer le mot de passe"
                  value={confirm}
                  onChange={e => setConfirm(e.target.value)}
                  required
                  className="input-dark pl-11 pr-12"
                  style={{ borderColor: confirm.length > 0 && !pwdMatch ? 'rgba(244,63,94,0.50)' : undefined }}
                />
                <button type="button" onClick={() => setShowConfirm(v => !v)} className="absolute right-4 top-1/2 -translate-y-1/2 flex p-1 hover:opacity-70 transition-opacity">
                  {showConfirm ? <EyeOff size={17} strokeWidth={1.5} style={{ color: 'rgba(255,255,255,0.40)' }} /> : <Eye size={17} strokeWidth={1.5} style={{ color: 'rgba(255,255,255,0.40)' }} />}
                </button>
              </div>

              {confirm.length > 0 && !pwdMatch && (
                <p className="text-[12px] -mt-1" style={{ color: '#f43f5e' }}>Les mots de passe ne correspondent pas</p>
              )}
            </>
          )}

          <button type="submit" disabled={loading || (step === 2 && confirm.length > 0 && !pwdMatch)} className="btn-green mt-3">
            {loading ? 'Création du compte…' : step < 2 ? 'Continuer' : 'Créer mon compte'}
          </button>
        </form>

        <p className="text-center mt-6 text-sm" style={{ color: 'rgba(255,255,255,0.40)' }}>
          Déjà un compte ?{' '}
          <button onClick={() => navigate('/')} className="font-semibold hover:opacity-80 transition-opacity" style={{ color: '#37d67a', background: 'none', border: 'none', cursor: 'pointer' }}>
            Se connecter
          </button>
        </p>
      </div>
    </div>
  );
}
