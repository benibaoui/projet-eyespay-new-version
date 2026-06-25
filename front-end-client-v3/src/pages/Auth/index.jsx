import React from 'react'
import { useGoogleLogin } from '@react-oauth/google'
import AppleSignin from 'react-apple-signin-auth'
import { EYESPAY, Icon, I } from '../../shared/index.jsx'
import { api, setSession, savePin, getSession, clearSession, setDemoSession } from '../../services/api.js'

const APPLE_CLIENT_ID   = import.meta.env.VITE_APPLE_CLIENT_ID   ?? 'com.eyespay.signin'
const APPLE_REDIRECT    = import.meta.env.VITE_APPLE_REDIRECT_URI ?? 'https://eyespay.app/auth/apple/callback'

const G  = EYESPAY.greenBright
const G2 = EYESPAY.greenLime

// ── Helpers ───────────────────────────────────────────────────
function fmt_phone(v) {
  const d = v.replace(/\D/g, '').slice(0, 9)
  if (d.length <= 2) return d
  if (d.length <= 5) return `${d.slice(0,2)} ${d.slice(2)}`
  return `${d.slice(0,2)} ${d.slice(2,5)} ${d.slice(5)}`
}

function initials(first, last) {
  return ((first[0] ?? '') + (last[0] ?? '')).toUpperCase() || '?'
}

// ── Fix 3 : couvre toute la barre de statut ───────────────────
// + force le fond sombre auth sur html/body/#root pour qu'aucune
//   "barre noire" (#040806) ne tranche sous le conteneur plein écran
//   (safe-area iOS, home indicator, overscroll standalone).
const AUTH_BG = '#020b05'
function useAuthTheme() {
  React.useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]')
    const prevMeta = meta?.getAttribute('content')
    meta?.setAttribute('content', AUTH_BG)

    const html = document.documentElement
    const body = document.body
    const root = document.getElementById('root')
    const prev = {
      html: html.style.background,
      body: body.style.background,
      root: root?.style.background,
    }
    html.style.background = AUTH_BG
    body.style.background = AUTH_BG
    if (root) root.style.background = AUTH_BG

    return () => {
      meta?.setAttribute('content', prevMeta ?? '#16a34a')
      html.style.background = prev.html
      body.style.background = prev.body
      if (root) root.style.background = prev.root ?? ''
    }
  }, [])
}

// ── Icônes inline supplémentaires ─────────────────────────────
const IShield    = <Icon d="M12 3 4 7v5c0 5.25 3.5 10.15 8 11.35C17.5 22.15 21 17.25 21 12V7z" size={13} stroke={1.8} />
const IGlobe     = <Icon d="M12 2a10 10 0 1 1 0 20A10 10 0 0 1 12 2zM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10A15.3 15.3 0 0 1 8 12a15.3 15.3 0 0 1 4-10z" size={13} stroke={1.4} />
const IBackspace = <Icon d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zM18 9l-6 6M12 9l6 6" size={20} stroke={1.8} />

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  )
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="rgba(255,255,255,0.9)">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
    </svg>
  )
}

function SNFlag() {
  return (
    <svg width="22" height="15" viewBox="0 0 22 15" style={{ borderRadius: 3, flexShrink: 0, display: 'block' }}>
      <rect x="0"    y="0" width="7.33" height="15" fill="#00853f" />
      <rect x="7.33" y="0" width="7.33" height="15" fill="#fdef42" />
      <rect x="14.67" y="0" width="7.33" height="15" fill="#e31b23" />
    </svg>
  )
}

// ── Orbes animées + CSS global auth ───────────────────────────
function Orbs() {
  return (
    <div style={{ position:'absolute', inset:0, overflow:'hidden', pointerEvents:'none' }}>
      <style>{`
        @keyframes drift1 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(30px,-20px) scale(1.08)} }
        @keyframes drift2 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(-20px,25px) scale(0.94)} }
        @keyframes drift3 { 0%,100%{transform:translate(0,0) scale(1)} 60%{transform:translate(15px,10px) scale(1.05)} }
        @keyframes fade_in_up { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pin_pop { 0%{transform:scale(0.7)} 60%{transform:scale(1.15)} 100%{transform:scale(1)} }
        @keyframes shake { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-8px)} 40%{transform:translateX(8px)} 60%{transform:translateX(-5px)} 80%{transform:translateX(5px)} }
        @keyframes slide_left { from{opacity:0;transform:translateX(40px)} to{opacity:1;transform:translateX(0)} }
        @keyframes pulse_ring { 0%{transform:scale(0.95);opacity:0.7} 50%{transform:scale(1.05);opacity:1} 100%{transform:scale(0.95);opacity:0.7} }
        .auth-fade  { animation: fade_in_up 0.5s ease both }
        .auth-slide { animation: slide_left 0.38s cubic-bezier(.22,1,.36,1) both }

        /* Fix 2 – textes & autofill sur fond sombre */
        .auth-page input {
          color: #fff !important;
          -webkit-text-fill-color: #fff !important;
          background-color: transparent;
          font-family: Inter, system-ui, sans-serif;
        }
        .auth-page input::placeholder { color: rgba(255,255,255,0.28) !important; }
        .auth-page input:-webkit-autofill,
        .auth-page input:-webkit-autofill:hover,
        .auth-page input:-webkit-autofill:focus {
          -webkit-box-shadow: 0 0 0 1000px #0c1f12 inset !important;
          -webkit-text-fill-color: #fff !important;
          caret-color: #fff;
        }
        .auth-page button { font-family: Inter, system-ui, sans-serif; }
      `}</style>

      <div style={{ position:'absolute', top:-120, left:-80, width:420, height:420, borderRadius:'50%',
        background:`radial-gradient(circle, ${G}22 0%, transparent 70%)`,
        animation:'drift1 8s ease-in-out infinite' }} />
      <div style={{ position:'absolute', bottom:-60, right:-100, width:340, height:340, borderRadius:'50%',
        background:`radial-gradient(circle, ${G2}18 0%, transparent 70%)`,
        animation:'drift2 11s ease-in-out infinite' }} />
      <div style={{ position:'absolute', top:'40%', right:-60, width:220, height:220, borderRadius:'50%',
        background:'radial-gradient(circle, rgba(96,165,250,0.14) 0%, transparent 70%)',
        animation:'drift3 9s ease-in-out infinite' }} />
      <svg style={{ position:'absolute', inset:0, width:'100%', height:'100%', opacity:0.04 }}>
        <defs>
          <pattern id="auth_grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="#fff" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#auth_grid)" />
      </svg>
    </div>
  )
}

// ── Primitives UI ─────────────────────────────────────────────
function BackBtn({ onBack }) {
  return (
    <button onClick={onBack} style={{
      background:'rgba(255,255,255,0.07)', border:'1px solid rgba(255,255,255,0.12)',
      borderRadius:14, width:42, height:42, display:'flex', alignItems:'center',
      justifyContent:'center', color:'#fff', cursor:'pointer', flexShrink:0,
    }}>{I.back}</button>
  )
}

