import React, { useEffect } from 'react'
import { HashRouter, Routes, Route, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google'
import { EYESPAY, I } from './shared/index.jsx'
import { NavContext } from './ctx.jsx'
import { useSwipeBack } from './services/useSwipeBack.js'
import { hasValidSession, clearSession, getPin } from './services/api.js'
import { CallProvider } from './services/CallContext.jsx'
import { IncomingCallScreen } from './pages/Conversation/IncomingCall.jsx'

import Auth from './pages/Auth/index.jsx'
import Home from './pages/Home/index.jsx'
import Messages from './pages/Messages/index.jsx'
import Send from './pages/Send/index.jsx'
import ReceivePay from './pages/ReceivePay/index.jsx'
import Tontine from './pages/Tontine/index.jsx'
import QrPreview from './pages/QrPreview/index.jsx'
import Recharge from './pages/Recharge/index.jsx'
import WalletHistory from './pages/WalletHistory/index.jsx'
import Profile from './pages/Profile/index.jsx'
import Notifications from './pages/Notifications/index.jsx'
import Investissements from './pages/Investissements/index.jsx'
import Avis from './pages/Avis/index.jsx'
import TransactionDetail from './pages/TransactionDetail/index.jsx'
import InterfaceChoice, { UI_CHOSEN_KEY } from './pages/InterfaceChoice/index.jsx'

const accent = EYESPAY.greenBright

// ── PIN_LEN ────────────────────────────────────────────────────
const PIN_LEN = 4

// ── PinLock : écran de déverrouillage au démarrage ─────────────
function PinLock({ onUnlock }) {
  const G = EYESPAY.greenBright
  const [pin, setPin] = React.useState('')
  const [shake, setShake] = React.useState(false)
  const [attempts, setAttempts] = React.useState(0)
  const [pressed, setPressed] = React.useState(null)
  const locked = React.useRef(false) // évite les double-validations

  const storedUser = React.useMemo(() => {
    try { return JSON.parse(localStorage.getItem('eyespay_user') ?? '{}') } catch { return {} }
  }, [])
  const firstName = storedUser.firstName || 'Bienvenue'

  const handlePress = (k) => {
    if (locked.current) return
    setPin(prev => {
      if (prev.length >= PIN_LEN) return prev
      const next = prev + k
      if (next.length === PIN_LEN) {
        const stored = getPin()
        if (next === stored) {
          locked.current = true
          setTimeout(onUnlock, 220)
        } else {
          setAttempts(a => a + 1)
          setShake(true)
          setTimeout(() => { setShake(false) }, 600)
          return next // montrer brièvement les 4 dots rouges, reset via useEffect
        }
      }
      return next
    })
  }

  // Reset le PIN après le shake
  React.useEffect(() => {
    if (!shake) return
    const t = setTimeout(() => setPin(''), 600)
    return () => clearTimeout(t)
  }, [shake])

  const handleDelete = () => {
    if (locked.current) return
    setPin(prev => prev.slice(0, -1))
  }

  const KEYS = ['1','2','3','4','5','6','7','8','9','','0','DEL']

  return (
    <>
      <style>{`
        @keyframes pinShake {
          0%,100%{transform:translateX(0)}
          20%{transform:translateX(-10px)}
          40%{transform:translateX(10px)}
          60%{transform:translateX(-6px)}
          80%{transform:translateX(6px)}
        }
      `}</style>
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        display: 'flex', flexDirection: 'column',
        background: '#020b05', fontFamily: 'Inter, system-ui, sans-serif',
        color: '#fff', overflow: 'hidden',
      }}>
        {/* orbes de fond */}
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', top: -120, left: -80, width: 420, height: 420, borderRadius: '50%', background: `radial-gradient(circle, ${G}22 0%, transparent 70%)` }} />
          <div style={{ position: 'absolute', bottom: -60, right: -100, width: 340, height: 340, borderRadius: '50%', background: `radial-gradient(circle, ${EYESPAY.greenLime}18 0%, transparent 70%)` }} />
        </div>

        {/* Zone supérieure : avatar + dots */}
        <div style={{
          position: 'relative', zIndex: 1,
          flex: 1, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          paddingTop: 'env(safe-area-inset-top, 44px)',
        }}>
          <div style={{
            width: 80, height: 80, borderRadius: 26,
            background: `linear-gradient(135deg, ${G}, ${EYESPAY.greenLime})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 32, fontWeight: 900, color: '#041a0d',
            marginBottom: 18, boxShadow: `0 0 40px ${G}44`,
          }}>
            {(firstName[0] ?? '?').toUpperCase()}
          </div>

          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.5, marginBottom: 4 }}>
            Bonjour, {firstName}
          </div>
          <div style={{ fontSize: 13, color: EYESPAY.textMuted, fontWeight: 600, marginBottom: 36 }}>
            Entrez votre code PIN pour continuer
          </div>

          {/* Dots */}
          <div style={{
            display: 'flex', gap: 22, justifyContent: 'center',
            animation: shake ? 'pinShake 0.5s ease' : 'none',
          }}>
            {Array.from({ length: PIN_LEN }).map((_, i) => {
              const filled = i < pin.length
              const color = shake ? EYESPAY.rose : G
              return (
                <div key={i} style={{
                  width: 18, height: 18, borderRadius: '50%',
                  background: filled ? color : 'transparent',
                  border: `2px solid ${filled ? color : 'rgba(255,255,255,0.22)'}`,
                  boxShadow: filled ? `0 0 14px ${color}99` : 'none',
                  transition: 'background 0.12s, border-color 0.12s, box-shadow 0.12s',
                }} />
              )
            })}
          </div>

          {attempts > 0 && (
            <div style={{ marginTop: 18, fontSize: 13, color: EYESPAY.rose, fontWeight: 700 }}>
              PIN incorrect · {attempts} tentative{attempts > 1 ? 's' : ''}
            </div>
          )}
        </div>

        {/* Zone inférieure : clavier — remplit jusqu'en bas */}
        <div style={{
          position: 'relative', zIndex: 1,
          padding: '0 20px',
          paddingBottom: 'max(env(safe-area-inset-bottom, 20px), 20px)',
          flexShrink: 0,
          background: '#020b05',
        }}>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3,1fr)',
            gap: 10, userSelect: 'none', WebkitUserSelect: 'none',
          }}>
            {KEYS.map((k, idx) => {
              if (k === '') return <div key={`empty-${idx}`} />
              const isDel = k === 'DEL'
              const isP = pressed === k
              return (
                <button key={k}
                  onPointerDown={(e) => { e.preventDefault(); setPressed(k) }}
                  onPointerUp={(e) => { e.preventDefault(); setPressed(null); isDel ? handleDelete() : handlePress(k) }}
                  onPointerLeave={() => setPressed(null)}
                  onPointerCancel={() => setPressed(null)}
                  style={{
                    height: 68, borderRadius: 20, border: 'none',
                    background: isP
                      ? (isDel ? 'rgba(251,113,133,0.22)' : `${G}22`)
                      : (isDel ? 'rgba(251,113,133,0.07)' : 'rgba(255,255,255,0.06)'),
                    outline: `1.5px solid ${isP ? (isDel ? EYESPAY.rose : G) : (isDel ? 'rgba(251,113,133,0.18)' : 'rgba(255,255,255,0.09)')}`,
                    color: isDel ? EYESPAY.rose : '#fff',
                    fontSize: isDel ? 14 : 24, fontWeight: 700,
                    cursor: 'pointer', WebkitTapHighlightColor: 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transform: isP ? 'scale(0.93)' : 'scale(1)',
                    transition: 'transform 0.07s, background 0.07s',
                    fontFamily: 'Inter, system-ui, sans-serif',
                    touchAction: 'none',
                  }}>
                  {isDel ? (
                    <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
                      <path d="M7 0h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7L0 8z" fill="none" stroke={EYESPAY.rose} strokeWidth="1.5" strokeLinejoin="round"/>
                      <path d="M10 5l5 5M15 5l-5 5" stroke={EYESPAY.rose} strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  ) : k}
                </button>
              )
            })}
          </div>

          <button
            onPointerDown={e => e.preventDefault()}
            onClick={() => { clearSession(); window.location.reload() }}
            style={{
              width: '100%', marginTop: 12, padding: 13, borderRadius: 14,
              background: 'transparent', border: '1px solid rgba(255,255,255,0.10)',
              color: EYESPAY.textMuted, fontSize: 13, fontWeight: 700,
              cursor: 'pointer', WebkitTapHighlightColor: 'transparent',
              fontFamily: 'Inter, system-ui, sans-serif',
            }}>
            Se connecter avec un autre compte
          </button>
        </div>
      </div>
    </>
  )
}

const NAV_ITEMS = [
  { to: '/',         icon: I.home,    label: 'Accueil' },
  { to: '/messages', icon: I.send,    label: 'Messages' },
  { to: '/avis',     icon: I.shop,    label: 'Avis' },
  { to: '/qr',       icon: I.scan,    label: 'Scanner' },
  { to: '/profile',  icon: I.user,    label: 'Profil' },
  { to: '/tontine',  icon: I.users,   label: 'Tontines' },
]

function BottomNav() {
  const { pathname } = useLocation()

  return (
    <div style={{
      position: 'fixed', bottom: 0, left: 0, right: 0,
      display: 'flex', justifyContent: 'center',
      padding: '0 16px calc(18px + env(safe-area-inset-bottom, 0px))',
      zIndex: 100,
      pointerEvents: 'none',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 4, padding: 6,
        background: 'rgba(20, 35, 28, 0.72)',
        backdropFilter: 'blur(24px) saturate(150%)',
        border: '1px solid rgba(255,255,255,0.10)',
        borderRadius: 999,
        boxShadow: '0 16px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.10)',
        pointerEvents: 'all',
      }}>
        {NAV_ITEMS.map((item) => {
          const isActive = item.to === '/' ? pathname === '/' : pathname.startsWith(item.to)
          return (
            <NavLink
              key={item.to}
              to={item.to}
              style={{ textDecoration: 'none' }}
            >
              <div style={{
                height: 48, padding: '0 20px', borderRadius: 999,
                display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2,
                background: isActive ? '#fff' : 'transparent',
                color: isActive ? '#0a1410' : 'rgba(255,255,255,0.7)',
                boxShadow: isActive ? `0 6px 16px ${accent}66, inset 0 0 0 2px ${accent}44` : 'none',
                transition: 'all 0.2s',
                whiteSpace: 'nowrap',
              }}>
                {item.icon}
                {isActive && (
                  <span style={{ fontSize: 8, fontWeight: 800, letterSpacing: 0.4, color: '#0a1410', lineHeight: 1 }}>
                    {item.label}
                  </span>
                )}
              </div>
            </NavLink>
          )
        })}
      </div>
    </div>
  )
}

function useScrollTheme() {
  const { pathname } = useLocation()

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]')
    if (!meta) return

    window.scrollTo(0, 0)
    meta.setAttribute('content', '#16a34a')

    const update = () => {
      const y = window.scrollY
      if (y <= 10) {
        meta.setAttribute('content', '#16a34a')
      } else {
        const t = Math.min((y - 10) / 70, 1)
        const r = Math.round(22  + (4  - 22)  * t)
        const g = Math.round(163 + (8  - 163) * t)
        const b = Math.round(74  + (6  - 74)  * t)
        meta.setAttribute('content', `rgb(${r},${g},${b})`)
      }
    }

    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [pathname])
}

// Onglets racines (barre du bas) : pas de retour arrière par balayage.
const ROOT_TABS = ['/', '/messages', '/avis', '/qr', '/profile', '/tontine']

function Layout({ children }) {
  useScrollTheme()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [hideNav, setHideNav] = React.useState(false)

  // Balayage gauche → droite = page précédente, sauf sur les onglets racines
  // (et hors overlays messagerie, qui gèrent leur propre balayage).
  useSwipeBack(() => {
    if (!ROOT_TABS.includes(pathname)) navigate(-1)
  })

  return (
    <NavContext.Provider value={{ hideNav, setHideNav }}>
      <div style={{
        minHeight: '100%',
        background: EYESPAY.bgDeep,
        fontFamily: 'Inter, system-ui, sans-serif',
        color: EYESPAY.text,
        overflowX: 'hidden',
      }}>
        <div style={{ paddingBottom: hideNav ? 0 : 'calc(100px + env(safe-area-inset-bottom, 0px))' }}>
          {children}
        </div>
        {!hideNav && <BottomNav />}
      </div>
    </NavContext.Provider>
  )
}

function MainApp() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/send" element={<Send />} />
        <Route path="/receive" element={<ReceivePay />} />
        <Route path="/tontine" element={<Tontine />} />
        <Route path="/qr" element={<QrPreview />} />
        <Route path="/recharge" element={<Recharge />} />
        <Route path="/wallet" element={<WalletHistory />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/investissements" element={<Investissements />} />
        <Route path="/avis" element={<Avis />} />
        <Route path="/transaction/:id" element={<TransactionDetail />} />
      </Routes>
    </Layout>
  )
}

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID ?? ''

export function logout() {
  clearSession()
  window.location.reload()
}

export default function App() {
  const [authed,     setAuthed]     = React.useState(() => hasValidSession())
  const [needChoice, setNeedChoice] = React.useState(false)
  // PIN lock : actif si session valide + PIN enregistré
  const [locked,     setLocked]     = React.useState(() => hasValidSession() && !!getPin())

  const handleAuthSuccess = () => {
    const isFirst = !localStorage.getItem(UI_CHOSEN_KEY)
    setNeedChoice(isFirst)
    setLocked(false)   // vient de se connecter → pas de lock immédiat
    setAuthed(true)
  }

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <HashRouter>
        <CallProvider>
          <IncomingCallScreen />
          {!authed
            ? <Auth onSuccess={handleAuthSuccess} />
            : locked
              ? <PinLock onUnlock={() => setLocked(false)} />
              : needChoice
                ? <InterfaceChoice onDone={() => setNeedChoice(false)} />
                : <MainApp />
          }
        </CallProvider>
      </HashRouter>
    </GoogleOAuthProvider>
  )
}
