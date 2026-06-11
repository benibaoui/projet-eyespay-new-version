import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [email,        setEmail]        = useState('');
  const [password,     setPassword]     = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading,      setLoading]      = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    setLoading(false);
    navigate('/home');
  }

  return (
    <div className="min-h-dvh bg-[#09130e] relative overflow-hidden flex items-center justify-center px-5 py-10">

      {/* Halos */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-30"
          style={{ background: 'radial-gradient(circle, #3de877 0%, transparent 65%)', filter: 'blur(60px)' }} />
        <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #3de877 0%, transparent 65%)', filter: 'blur(60px)' }} />
      </div>

      {/* Carte centrée */}
      <div className="relative z-10 w-full max-w-sm">

        {/* Logo */}
        <div className="text-center mb-10">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
            style={{ background: 'rgba(55,214,122,0.12)', border: '1.5px solid rgba(55,214,122,0.28)', boxShadow: '0 0 32px rgba(61,232,119,0.18)' }}
          >
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#37d67a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">Bon retour</h1>
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>Connectez-vous à votre compte EyesPay</p>
        </div>

        {/* Formulaire */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">

          {/* Email */}
          <div className="relative">
            <Mail size={17} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'rgba(255,255,255,0.32)' }} />
            <input
              type="email"
              placeholder="Adresse e-mail"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="input-dark pl-11"
            />
          </div>

          {/* Mot de passe */}
          <div className="relative">
            <Lock size={17} strokeWidth={1.5} className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'rgba(255,255,255,0.32)' }} />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Mot de passe"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              className="input-dark pl-11 pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword(v => !v)}
              className="absolute right-4 top-1/2 -translate-y-1/2 flex p-1 transition-opacity hover:opacity-70"
            >
              {showPassword
                ? <EyeOff size={17} strokeWidth={1.5} style={{ color: 'rgba(255,255,255,0.40)' }} />
                : <Eye    size={17} strokeWidth={1.5} style={{ color: 'rgba(255,255,255,0.40)' }} />}
            </button>
          </div>

          {/* Mot de passe oublié */}
          <div className="text-right -mt-1">
            <button type="button" className="text-[13px] font-medium transition-opacity hover:opacity-80" style={{ color: '#37d67a', background: 'none', border: 'none', cursor: 'pointer' }}>
              Mot de passe oublié ?
            </button>
          </div>

          <button type="submit" disabled={loading} className="btn-green mt-1">
            {loading ? 'Connexion…' : 'Se connecter'}
          </button>
        </form>

        {/* Séparateur */}
        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
          <span className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.30)' }}>OU</span>
          <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
        </div>

        {/* Biométrique */}
        <button type="button" className="btn-ghost flex items-center justify-center gap-2.5">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.5" strokeLinecap="round">
            <path d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04.054-.09A13.916 13.916 0 0 0 8 11a4 4 0 1 1 8 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0 0 15.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 0 0 8 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"/>
          </svg>
          Connexion biométrique
        </button>

        {/* Inscription */}
        <p className="text-center mt-8 text-sm" style={{ color: 'rgba(255,255,255,0.42)' }}>
          Pas encore de compte ?{' '}
          <button onClick={() => navigate('/signup')} className="font-semibold transition-opacity hover:opacity-80" style={{ color: '#37d67a', background: 'none', border: 'none', cursor: 'pointer' }}>
            Créer un compte
          </button>
        </p>
      </div>
    </div>
  );
}