function FloatInput({ label, value, onChange, type='text', autoFocus, maxLength, inputMode }) {
  const [focused, setFocused] = React.useState(false)
  const up = focused || value.length > 0
  return (
    <div style={{ position:'relative', marginBottom:14 }}>
      <label style={{
        position:'absolute', left:16, zIndex:2, pointerEvents:'none',
        transition:'all 0.18s cubic-bezier(.22,1,.36,1)',
        top: up ? 9 : '50%',
        transform: up ? 'none' : 'translateY(-50%)',
        fontSize: up ? 10 : 15,
        fontWeight: up ? 700 : 500,
        color: up ? G : 'rgba(255,255,255,0.35)',
        letterSpacing: up ? 0.6 : 0,
        textTransform: up ? 'uppercase' : 'none',
      }}>{label}</label>
      <input
        type={type} value={value}
        onChange={e => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        autoFocus={autoFocus} maxLength={maxLength} inputMode={inputMode}
        style={{
          width:'100%', boxSizing:'border-box',
          paddingTop: up ? 26 : 0, paddingBottom: up ? 10 : 0,
          paddingLeft:16, paddingRight:16, height:62, borderRadius:18,
          background: focused ? 'rgba(74,222,128,0.07)' : 'rgba(255,255,255,0.05)',
          border:`1.5px solid ${focused ? G : 'rgba(255,255,255,0.1)'}`,
          fontSize:15, fontWeight:600, outline:'none',
          transition:'all 0.2s',
          boxShadow: focused ? `0 0 0 4px ${G}18` : 'none',
        }}
      />
    </div>
  )
}

function PhoneField({ value, onChange }) {
  const [focused, setFocused] = React.useState(false)
  return (
    <div style={{ position:'relative', marginBottom:14 }}>
      <div style={{
        position:'absolute', left:14, top:'50%', transform:'translateY(-50%)',
        display:'flex', alignItems:'center', gap:8, zIndex:2, pointerEvents:'none',
      }}>
        <SNFlag />
        <span style={{ fontSize: 14, fontWeight:700, color:'rgba(255,255,255,0.65)' }}>+221</span>
        <div style={{ width:1, height:18, background:'rgba(255,255,255,0.15)' }} />
      </div>
      <input
        value={fmt_phone(value)}
        onChange={e => onChange(e.target.value.replace(/\D/g,'').slice(0,9))}
        placeholder="07 XX XX XX"
        inputMode="tel"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width:'100%', boxSizing:'border-box', height:62,
          paddingLeft:92, paddingRight:16,
          borderRadius:18, fontSize:16, fontWeight:700,
          background: focused ? 'rgba(74,222,128,0.07)' : 'rgba(255,255,255,0.05)',
          border:`1.5px solid ${focused ? G : 'rgba(255,255,255,0.1)'}`,
          outline:'none', letterSpacing:1.2,
          boxShadow: focused ? `0 0 0 4px ${G}18` : 'none',
          transition:'all 0.2s',
        }}
      />
    </div>
  )
}

const PIN_LEN = 4

function PinDots({ value, shake=false, color=G }) {
  return (
    <div style={{
      display:'flex', gap:20, justifyContent:'center', marginBottom:36,
      animation: shake ? 'shake 0.4s ease' : 'none',
    }}>
      {Array.from({length:PIN_LEN}).map((_,i) => {
        const filled = i < value.length
        return (
          <div key={i} style={{
            width:18, height:18, borderRadius:'50%',
            background: filled ? color : 'transparent',
            border:`2px solid ${filled ? color : 'rgba(255,255,255,0.22)'}`,
            boxShadow: filled ? `0 0 14px ${color}99` : 'none',
            transition:'all 0.15s',
            animation: filled ? 'pin_pop 0.18s ease' : 'none',
          }} />
        )
      })}
    </div>
  )
}

// Face ID SVG icon
const IFaceId = (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M4 17v2a1 1 0 0 0 1 1h2M17 20h2a1 1 0 0 0 1-1v-2" />
    <path d="M9 10h.01M15 10h.01" />
    <path d="M9.5 15a3.5 3.5 0 0 0 5 0" />
    <path d="M12 7v2" />
  </svg>
)

function PinPad({ onPress, onDelete, onBiometric, disabled }) {
  const [pressed, setPressed] = React.useState(null)
  const keys = ['1','2','3','4','5','6','7','8','9','bio','0','DEL']
  const down = (k) => { if (!disabled) setPressed(k) }
  const up   = ()  => setPressed(null)

  return (
    <div style={{
      display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12, padding:'0 8px',
      userSelect:'none', WebkitUserSelect:'none',
    }}>
      {keys.map((k) => {
        const isDel = k === 'DEL'
        const isBio = k === 'bio'
        const isP   = pressed === k
        const baseStyle = {
          height:70, borderRadius:22, cursor:'pointer',
          transform: isP ? 'scale(0.92)' : 'scale(1)',
          transition:'transform 0.08s, box-shadow 0.08s, background 0.08s, border-color 0.08s',
          WebkitTapHighlightColor:'transparent',
          userSelect:'none', WebkitUserSelect:'none',
          display:'flex', alignItems:'center', justifyContent:'center',
          outline:'none',
        }

        if (isBio) return onBiometric ? (
          <button key={k}
            onClick={onBiometric}
            onPointerDown={() => down(k)}
            onPointerUp={up}
            onPointerLeave={up}
            onPointerCancel={up}
            style={{
              ...baseStyle,
              background: isP ? `${G}22` : 'rgba(255,255,255,0.05)',
              border:`1.5px solid ${isP ? G : 'rgba(255,255,255,0.09)'}`,
              color: G,
              boxShadow: isP ? `0 0 20px ${G}30` : 'none',
            }}>
            {IFaceId}
          </button>
        ) : <div key={k} />

        return (
          <button key={k} disabled={disabled}
            onClick={() => { up(); isDel ? onDelete() : onPress(k) }}
            onPointerDown={() => down(k)}
            onPointerUp={up}
            onPointerLeave={up}
            onPointerCancel={up}
            style={{
              ...baseStyle,
              background: isP ? (isDel ? 'rgba(251,113,133,0.18)' : `${G}22`) : 'rgba(255,255,255,0.06)',
              border:`1.5px solid ${isP ? (isDel ? '#fb7185' : G) : 'rgba(255,255,255,0.09)'}`,
              color: isDel ? '#fb7185' : '#fff',
              fontSize:24, fontWeight:700,
              boxShadow: isP ? `0 0 20px ${isDel ? '#fb718530' : G+'30'}` : 'none',
            }}>
            {isDel ? IBackspace : k}
          </button>
        )
      })}
    </div>
  )
}

function OtpInput({ value, onChange, length=6 }) {
  const refs = Array.from({length}, () => React.useRef())
  const chars = value.split('').concat(Array(length).fill('')).slice(0,length)
  const handle = (i, val) => {
    const d = val.replace(/\D/g,'').slice(-1)
    onChange(chars.map((c,j) => j===i ? d : c).join(''))
    if (d && i < length-1) refs[i+1].current?.focus()
  }
  const handleKey = (i, e) => {
    if (e.key==='Backspace' && !chars[i] && i>0) refs[i-1].current?.focus()
  }
  return (
    <div style={{ display:'flex', gap:10, justifyContent:'center' }}>
      {chars.map((c,i) => (
        <input key={i} ref={refs[i]} value={c} maxLength={1} inputMode="numeric"
          onChange={e => handle(i, e.target.value)}
          onKeyDown={e => handleKey(i, e)}
          autoFocus={i===0}
          style={{
            width:46, height:58, borderRadius:16, textAlign:'center',
            fontSize:22, fontWeight:800,
            background: c ? `${G}14` : 'rgba(255,255,255,0.05)',
            border:`2px solid ${c ? G : 'rgba(255,255,255,0.12)'}`,
            outline:'none',
            boxShadow: c ? `0 0 12px ${G}44` : 'none',
            transition:'all 0.15s',
          }}
        />
      ))}
    </div>
  )
}

function StepBar({ step, total }) {
  return (
    <div style={{ display:'flex', gap:6, marginBottom:28 }}>
      {Array.from({length:total}).map((_,i) => (
        <div key={i} style={{
          flex:1, height:3, borderRadius:99,
          background: i < step ? G : 'rgba(255,255,255,0.12)',
          transition:'background 0.3s',
          boxShadow: i < step ? `0 0 8px ${G}66` : 'none',
        }} />
      ))}
    </div>
  )
}

function PrimaryBtn({ children, onClick, disabled }) {
  const [p, setP] = React.useState(false)
  return (
    <button onClick={onClick} disabled={disabled}
      onMouseDown={()=>setP(true)} onMouseUp={()=>setP(false)}
      onMouseLeave={()=>setP(false)} onTouchStart={()=>setP(true)} onTouchEnd={()=>setP(false)}
      style={{
        width:'100%', height:58, borderRadius:18,
        background: disabled ? 'rgba(255,255,255,0.08)' : `linear-gradient(135deg, ${G} 0%, ${G2} 100%)`,
        border:'none',
        color: disabled ? 'rgba(255,255,255,0.3)' : '#041a0d',
        fontSize:16, fontWeight:800, letterSpacing:0.2,
        cursor: disabled ? 'not-allowed' : 'pointer',
        transform: p && !disabled ? 'scale(0.97)' : 'scale(1)',
        transition:'all 0.12s',
        boxShadow: (!disabled && !p) ? `0 8px 28px ${G}44` : 'none',
        WebkitTapHighlightColor:'transparent',
      }}
    >{children}</button>
  )
}

function DemoBtn({ label = 'Accéder au dashboard en mode démo' }) {
  const [p, setP] = React.useState(false)

  const handleDemo = () => {
    clearSession()
    setDemoSession()
    window.location.reload()
  }

  return (
    <button
      onClick={handleDemo}
      onPointerDown={() => setP(true)}
      onPointerUp={() => setP(false)}
      onPointerLeave={() => setP(false)}
      style={{
        width:'100%', height:44, borderRadius:14,
        marginTop:10,
        background: p ? 'rgba(74,222,128,0.14)' : 'rgba(255,255,255,0.04)',
        border:'1px solid rgba(74,222,128,0.24)',
        color:EYESPAY.greenBright, fontSize:13, fontWeight:800,
        cursor:'pointer',
        WebkitTapHighlightColor:'transparent',
      }}
    >
      {label}
    </button>
  )
}

// ── Bouton social générique ────────────────────────────────────
function SocialBtn({ icon, label, onClick, loading }) {
  const [p, setP] = React.useState(false)
  return (
    <button
      onClick={onClick}
      disabled={loading}
      onPointerDown={() => setP(true)}
      onPointerUp={() => setP(false)}
      onPointerLeave={() => setP(false)}
      style={{
        height:54, borderRadius:16,
        border:'1.5px solid rgba(255,255,255,0.12)',
        background: p ? 'rgba(255,255,255,0.10)' : 'rgba(255,255,255,0.05)',
        color:'#fff', fontSize:14, fontWeight:700,
        cursor: loading ? 'wait' : 'pointer',
        display:'flex', alignItems:'center', justifyContent:'center', gap:10,
        transform: p ? 'scale(0.97)' : 'scale(1)',
        transition:'all 0.1s',
        WebkitTapHighlightColor:'transparent',
        opacity: loading ? 0.6 : 1,
      }}
    >
      {loading
        ? <div style={{ width:18, height:18, borderRadius:'50%', border:`2px solid ${G}`, borderTopColor:'transparent', animation:'spin_social 0.7s linear infinite' }} />
        : icon
      }
      {!loading && label}
    </button>
  )
}

// ── Bloc social Google + Apple ─────────────────────────────────
// onSuccess(sessionAlreadySet) — utilisateur existant, session déjà sauvegardée
// onNeedPhone({ provider, name, email, picture }) — nouveau utilisateur, besoin du tel
function SocialButtons({ onSuccess, onNeedPhone }) {
  const [gLoading, setGLoading] = React.useState(false)
  const [aLoading, setALoading] = React.useState(false)
  const [error, setError]       = React.useState('')

  const handleSocialResult = async ({ provider, name, email, picture }) => {
    try {
      const result = await api.socialAuth({ name, email, picture, provider })
      if (result.needsPhone) {
        onNeedPhone({ provider, name, email, picture })
      } else {
        setSession(result)
        onSuccess()
      }
    } catch (e) {
      setError(e.message || 'Connexion échouée.')
    }
  }

  // Google — récupère le profil via userinfo endpoint
  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const res  = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        })
        const user = await res.json()
        await handleSocialResult({ provider:'google', name: user.name, email: user.email, picture: user.picture })
      } catch(e) {
        setError(e.message || 'Impossible de récupérer le profil Google.')
      } finally {
        setGLoading(false)
      }
    },
    onError: () => {
      setError('Connexion Google annulée ou échouée.')
      setGLoading(false)
    },
  })

  const handleGoogle = () => {
    setError('')
    setGLoading(true)
    googleLogin()
  }

  const handleAppleSuccess = async (res) => {
    setALoading(false)
    const id  = res?.authorization?.id_token
    if (!id) { setError('Token Apple invalide.'); return }
    try {
      const payload = JSON.parse(atob(id.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))
      const name    = res?.user ? `${res.user.name?.firstName ?? ''} ${res.user.name?.lastName ?? ''}`.trim() : payload.email
      await handleSocialResult({ provider:'apple', name: name || payload.email, email: payload.email })
    } catch {
      setError('Erreur lors du traitement de la réponse Apple.')
    }
  }

  return (
    <>
      <style>{`@keyframes spin_social { to { transform: rotate(360deg) } }`}</style>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom: error ? 10 : 24 }}>
        <SocialBtn
          icon={<GoogleIcon />}
          label="Google"
          onClick={handleGoogle}
          loading={gLoading}
        />
        <AppleSignin
          authOptions={{
            clientId:    APPLE_CLIENT_ID,
            scope:       'email name',
            redirectURI: APPLE_REDIRECT,
            usePopup:    true,
          }}
          onSuccess={handleAppleSuccess}
          onError={(err) => { setALoading(false); setError('Connexion Apple échouée. Vérifiez votre configuration.'); console.error(err) }}
          render={(props) => (
            <SocialBtn
              icon={<AppleIcon />}
              label="Apple"
              onClick={() => { setError(''); setALoading(true); props.onClick() }}
              loading={aLoading}
            />
          )}
        />
      </div>
      {error && (
        <div style={{
          marginBottom:16, padding:'10px 14px', borderRadius:12,
          background:'rgba(251,113,133,0.12)', border:'1px solid rgba(251,113,133,0.3)',
          fontSize: 14, color:'#fca5a5', fontWeight:600, lineHeight:1.4,
        }}>{error}</div>
      )}
    </>
  )
}

// ── Sauvegarde user dans localStorage (profil visuel seulement) ─
function saveUser(data) {
  localStorage.setItem('eyespay_user', JSON.stringify(data))
}

// ── Boite d'erreur inline ──────────────────────────────────────
function ErrorBox({ children }) {
  return (
    <div style={{
      marginBottom:14, padding:'10px 14px', borderRadius:12,
      background:'rgba(251,113,133,0.12)', border:'1px solid rgba(251,113,133,0.3)',
      fontSize: 14, color:'#fca5a5', fontWeight:600, lineHeight:1.4,
    }}>{children}</div>
  )
}

// ── Écran de confirmation post-social ─────────────────────────
function SocialConfirm({ user, onDone }) {
  useAuthTheme()
  const parts     = (user.name ?? '').trim().split(/\s+/)
  const firstName = parts[0]  ?? ''
  const lastName  = parts.slice(1).join(' ') ?? ''

  const [editFirst, setEditFirst] = React.useState(firstName)
  const [editLast,  setEditLast]  = React.useState(lastName)
  const [phone,     setPhone]     = React.useState('')
  const [done,      setDone]      = React.useState(false)
  const [loading,   setLoading]   = React.useState(false)
  const [error,     setError]     = React.useState('')

  const hue = 140
  const ok  = editFirst.trim().length > 0 && phone.length === 9

  const handleConfirm = async () => {
    setError('')
    setLoading(true)
    try {
      const result = await api.socialAuth({
        name:     `${editFirst.trim()} ${editLast.trim()}`.trim(),
        email:    user.email  ?? '',
        picture:  user.picture ?? '',
        phone:    phone,
        provider: user.provider ?? 'google',
      })
      setSession(result)
      setDone(true)
      setTimeout(onDone, 600)
    } catch (e) {
      setError(e.message || 'Erreur lors de la création du compte.')
      setLoading(false)
    }
  }

  const TOP = 'calc(env(safe-area-inset-top,44px) + 20px)'

  return (
    <div className="auth-fade auth-page device-scroll" style={{
      position:'fixed', inset:0, display:'flex', flexDirection:'column',
      background:'#020b05', overflowY:'auto', overflowX:'hidden',
    }}>
      <Orbs />
      <div style={{ position:'relative', zIndex:2, flex:1, display:'flex', flexDirection:'column', padding:`${TOP} 24px calc(40px + env(safe-area-inset-bottom,0px))` }}>

        {/* Badge provider */}
        <div style={{ display:'flex', justifyContent:'center', marginBottom:28 }}>
          <div style={{
            display:'inline-flex', alignItems:'center', gap:8,
            padding:'6px 16px', borderRadius:999,
            background:'rgba(74,222,128,0.12)', border:`1px solid ${G}30`,
          }}>
            {user.provider === 'apple' ? <AppleIcon /> : <GoogleIcon />}
            <span style={{ fontSize: 14, fontWeight:700, color:G }}>
              Connecté via {user.provider === 'apple' ? 'Apple' : 'Google'}
            </span>
          </div>
        </div>

        {/* Avatar Google (photo ou initiales) */}
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', marginBottom:28 }}>
          {user.picture ? (
            <div style={{ position:'relative' }}>
              <img src={user.picture} alt={user.name}
                style={{ width:96, height:96, borderRadius:28, objectFit:'cover',
                  border:`2px solid ${G}44`, boxShadow:`0 0 32px ${G}33` }}
              />
              <div style={{
                position:'absolute', bottom:-6, right:-6,
                width:28, height:28, borderRadius:10,
                background: user.provider==='apple' ? '#000' : '#fff',
                display:'flex', alignItems:'center', justifyContent:'center',
                border:'2px solid #020b05',
              }}>
                {user.provider === 'apple' ? <AppleIcon /> : <GoogleIcon />}
              </div>
            </div>
          ) : (
            <AvatarPreview firstName={editFirst} lastName={editLast} hue={hue} size={96} />
          )}
          <div style={{ fontSize: 14, color:'rgba(255,255,255,0.4)', fontWeight:600, marginTop:12 }}>{user.email}</div>
        </div>

        <h2 style={{ fontSize:26, fontWeight:900, letterSpacing:-0.6, margin:'0 0 6px', color:'#fff', textAlign:'center' }}>
          Bienvenue {editFirst} !
        </h2>
        <p style={{ fontSize:14, color:'rgba(255,255,255,0.44)', textAlign:'center', marginBottom:28, lineHeight:1.5 }}>
          Vérifiez vos informations et complétez votre profil EyesPay.
        </p>

        {/* Champs éditables */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:10 }}>
          <FloatInput label="Prénom" value={editFirst} onChange={setEditFirst} />
          <FloatInput label="Nom"    value={editLast}  onChange={setEditLast} />
        </div>
        <PhoneField value={phone} onChange={setPhone} />

        {/* Info téléphone */}
        <div style={{
          display:'flex', alignItems:'flex-start', gap:8, marginBottom:24, marginTop:4,
          padding:'10px 14px', borderRadius:12,
          background:'rgba(74,222,128,0.07)', border:`1px solid ${G}22`,
        }}>
          <span style={{ color:G, flexShrink:0, marginTop:1 }}>
            <Icon d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" size={15} stroke={1.8} />
          </span>
          <p style={{ fontSize: 14, color:'rgba(255,255,255,0.5)', margin:0, lineHeight:1.5 }}>
            Votre numéro sert pour les envois, réceptions et la sécurité du compte. Google ne le fournit pas.
          </p>
        </div>

        {error && <ErrorBox>{error}</ErrorBox>}

        <div style={{ marginTop:'auto' }}>
          <PrimaryBtn onClick={handleConfirm} disabled={!ok || done || loading}>
            {loading || done ? 'Connexion en cours...' : 'Accéder à mon compte'}
          </PrimaryBtn>
        </div>
      </div>
    </div>
  )
}

// ── Feature pill avec icône SVG ───────────────────────────────
function Pill({ icon, label }) {
  return (
    <div style={{
      display:'inline-flex', alignItems:'center', gap:6,
      padding:'6px 14px', borderRadius:999,
      background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)',
    }}>
      <span style={{ color: G, display:'flex' }}>{icon}</span>
      <span style={{ fontSize: 14, fontWeight:600, color:'rgba(255,255,255,0.78)' }}>{label}</span>
    </div>
  )
}

// ════════════════════════════════════════════════════════════════
// SCREEN: WELCOME
// ════════════════════════════════════════════════════════════════
function Welcome({ onLogin, onSignup, onSocialSuccess, onSocialNeedPhone }) {
  useAuthTheme()
  return (
    <div className="auth-fade auth-page device-scroll" style={{
      position:'fixed', inset:0, display:'flex', flexDirection:'column',
      overflowY:'auto', overflowX:'hidden', background:'#020b05',
    }}>
      <Orbs />

      {/* Fix 3 – padding-top couvre la barre de statut */}
      <div style={{ padding:'calc(env(safe-area-inset-top,44px) + 18px) 24px 0', position:'relative', zIndex:2 }}>
        <div style={{
          display:'inline-flex', alignItems:'center', gap:8,
          padding:'6px 14px', borderRadius:999,
          background:'rgba(74,222,128,0.12)', border:`1px solid ${G}30`,
        }}>
          <div style={{ width:7, height:7, borderRadius:'50%', background:G, boxShadow:`0 0 8px ${G}` }} />
          <span style={{ fontSize: 14, fontWeight:700, color:G, letterSpacing:1, textTransform:'uppercase' }}>
            EyesPay · Fintech Africaine
          </span>
        </div>
      </div>

      <div style={{ padding:'32px 24px 0', position:'relative', zIndex:2, flex:1 }}>
        <div style={{ fontSize: 14, color:'rgba(255,255,255,0.4)', fontWeight:600, letterSpacing:2, textTransform:'uppercase', marginBottom:14 }}>
          La nouvelle façon de payer
        </div>
        <h1 style={{ fontSize:48, fontWeight:900, lineHeight:1.05, letterSpacing:-1.8, margin:0, color:'#fff' }}>
          Payez.<br />
          <span style={{ background:`linear-gradient(135deg, ${G} 0%, ${G2} 100%)`, WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
            Épargnez.
          </span>
          <br />Ensemble.
        </h1>
        <p style={{ marginTop:18, fontSize:15, color:'rgba(255,255,255,0.50)', lineHeight:1.6, maxWidth:280 }}>
          Envois, tontines, cashback. Tout en un. Simple, rapide, sécurisé.
        </p>

        <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginTop:20 }}>
          <Pill icon={IShield} label="Sécurisé" />
          <Pill icon={I.zap}   label="Instantané" />
          <Pill icon={IGlobe}  label="Multi-pays" />
          <Pill icon={I.users} label="Tontines" />
        </div>

        {/* Carte mockup */}
        <div style={{
          marginTop:32, borderRadius:24,
          background:'linear-gradient(135deg, rgba(74,222,128,0.18) 0%, rgba(10,52,34,0.6) 100%)',
          border:'1px solid rgba(74,222,128,0.2)', backdropFilter:'blur(20px)', padding:20,
          boxShadow:'0 24px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)',
          position:'relative', overflow:'hidden',
        }}>
          <div style={{
            position:'absolute', top:-40, right:-40, width:160, height:160, borderRadius:'50%',
            background:`radial-gradient(circle, ${G}33 0%, transparent 70%)`,
          }} />
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:16 }}>
            <div>
              <div style={{ fontSize:10, color:'rgba(255,255,255,0.48)', fontWeight:600, letterSpacing:0.8, textTransform:'uppercase' }}>Solde principal</div>
              <div style={{ fontSize:28, fontWeight:900, letterSpacing:-1, marginTop:2, color:'#fff' }}>
                2 540 800 <span style={{ fontSize:14, opacity:0.55, fontWeight:600 }}>XOF</span>
              </div>
            </div>
            <div style={{ width:44, height:44, borderRadius:14, background:G, display:'flex', alignItems:'center', justifyContent:'center', color:'#041a0d' }}>
              {I.card}
            </div>
          </div>
          <div style={{ display:'flex', gap:8 }}>
            {[{l:'Envoyé',v:'86 200',c:'rgba(255,255,255,0.5)'},{l:'Reçu',v:'128 500',c:G}].map(k=>(
              <div key={k.l} style={{ flex:1, padding:'8px 12px', borderRadius:12, background:'rgba(0,0,0,0.28)' }}>
                <div style={{ fontSize:9, color:'rgba(255,255,255,0.38)', textTransform:'uppercase', letterSpacing:0.5, fontWeight:700 }}>{k.l}</div>
                <div style={{ fontSize:14, fontWeight:800, color:k.c, marginTop:2 }}>{k.v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding:'28px 24px calc(40px + env(safe-area-inset-bottom,0px))', position:'relative', zIndex:2 }}>
        <PrimaryBtn onClick={onSignup}>Créer un compte gratuit</PrimaryBtn>

        <div style={{ display:'flex', alignItems:'center', gap:12, margin:'18px 0 14px' }}>
          <div style={{ flex:1, height:1, background:'rgba(255,255,255,0.08)' }} />
          <span style={{ fontSize: 14, color:'rgba(255,255,255,0.3)', fontWeight:600 }}>ou continuer avec</span>
          <div style={{ flex:1, height:1, background:'rgba(255,255,255,0.08)' }} />
        </div>

        <SocialButtons onSuccess={onSocialSuccess} onNeedPhone={onSocialNeedPhone} />

        <button onClick={onLogin} style={{
          width:'100%', height:54, borderRadius:18, marginTop:4,
          background:'transparent', border:'1.5px solid rgba(255,255,255,0.15)',
          color:'rgba(255,255,255,0.85)', fontSize:15, fontWeight:700,
          cursor:'pointer', WebkitTapHighlightColor:'transparent',
        }}>Se connecter avec un email</button>
        <DemoBtn />
        <p style={{ textAlign:'center', fontSize: 14, color:'rgba(255,255,255,0.26)', marginTop:16, lineHeight:1.5 }}>
          En continuant vous acceptez nos{' '}
          <span style={{ color:G, cursor:'pointer' }}>Conditions générales</span>
          {' '}et notre{' '}
          <span style={{ color:G, cursor:'pointer' }}>Politique de confidentialité</span>
        </p>
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════════════════════
// SCREEN: LOGIN
// ════════════════════════════════════════════════════════════════
function Login({ onBack, onSuccess, onSocialNeedPhone }) {
  useAuthTheme()
  const [phase,    setPhase]    = React.useState('email')
  const [email,    setEmail]    = React.useState('')
  const [password, setPassword] = React.useState('')
  const [showPwd,  setShowPwd]  = React.useState(false)
  const [loading,  setLoading]  = React.useState(false)
  const [error,    setError]    = React.useState('')

  const handleCheckEmail = async () => {
    setError('')
    setLoading(true)
    try {
      const { exists } = await api.checkEmail(email.trim())
      if (!exists) {
        setError('Aucun compte trouvé avec cette adresse email.')
      } else {
        setPhase('password')
      }
    } catch (e) {
      setError(e.message || 'Une erreur est survenue.')
    } finally {
      setLoading(false)
    }
  }

  const handleLogin = async () => {
    setError('')
    setLoading(true)
    try {
      const result = await api.login(email.trim(), password)
      setSession(result)
      onSuccess()
    } catch (e) {
      setError(e.message || 'Email ou mot de passe incorrect.')
    } finally {
      setLoading(false)
    }
  }

  const TOP = 'calc(env(safe-area-inset-top,44px) + 14px)'

  return (
    <div className="auth-slide auth-page device-scroll" style={{
      position:'fixed', inset:0, display:'flex', flexDirection:'column',
      background:'#020b05', overflowY:'auto', overflowX:'hidden',
    }}>
      <Orbs />
      <div style={{ position:'relative', zIndex:2, flex:1, display:'flex', flexDirection:'column' }}>

        <div style={{ padding:`${TOP} 24px 0`, display:'flex', alignItems:'center', gap:16, flexShrink:0 }}>
          <BackBtn onBack={phase==='password' ? ()=>{ setPassword(''); setError(''); setPhase('email') } : onBack} />
          <div>
            <div style={{ fontSize: 14, color:G, fontWeight:700, letterSpacing:1, textTransform:'uppercase' }}>
              Connexion
            </div>
            <div style={{ fontSize:22, fontWeight:800, letterSpacing:-0.5, marginTop:2, color:'#fff' }}>
              {phase==='email' ? 'Bon retour !' : 'Mot de passe'}
            </div>
          </div>
        </div>

        {phase === 'email' && (
          <div className="auth-slide" style={{ padding:'36px 24px 0' }}>
            <p style={{ fontSize:14, color:'rgba(255,255,255,0.48)', marginBottom:24, lineHeight:1.6 }}>
              Entrez votre email pour accéder à votre compte.
            </p>
            <FloatInput
              label="Adresse email"
              value={email}
              onChange={setEmail}
              type="email"
              inputMode="email"
              autoFocus
            />

            <div style={{ display:'flex', alignItems:'center', gap:12, margin:'20px 0' }}>
              <div style={{ flex:1, height:1, background:'rgba(255,255,255,0.08)' }} />
              <span style={{ fontSize: 14, color:'rgba(255,255,255,0.3)', fontWeight:600 }}>ou continuer avec</span>
              <div style={{ flex:1, height:1, background:'rgba(255,255,255,0.08)' }} />
            </div>

            <SocialButtons onSuccess={onSuccess} onNeedPhone={onSocialNeedPhone ?? onSuccess} />

            {error && <ErrorBox>{error}</ErrorBox>}

            <PrimaryBtn
              onClick={handleCheckEmail}
              disabled={!email.includes('@') || !email.includes('.') || loading}
            >
              {loading ? 'Vérification...' : 'Continuer'}
            </PrimaryBtn>
          </div>
        )}

        {phase === 'password' && (
          <div className="auth-slide" style={{ padding:'36px 24px 0', flex:1, display:'flex', flexDirection:'column' }}>
            <div style={{ display:'flex', flexDirection:'column', alignItems:'center', marginBottom:32 }}>
              <div style={{
                width:72, height:72, borderRadius:24, marginBottom:12,
                background:`linear-gradient(135deg, ${G}33, ${G2}22)`,
                border:`2px solid ${G}44`,
                display:'flex', alignItems:'center', justifyContent:'center', color:G,
              }}>
                <Icon d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" size={34} stroke={1.4} />
              </div>
              <div style={{ fontSize: 14, fontWeight:600, color:'rgba(255,255,255,0.55)' }}>{email}</div>
            </div>

            <div style={{ position:'relative' }}>
              <FloatInput
                label="Mot de passe"
                value={password}
                onChange={setPassword}
                type={showPwd ? 'text' : 'password'}
                autoFocus
              />
              <button
                onClick={() => setShowPwd(v=>!v)}
                style={{
                  position:'absolute', right:16, top:'50%', transform:'translateY(-50%)',
                  background:'none', border:'none', cursor:'pointer',
                  color:'rgba(255,255,255,0.4)', padding:0,
                }}
              >
                <Icon d={showPwd
                  ? "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22"
                  : "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"
                } size={18} stroke={1.8} />
              </button>
            </div>

            {error && <ErrorBox>{error}</ErrorBox>}

            <div style={{ flex:1 }} />
            <PrimaryBtn onClick={handleLogin} disabled={password.length < 3 || loading}>
              {loading ? 'Connexion...' : 'Se connecter'}
            </PrimaryBtn>
            <DemoBtn label="Ouvrir le dashboard en démo" />
            <button style={{
              width:'100%', marginTop:14, padding:'12px', background:'none', border:'none',
              color:'rgba(255,255,255,0.42)', fontSize: 14, fontWeight:600, cursor:'pointer',
            }}>Mot de passe oublié ?</button>
          </div>
        )}
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════════════════════
// SIGNUP STEPS
// ════════════════════════════════════════════════════════════════
function SignupStep1({ d, u, onNext, onSocialSuccess, onSocialNeedPhone, onLogin }) {
  const [loading, setLoading] = React.useState(false)
  const [emailErr, setEmailErr] = React.useState('')

  const ok = d.firstName.trim() && d.lastName.trim() && d.phone.length === 9 && d.email.includes('@') && d.email.includes('.')

  const handleContinue = async () => {
    setEmailErr('')
    setLoading(true)
    try {
      const { exists } = await api.checkEmail(d.email.trim())
      if (exists) {
        setEmailErr('Cet email est déjà associé à un compte EyesPay.')
      } else {
        onNext()
      }
    } catch {
      // En cas d'erreur réseau on laisse passer (le backend rejettera si besoin)
      onNext()
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-slide" style={{ padding:'0 24px' }}>
      <StepBar step={1} total={4} />
      <div style={{ fontSize: 14, color:G, fontWeight:700, letterSpacing:1, textTransform:'uppercase', marginBottom:8 }}>Étape 1 / 4</div>
      <h2 style={{ fontSize:28, fontWeight:900, letterSpacing:-0.8, margin:'0 0 6px', color:'#fff' }}>Créer votre compte</h2>
      <p style={{ fontSize:14, color:'rgba(255,255,255,0.44)', marginBottom:20, lineHeight:1.5 }}>
        Utilisez Google, Apple ou remplissez votre profil manuellement.
      </p>

      <SocialButtons onSuccess={onSocialSuccess} onNeedPhone={onSocialNeedPhone} />

      <div style={{ display:'flex', alignItems:'center', gap:12, margin:'4px 0 20px' }}>
        <div style={{ flex:1, height:1, background:'rgba(255,255,255,0.08)' }} />
        <span style={{ fontSize: 14, color:'rgba(255,255,255,0.3)', fontWeight:600 }}>ou avec votre email</span>
        <div style={{ flex:1, height:1, background:'rgba(255,255,255,0.08)' }} />
      </div>

      <FloatInput label="Prénom" value={d.firstName} onChange={v=>{ u({firstName:v}) }} />
      <FloatInput label="Nom de famille" value={d.lastName} onChange={v=>u({lastName:v})} />
      <PhoneField value={d.phone} onChange={v=>u({phone:v})} />
      <FloatInput label="Adresse email" value={d.email} onChange={v=>{ u({email:v}); setEmailErr('') }} type="email" inputMode="email" />

      {emailErr && (
        <div style={{ marginBottom:12 }}>
          <ErrorBox>{emailErr}</ErrorBox>
          <button onClick={onLogin} style={{
            width:'100%', height:50, borderRadius:16, marginTop:6,
            border:`1.5px solid ${G}55`, background:`${G}12`,
            color:G, fontSize:14, fontWeight:800, cursor:'pointer',
            WebkitTapHighlightColor:'transparent',
          }}>
            Se connecter →
          </button>
        </div>
      )}

      <div style={{ marginTop:8 }}>
        <PrimaryBtn onClick={handleContinue} disabled={!ok || loading}>
          {loading ? 'Vérification…' : 'Continuer →'}
        </PrimaryBtn>
      </div>
    </div>
  )
}

function SignupStep2({ d, u, onNext }) {
  const [confirm,  setConfirm]  = React.useState('')
  const [showPwd,  setShowPwd]  = React.useState(false)
  const [err,      setErr]      = React.useState('')

  const strong = d.password.length >= 8
  const match  = d.password === confirm
  const ok     = strong && match

  const handleNext = () => {
    if (!strong) { setErr('Le mot de passe doit faire au moins 8 caractères.'); return }
    if (!match)  { setErr('Les mots de passe ne correspondent pas.'); return }
    setErr('')
    onNext()
  }

  const strength = d.password.length === 0 ? 0
    : d.password.length < 6 ? 1
    : d.password.length < 8 ? 2
    : /[A-Z]/.test(d.password) && /[0-9]/.test(d.password) ? 4 : 3

  const strengthColors = ['transparent','#fb7185','#facc15','#4ade80','#22c55e']
  const strengthLabels = ['','Trop court','Faible','Bon','Fort']

  return (
    <div className="auth-slide" style={{ padding:'0 24px' }}>
      <StepBar step={2} total={4} />
      <div style={{ fontSize: 14, color:G, fontWeight:700, letterSpacing:1, textTransform:'uppercase', marginBottom:8 }}>Étape 2 / 4</div>
      <h2 style={{ fontSize:28, fontWeight:900, letterSpacing:-0.8, margin:'0 0 6px', color:'#fff' }}>Créez votre mot de passe</h2>
      <p style={{ fontSize:14, color:'rgba(255,255,255,0.44)', marginBottom:24, lineHeight:1.5 }}>
        Minimum 8 caractères. Ajoutez majuscules et chiffres pour le renforcer.
      </p>

      <div style={{ position:'relative' }}>
        <FloatInput
          label="Mot de passe"
          value={d.password}
          onChange={v=>u({password:v})}
          type={showPwd ? 'text' : 'password'}
          autoFocus
        />
        <button onClick={()=>setShowPwd(v=>!v)} style={{
          position:'absolute', right:16, top:'50%', transform:'translateY(-50%)',
          background:'none', border:'none', cursor:'pointer', color:'rgba(255,255,255,0.4)', padding:0,
        }}>
          <Icon d={showPwd ? "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24M1 1l22 22" : "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"} size={18} stroke={1.8} />
        </button>
      </div>

      {d.password.length > 0 && (
        <div style={{ marginBottom:16, marginTop:-8 }}>
          <div style={{ display:'flex', gap:4, marginBottom:6 }}>
            {[1,2,3,4].map(i => (
              <div key={i} style={{
                flex:1, height:3, borderRadius:99,
                background: i <= strength ? strengthColors[strength] : 'rgba(255,255,255,0.1)',
                transition:'background 0.3s',
              }} />
            ))}
          </div>
          {strength > 0 && (
            <div style={{ fontSize: 14, fontWeight:700, color: strengthColors[strength] }}>
              {strengthLabels[strength]}
            </div>
          )}
        </div>
      )}

      <FloatInput
        label="Confirmer le mot de passe"
        value={confirm}
        onChange={setConfirm}
        type={showPwd ? 'text' : 'password'}
      />

      {err && <ErrorBox>{err}</ErrorBox>}

      <div style={{ marginTop:8 }}>
        <PrimaryBtn onClick={handleNext} disabled={!ok}>Continuer</PrimaryBtn>
      </div>
    </div>
  )
}

function SignupStep3({ d, u, onNext }) {
  const [confirmPhase, setConfirmPhase] = React.useState(false)
  const [shake, setShake] = React.useState(false)
  const pin = confirmPhase ? d.pinConfirm : d.pin
  const set = v => confirmPhase ? u({pinConfirm:v}) : u({pin:v})

  const handlePress = k => {
    const safePin = typeof pin === 'string' ? pin : ''
    if (safePin.length >= PIN_LEN) return
    const next = safePin + k
    set(next)
    if (next.length === PIN_LEN) {
      if (!confirmPhase) {
        setTimeout(() => setConfirmPhase(true), 300)
      } else if (next === (typeof d.pin === 'string' ? d.pin : '')) {
        savePin(next)
        setTimeout(onNext, 300)
      } else {
        setShake(true)
        setTimeout(() => { u({pinConfirm:''}); setShake(false); setConfirmPhase(false) }, 700)
      }
    }
  }

  return (
    <div className="auth-slide" style={{ padding:'0 24px', display:'flex', flexDirection:'column', height:'100%', boxSizing:'border-box' }}>
      <StepBar step={3} total={4} />
      <div style={{ fontSize: 14, color:G, fontWeight:700, letterSpacing:1, textTransform:'uppercase', marginBottom:8 }}>Étape 3 / 4</div>
      <h2 style={{ fontSize:28, fontWeight:900, letterSpacing:-0.8, margin:'0 0 6px', color:'#fff' }}>
        {confirmPhase ? 'Confirmez votre PIN' : 'Créez votre PIN'}
      </h2>
      <p style={{ fontSize:14, color:'rgba(255,255,255,0.44)', marginBottom:32, lineHeight:1.5 }}>
        {confirmPhase ? 'Saisissez à nouveau pour confirmer.' : 'Choisissez un code à 4 chiffres.'}
      </p>
      <PinDots value={typeof pin === 'string' ? pin : ''} shake={shake} color={confirmPhase ? EYESPAY.blue : G} />
      <div style={{ marginTop:'auto', paddingBottom:'max(env(safe-area-inset-bottom, 24px), 24px)' }}>
        <PinPad onPress={handlePress} onDelete={() => set((typeof pin === 'string' ? pin : '').slice(0,-1))} onBiometric={null} />
      </div>
    </div>
  )
}

// Palette de couleurs pour le profil (remplace la grille d'emojis)
const PALETTE = [
  { hue:140, label:'Vert' },  { hue:220, label:'Bleu' },
  { hue:270, label:'Violet'},  { hue:30,  label:'Orange'},
  { hue:0,   label:'Rouge' },  { hue:300, label:'Rose' },
  { hue:180, label:'Cyan' },   { hue:60,  label:'Jaune'},
  { hue:120, label:'Lime' },   { hue:250, label:'Indigo'},
  { hue:15,  label:'Corail'},  { hue:200, label:'Azur' },
]

function AvatarPreview({ firstName, lastName, hue, size=88 }) {
  const init = initials(firstName || '?', lastName || '')
  const bg1 = `oklch(0.72 0.20 ${hue})`
  const bg2 = `oklch(0.50 0.22 ${(hue+30)%360})`
  const text = `oklch(0.96 0.06 ${hue})`
  return (
    <div style={{
      width:size, height:size, borderRadius:size*0.3,
      background:`linear-gradient(135deg, ${bg1}, ${bg2})`,
      display:'flex', alignItems:'center', justifyContent:'center',
      fontSize:size*0.34, fontWeight:900, color:text, letterSpacing:-0.5,
      boxShadow:`0 0 40px oklch(0.65 0.20 ${hue} / 0.4)`,
      border:`2px solid oklch(0.80 0.18 ${hue} / 0.4)`,
      animation:'pulse_ring 2.5s ease-in-out infinite',
      flexShrink:0,
    }}>{init}</div>
  )
}

function SignupStep4({ d, u, onNext }) {
  return (
    <div className="auth-slide" style={{ padding:'0 24px' }}>
      <StepBar step={4} total={4} />
      <div style={{ fontSize: 14, color:G, fontWeight:700, letterSpacing:1, textTransform:'uppercase', marginBottom:8 }}>Étape 4 / 4</div>
      <h2 style={{ fontSize:28, fontWeight:900, letterSpacing:-0.8, margin:'0 0 6px', color:'#fff' }}>Votre profil</h2>
      <p style={{ fontSize:14, color:'rgba(255,255,255,0.44)', marginBottom:24, lineHeight:1.5 }}>
        Choisissez la couleur de votre identité visuelle.
      </p>

      <div style={{ display:'flex', justifyContent:'center', marginBottom:28 }}>
        <AvatarPreview firstName={d.firstName} lastName={d.lastName} hue={d.avatarHue} />
      </div>

      <div style={{ display:'grid', gridTemplateColumns:'repeat(6,1fr)', gap:10, marginBottom:28 }}>
        {PALETTE.map(({ hue, label }) => {
          const selected = d.avatarHue === hue
          return (
            <button key={hue} onClick={()=>u({avatarHue:hue})}
              title={label}
              style={{
                aspectRatio:'1', borderRadius:14,
                background:`linear-gradient(135deg, oklch(0.72 0.20 ${hue}), oklch(0.50 0.22 ${(hue+30)%360}))`,
                border:`2.5px solid ${selected ? '#fff' : 'transparent'}`,
                cursor:'pointer',
                transform: selected ? 'scale(1.12)' : 'scale(1)',
                boxShadow: selected ? `0 0 16px oklch(0.65 0.20 ${hue} / 0.6)` : 'none',
                transition:'all 0.15s',
                WebkitTapHighlightColor:'transparent',
                display:'flex', alignItems:'center', justifyContent:'center',
              }}>
              {selected && (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              )}
            </button>
          )
        })}
      </div>

      <FloatInput label="Code de parrainage (optionnel)" value={d.referral} onChange={v=>u({referral:v})} />

      <div style={{ marginTop:8 }}>
        <PrimaryBtn onClick={onNext}>Créer mon compte</PrimaryBtn>
      </div>
    </div>
  )
}

// ── Écran succès ──────────────────────────────────────────────
function SignupSuccess({ d, onDone }) {
  const orbs = Array.from({length:16}).map((_,i) => ({
    angle: (i/16)*360,
    color: [G, G2, EYESPAY.yellow, EYESPAY.blue, EYESPAY.rose][i%5],
    dist: 70 + (i%3)*28,
    delay: (i*0.09).toFixed(2),
  }))

  const STATS = [
    { icon: I.card,  label:'Solde',    val:'0 XOF' },
    { icon: I.users, label:'Tontines', val:'0' },
    { icon: I.zap,   label:'Cashback', val:'0 XOF' },
  ]

  return (
    <div className="auth-fade auth-page" style={{
      minHeight:'100dvh', display:'flex', flexDirection:'column',
      alignItems:'center', justifyContent:'center',
      padding:'40px 24px', textAlign:'center', position:'relative',
      background:'#020b05',
    }}>
      <Orbs />
      <div style={{ position:'relative', zIndex:2 }}>
        <div style={{ position:'relative', width:140, height:140, margin:'0 auto 32px' }}>
          <div style={{
            position:'absolute', inset:-24,
            background:`radial-gradient(circle, ${G}44 0%, transparent 70%)`,
            borderRadius:'50%', animation:'pulse_ring 2s ease-in-out infinite',
          }} />
          <AvatarPreview firstName={d.firstName} lastName={d.lastName} hue={d.avatarHue} size={140} />
          {orbs.map((c,i) => {
            const tx = Math.cos((c.angle*Math.PI)/180)*c.dist
            const ty = Math.sin((c.angle*Math.PI)/180)*c.dist
            return (
              <div key={i} style={{
                position:'absolute', top:'50%', left:'50%',
                width:8, height:8, borderRadius:'50%', background:c.color,
                transform:`translate(${tx}px, ${ty}px)`,
                boxShadow:`0 0 6px ${c.color}`,
                animation:`pulse_ring 1.6s ${c.delay}s ease-in-out infinite`,
              }} />
            )
          })}
        </div>

        <div style={{ fontSize: 14, color:G, fontWeight:700, letterSpacing:1.2, textTransform:'uppercase', marginBottom:10 }}>
          Compte créé !
        </div>
        <h2 style={{ fontSize:34, fontWeight:900, letterSpacing:-1, margin:'0 0 12px', color:'#fff' }}>
          Bienvenue,<br />{d.firstName} !
        </h2>
        <p style={{ fontSize:15, color:'rgba(255,255,255,0.48)', lineHeight:1.6, maxWidth:280, margin:'0 auto 36px' }}>
          Votre compte EyesPay est prêt. Envoyez, épargnez, rejoignez des tontines.
        </p>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10, marginBottom:36, width:'100%' }}>
          {STATS.map(s => (
            <div key={s.label} style={{
              padding:'16px 8px', borderRadius:18,
              background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.09)',
            }}>
              <div style={{ color:G, display:'flex', justifyContent:'center', marginBottom:8 }}>{s.icon}</div>
              <div style={{ fontSize: 14, fontWeight:800, color:'#fff' }}>{s.val}</div>
              <div style={{ fontSize:9, color:'rgba(255,255,255,0.38)', fontWeight:600, marginTop:2, textTransform:'uppercase', letterSpacing:0.4 }}>{s.label}</div>
            </div>
          ))}
        </div>

        <PrimaryBtn onClick={onDone}>Accéder à mon compte</PrimaryBtn>
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════════════════════
// SIGNUP ORCHESTRATOR
// ════════════════════════════════════════════════════════════════
const SIGNUP_INIT = {
  firstName:'', lastName:'', phone:'', email:'',
  password:'',
  pin:'', pinConfirm:'', avatarHue:140, referral:'',
}

// Étape finale — appel réel au backend
function SignupFinal({ d, onSuccess, onBack, onLogin }) {
  const [error,   setError]   = React.useState('')
  const [loading, setLoading] = React.useState(false)
  const [done,    setDone]    = React.useState(false)
  const hasRun = React.useRef(false)

  const doRegister = React.useCallback(async () => {
    setError('')
    setLoading(true)
    try {
      const result = await api.register({
        nom:        `${d.firstName} ${d.lastName}`.trim(),
        email:      d.email,
        telephone:  d.phone,
        motDePasse: d.password,
        typeCompte: 'CLIENT',
      })
      setSession(result)
      // Sauvegarder le PIN en base (le JWT est maintenant disponible)
      if (d.pin) {
        savePin(d.pin)           // localStorage (vérification locale)
        api.setPin(d.pin).catch(() => {}) // base de données (best-effort)
      }
      setDone(true)
    } catch (e) {
      setError(e.message || 'Erreur lors de la création du compte.')
      setLoading(false)
    }
  }, [d])

  React.useEffect(() => {
    if (hasRun.current) return
    hasRun.current = true
    doRegister()
  }, [doRegister])

  if (error) return (
    <div className="auth-fade auth-page" style={{
      minHeight:'100dvh', display:'flex', flexDirection:'column', alignItems:'center',
      justifyContent:'center', padding:'40px 24px', background:'#020b05', textAlign:'center',
    }}>
      <Orbs />
      <div style={{ position:'relative', zIndex:2, width:'100%', maxWidth:340 }}>
        <div style={{ width:72, height:72, borderRadius:24, background:'rgba(251,113,133,0.15)', border:'1.5px solid #fb718560',
          display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px', color:'#fca5a5' }}>
          <Icon d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" size={32} stroke={1.6} />
        </div>
        <h2 style={{ color:'#fff', fontSize:22, fontWeight:800, margin:'0 0 12px' }}>Erreur</h2>
        <p style={{ color:'rgba(255,255,255,0.5)', fontSize:14, marginBottom:28 }}>{error}</p>
        <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
          <PrimaryBtn onClick={doRegister}>Réessayer</PrimaryBtn>
          <button onClick={onBack ?? (() => {})} style={{
            width:'100%', height:52, borderRadius:16, border:'1.5px solid rgba(255,255,255,0.15)',
            background:'transparent', color:'rgba(255,255,255,0.78)',
            fontSize:15, fontWeight:700, cursor:'pointer',
            WebkitTapHighlightColor:'transparent',
          }}>
            Retour au début
          </button>
        </div>
      </div>
    </div>
  )

  if (done) return <SignupSuccess d={d} onDone={onSuccess} />

  return (
    <div className="auth-fade auth-page" style={{
      minHeight:'100dvh', display:'flex', flexDirection:'column', alignItems:'center',
      justifyContent:'center', padding:'40px 24px', background:'#020b05', textAlign:'center',
    }}>
      <Orbs />
      <div style={{ position:'relative', zIndex:2 }}>
        <div style={{ width:56, height:56, borderRadius:'50%', border:`3px solid ${G}`,
          borderTopColor:'transparent', animation:'spin_social 0.8s linear infinite',
          margin:'0 auto 24px' }} />
        <p style={{ color:'rgba(255,255,255,0.55)', fontSize:15, fontWeight:600 }}>
          Création de votre compte...
        </p>
      </div>
    </div>
  )
}

function Signup({ onBack, onSuccess, onSocialNeedPhone, onLogin }) {
  useAuthTheme()
  const [step, setStep] = React.useState(1)
  const [d, setD] = React.useState(SIGNUP_INIT)
  const u    = patch => setD(prev => ({...prev,...patch}))
  const next = () => setStep(s=>s+1)
  const back = () => step <= 1 ? onBack() : setStep(s=>s-1)

  if (step === 5) return <SignupFinal d={d} onSuccess={onSuccess} onBack={onBack} onLogin={onLogin} />

  const STEPS = { 1:SignupStep1, 2:SignupStep2, 3:SignupStep3, 4:SignupStep4 }
  const StepComp = STEPS[step]
  const TOP = 'calc(env(safe-area-inset-top,44px) + 14px)'

  return (
    <div className="auth-page" style={{
      position:'fixed', inset:0, display:'flex', flexDirection:'column',
      background:'#020b05', overflow:'hidden',
    }}>
      <Orbs />
      <div style={{ position:'relative', zIndex:2, flex:1, display:'flex', flexDirection:'column', overflow:'hidden' }}>
        <div style={{ padding:`${TOP} 24px 28px`, display:'flex', alignItems:'center', gap:16, flexShrink:0 }}>
          <BackBtn onBack={back} />
          <div>
            <div style={{ fontSize:20, fontWeight:800, letterSpacing:-0.4, color:'#fff' }}>Créer un compte</div>
            <div style={{ fontSize: 14, color:'rgba(255,255,255,0.38)', fontWeight:600, marginTop:1 }}>
              EyesPay · Inscription gratuite
            </div>
          </div>
        </div>
        <div className="device-scroll" style={{ flex:1, minHeight:0, display:'flex', flexDirection:'column', overflowY: step === 3 ? 'hidden' : 'auto', overflowX:'hidden', paddingBottom: step === 3 ? 0 : 'calc(32px + env(safe-area-inset-bottom,0px))' }}>
          <StepComp
            d={d} u={u} onNext={next} onBack={back}
            onSocialSuccess={onSuccess}
            onSocialNeedPhone={onSocialNeedPhone}
            onLogin={onLogin}
          />
        </div>
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════════════════════
// ROOT AUTH CONTROLLER
// ════════════════════════════════════════════════════════════════
export default function AuthPage({ onSuccess }) {
  const [screen,     setScreen]     = React.useState('welcome')
  const [socialUser, setSocialUser] = React.useState(null)

  const handleSocialNeedPhone = (userData) => {
    setSocialUser(userData)
    setScreen('social_confirm')
  }

  if (screen === 'social_confirm') return <SocialConfirm user={socialUser} onDone={onSuccess} />
  if (screen === 'login')  return <Login  onBack={()=>setScreen('welcome')} onSuccess={onSuccess} onSocialNeedPhone={handleSocialNeedPhone} />
  if (screen === 'signup') return <Signup onBack={()=>setScreen('welcome')} onSuccess={onSuccess} onSocialNeedPhone={handleSocialNeedPhone} onLogin={()=>setScreen('login')} />
  return <Welcome
    onLogin={()=>setScreen('login')}
    onSignup={()=>setScreen('signup')}
    onSocialSuccess={onSuccess}
    onSocialNeedPhone={handleSocialNeedPhone}
  />
}
