import React, { useEffect } from 'react'
import { HashRouter, Routes, Route, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google'
import { EYESPAY, I, Icon, PageLoader } from './shared/index.jsx'
import { NavContext, AppReadyContext } from './ctx.jsx'
import { useSwipeBack } from './services/useSwipeBack.js'
import { hasValidSession, clearSession, getPin, getSession, api, getProfileCache, saveProfileCache } from './services/api.js'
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
import Avis from './pages/Avis/index.jsx'
import TransactionDetail from './pages/TransactionDetail/index.jsx'
import Boutique from './pages/Boutique/index.jsx'
import InterfaceChoice, { UI_CHOSEN_KEY, UI_MODE_KEY } from './pages/InterfaceChoice/index.jsx'
import { mergeOnboardingFromBackend } from './pages/Home/onboarding.js'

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

// ── Dock 07 · Fusion · Bento Bloom LIVE ───────────────────────
const BENTO_TILES = [
  { icon: I.home,  label: 'Accueil',       sub: 'Wallet',         span: 2, hue: 145, to: '/' },
  { icon: I.send,  label: 'Messages',      sub: 'Conversations',   hue: 215, to: '/messages' },
  { icon: I.scan,  label: 'Scanner',       sub: 'QR / paiement',   hue: 165, to: '/qr' },
  { icon: I.shop,  label: 'Avis & Achats', sub: 'Boutiques',       span: 2, hue: 350, to: '/avis' },
  { icon: I.users, label: 'Tontines',      sub: 'Cercles actifs',  hue: 280, to: '/tontine' },
  { icon: I.user,  label: 'Profil',        sub: 'Mon compte',      hue: 45,  to: '/profile' },
  { icon: I.bell,  label: 'Alertes',       sub: 'Notifications',   hue: 28,  to: '/notifications' },
]

// Onglets accessibles par swipe (dans l'ordre gauche → droite)
const SWIPE_TABS = ['/', '/messages', '/avis']

const glassFill   = 'rgba(12, 22, 18, 0.62)'
const glassBorder = '1px solid rgba(255,255,255,0.12)'
const glassShadow = '0 18px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.10)'

function BottomNav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [open, setOpen] = React.useState(false)

  // ── Swipe horizontal sur le pill ──────────────────────────
  const swipeRef = React.useRef(null)
  const swipeStart = React.useRef(null)

  const currentSwipeIdx = SWIPE_TABS.findIndex(t =>
    t === '/' ? pathname === '/' : pathname.startsWith(t)
  )
  const inSwipeTabs = currentSwipeIdx !== -1

  React.useEffect(() => {
    const el = swipeRef.current
    if (!el) return

    function onTouchStart(e) {
      swipeStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
    }
    function onTouchEnd(e) {
      if (!swipeStart.current) return
      const dx = e.changedTouches[0].clientX - swipeStart.current.x
      const dy = e.changedTouches[0].clientY - swipeStart.current.y
      swipeStart.current = null
      // Swipe horizontal minimum 52px, pas trop vertical (< 40px)
      if (Math.abs(dx) < 52 || Math.abs(dy) > 40) return
      if (open) { setOpen(false); return }
      const idx = SWIPE_TABS.findIndex(t =>
        t === '/' ? pathname === '/' : pathname.startsWith(t)
      )
      if (dx < 0 && idx < SWIPE_TABS.length - 1) navigate(SWIPE_TABS[idx + 1])
      if (dx > 0 && idx > 0) navigate(SWIPE_TABS[idx - 1])
    }

    el.addEventListener('touchstart', onTouchStart, { passive: true })
    el.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('touchend', onTouchEnd)
    }
  }, [pathname, open, navigate])

  const isHome = pathname === '/'
  const isMsgs = pathname.startsWith('/messages')

  return (
    <>
      {/* Scrim */}
      <div
        onClick={() => setOpen(false)}
        style={{
          position: 'fixed', inset: 0, zIndex: 98,
          background: 'radial-gradient(70% 60% at 50% 100%, rgba(4,8,6,0.88) 0%, rgba(4,8,6,0.55) 50%, rgba(4,8,6,0.12) 100%)',
          backdropFilter: open ? 'blur(14px)' : 'blur(0px)',
          WebkitBackdropFilter: open ? 'blur(14px)' : 'blur(0px)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity .32s, backdrop-filter .32s, -webkit-backdrop-filter .32s',
          cursor: open ? 'pointer' : 'default',
        }}
      />

      {/* Bento bloom */}
      <div style={{
        position: 'fixed',
        left: 14, right: 14,
        bottom: `calc(env(safe-area-inset-bottom, 18px) + 84px)`,
        zIndex: 99,
        transformOrigin: '50% 100%',
        transform: open ? 'scale(1) translateY(0)' : 'scale(0.88) translateY(24px)',
        opacity: open ? 1 : 0,
        pointerEvents: open ? 'auto' : 'none',
        transition: 'transform .4s cubic-bezier(.34,1.4,.64,1), opacity .28s',
      }}>
        <div
          onClick={() => { setOpen(false); navigate('/') }}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '10px 14px', borderRadius: 16, marginBottom: 10,
            background: 'rgba(12,22,18,0.72)',
            backdropFilter: 'blur(28px) saturate(160%)',
            WebkitBackdropFilter: 'blur(28px) saturate(160%)',
            border: '1px solid rgba(255,255,255,0.10)',
            color: EYESPAY.textSoft, fontSize: 13, cursor: 'pointer',
            boxShadow: '0 16px 30px rgba(0,0,0,0.42)',
          }}>
          {I.search}
          <span>Rechercher…</span>
          <span style={{ marginLeft: 'auto', fontFamily: 'JetBrains Mono, monospace', fontSize: 10, padding: '2px 5px', borderRadius: 5, background: 'rgba(255,255,255,0.10)', color: '#fff' }}>⌘K</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
          {BENTO_TILES.map((t, i) => {
            const isActive = t.to === '/' ? pathname === '/' : pathname.startsWith(t.to)
            return (
              <div key={i}
                onClick={() => { setOpen(false); navigate(t.to) }}
                style={{
                  gridColumn: t.span === 2 ? 'span 2' : 'span 1',
                  padding: 12, height: 82, borderRadius: 18, cursor: 'pointer',
                  background: isActive
                    ? `linear-gradient(140deg, oklch(0.48 0.18 ${t.hue}), oklch(0.26 0.12 ${t.hue}))`
                    : `linear-gradient(140deg, oklch(0.38 0.14 ${t.hue}), oklch(0.20 0.08 ${t.hue}))`,
                  border: isActive
                    ? `1px solid oklch(0.55 0.20 ${t.hue} / 0.55)`
                    : `1px solid oklch(0.45 0.14 ${t.hue} / 0.35)`,
                  display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                  boxShadow: `0 10px 22px oklch(0.38 0.14 ${t.hue} / 0.28)`,
                  transform: open ? 'translateY(0)' : 'translateY(14px)',
                  opacity: open ? 1 : 0,
                  transition: `transform .42s cubic-bezier(.34,1.4,.64,1) ${90 + i * 36}ms, opacity .28s ${90 + i * 36}ms`,
                  WebkitTapHighlightColor: 'transparent',
                }}>
                <div style={{
                  width: 30, height: 30, borderRadius: 9,
                  background: isActive ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.12)',
                  color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {React.cloneElement(t.icon, { ...t.icon.props, size: 15 })}
                </div>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: -0.2, color: '#fff' }}>{t.label}</div>
                  <div style={{ fontSize: 9.5, color: 'rgba(255,255,255,0.60)', marginTop: 1 }}>{t.sub}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Pill dock */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: `0 16px calc(18px + env(safe-area-inset-bottom, 0px))`,
        gap: 6,
        zIndex: 100,
        pointerEvents: 'none',
      }}>
        {/* Indicateur de position swipe — visible seulement sur les onglets swipables */}
        {inSwipeTabs && !open && (
          <div style={{
            display: 'flex', gap: 5, alignItems: 'center',
            pointerEvents: 'none',
            opacity: 0.7,
          }}>
            {SWIPE_TABS.map((_, i) => (
              <div key={i} style={{
                height: 3, borderRadius: 999,
                width: i === currentSwipeIdx ? 18 : 6,
                background: i === currentSwipeIdx ? accent : 'rgba(255,255,255,0.28)',
                transition: 'width .28s cubic-bezier(.3,.8,.3,1), background .28s',
              }} />
            ))}
          </div>
        )}

        <div ref={swipeRef} style={{
          display: 'flex', alignItems: 'center', gap: 4, padding: 6,
          background: glassFill,
          backdropFilter: 'blur(28px) saturate(160%)',
          WebkitBackdropFilter: 'blur(28px) saturate(160%)',
          border: glassBorder, borderRadius: 999, boxShadow: glassShadow,
          pointerEvents: 'all',
          touchAction: 'pan-y',
        }}>
          {/* Accueil */}
          <NavLink to="/" style={{ textDecoration: 'none' }}>
            <div style={{
              height: 44, padding: isHome ? '0 14px 0 10px' : '0 14px',
              borderRadius: 999, display: 'flex', alignItems: 'center', gap: 6,
              background: isHome ? `linear-gradient(140deg, #fff, oklch(0.94 0.12 145))` : 'transparent',
              color: isHome ? '#06231a' : 'rgba(255,255,255,0.72)',
              boxShadow: isHome ? `0 6px 16px ${accent}55, inset 0 0 0 2px ${accent}33` : 'none',
              transition: 'all .28s cubic-bezier(.3,.8,.3,1)', whiteSpace: 'nowrap',
            }}>
              {React.cloneElement(I.home, { ...I.home.props, size: 18 })}
              {isHome && <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: -0.2 }}>Accueil</span>}
            </div>
          </NavLink>

          {/* Messages */}
          <NavLink to="/messages" style={{ textDecoration: 'none' }}>
            <div style={{
              height: 44, padding: isMsgs ? '0 14px 0 10px' : '0 14px',
              borderRadius: 999, display: 'flex', alignItems: 'center', gap: 6,
              background: isMsgs ? `linear-gradient(140deg, #fff, oklch(0.94 0.12 145))` : 'transparent',
              color: isMsgs ? '#06231a' : 'rgba(255,255,255,0.72)',
              boxShadow: isMsgs ? `0 6px 16px ${accent}55, inset 0 0 0 2px ${accent}33` : 'none',
              transition: 'all .28s cubic-bezier(.3,.8,.3,1)', whiteSpace: 'nowrap',
            }}>
              {React.cloneElement(I.send, { ...I.send.props, size: 18 })}
              {isMsgs && <span style={{ fontSize: 12, fontWeight: 800, letterSpacing: -0.2 }}>Messages</span>}
            </div>
          </NavLink>

          {/* Bouton central morphing — grid → X */}
          <div onClick={() => setOpen(o => !o)} style={{
            width: 48, height: 48, cursor: 'pointer',
            borderRadius: open ? '50%' : 14,
            background: open ? '#fff' : `linear-gradient(140deg, ${EYESPAY.greenLime}, ${accent})`,
            color: '#06231a',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: open ? '0 6px 14px rgba(0,0,0,0.4)' : `0 8px 22px ${accent}66`,
            transition: 'all .32s cubic-bezier(.3,.8,.3,1)',
            position: 'relative',
            WebkitTapHighlightColor: 'transparent',
          }}>
            <div style={{
              position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
              opacity: open ? 0 : 1,
              transform: open ? 'rotate(45deg) scale(0.6)' : 'none',
              transition: 'all .28s',
            }}>
              {React.cloneElement(I.grid, { ...I.grid.props, size: 19, stroke: 2.2 })}
            </div>
            <div style={{
              position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
              opacity: open ? 1 : 0,
              transform: open ? 'none' : 'rotate(-45deg) scale(0.6)',
              transition: 'all .28s',
            }}>
              <Icon d="M6 6 18 18M6 18 18 6" size={19} stroke={2.6} />
            </div>
          </div>

          {/* Scanner */}
          <NavLink to="/qr" style={{ textDecoration: 'none' }}>
            <div style={{
              height: 44, width: 48,
              borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: pathname.startsWith('/qr') ? accent : 'rgba(255,255,255,0.72)',
              transition: 'color .2s',
            }}>
              {React.cloneElement(I.scan, { ...I.scan.props, size: 18 })}
            </div>
          </NavLink>

          {/* Profil */}
          <NavLink to="/profile" style={{ textDecoration: 'none' }}>
            <div style={{
              height: 44, width: 48,
              borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: pathname.startsWith('/profile') ? accent : 'rgba(255,255,255,0.72)',
              transition: 'color .2s',
            }}>
              {React.cloneElement(I.user, { ...I.user.props, size: 18 })}
            </div>
          </NavLink>
        </div>
      </div>
    </>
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

function Layout({ children, onReady }) {
  useScrollTheme()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [hideNav, setHideNav] = React.useState(false)

  useSwipeBack(() => {
    if (!ROOT_TABS.includes(pathname)) navigate(-1)
  })

  return (
    <NavContext.Provider value={{ hideNav, setHideNav }}>
      <AppReadyContext.Provider value={{ onReady: onReady ?? (() => {}) }}>
        <div style={{
          minHeight: '100dvh',
          minHeight: '-webkit-fill-available',
          background: EYESPAY.bgDeep,
          fontFamily: 'Inter, system-ui, sans-serif',
          color: EYESPAY.text,
          overflowX: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}>
          <div style={{ flex: 1 }}>
            {children}
          </div>
          {!hideNav && <BottomNav />}
        </div>
      </AppReadyContext.Provider>
    </NavContext.Provider>
  )
}

function MainApp({ onReady }) {
  return (
    <Layout onReady={onReady}>
      <Routes>
        <Route path="/" element={<Home onReady={onReady} />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/send" element={<Send />} />
        <Route path="/receive" element={<ReceivePay />} />
        <Route path="/tontine" element={<Tontine />} />
        <Route path="/qr" element={<QrPreview />} />
        <Route path="/recharge" element={<Recharge />} />
        <Route path="/wallet" element={<WalletHistory />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/avis" element={<Avis />} />
        <Route path="/transaction/:id" element={<TransactionDetail />} />
        <Route path="/boutique" element={<Boutique />} />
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
  const [locked,     setLocked]     = React.useState(() => hasValidSession() && !!getPin())

  // Le splash reste visible jusqu'à ce que Home appelle onReady()
  // "pending" = splash allumé, "done" = splash éteint avec fade
  // Si on recharge avec une session valide et non verrouillée, on part en "pending"
  const [splash, setSplash] = React.useState(() => {
    const hasSession = hasValidSession()
    const isLocked   = hasSession && !!getPin()
    const chosen     = localStorage.getItem(UI_CHOSEN_KEY) === '1'
    // splash initial seulement si on va directement dans MainApp (ni login, ni lock, ni choix)
    return (hasSession && !isLocked && chosen) ? 'pending' : 'done'
  })
  const [splashFading, setSplashFading] = React.useState(false)
  const splashLabel = React.useRef('Chargement…')

  const fallbackTimer = React.useRef(null)

  const closeSplash = React.useCallback(() => {
    if (fallbackTimer.current) { clearTimeout(fallbackTimer.current); fallbackTimer.current = null }
    setSplashFading(true)
    setTimeout(() => { setSplash('done'); setSplashFading(false) }, 380)
  }, [])

  const armFallback = React.useCallback((ms = 6000) => {
    if (fallbackTimer.current) clearTimeout(fallbackTimer.current)
    fallbackTimer.current = setTimeout(closeSplash, ms)
  }, [closeSplash])

  // Fallback pour le splash initial (démarrage avec session déjà valide)
  React.useEffect(() => {
    if (splash === 'pending') armFallback(6000)
    return () => { if (fallbackTimer.current) clearTimeout(fallbackTimer.current) }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []) // une seule fois au montage

  const handleAuthSuccess = () => {
    // 1. Vérifier d'abord le cache local (réponse instantanée)
    const cachedProfile = getProfileCache()
    const localChosen   = localStorage.getItem(UI_CHOSEN_KEY) === '1'
    const uiChosen      = cachedProfile?.ui_chosen ?? localChosen

    splashLabel.current = 'Connexion en cours'
    setSplashFading(false)

    if (!uiChosen) {
      // Pas encore choisi son interface → montrer InterfaceChoice sans splash
      setSplash('done')
      setNeedChoice(true)
    } else {
      setSplash('pending')
      setNeedChoice(false)
      armFallback(6000)
    }
    setLocked(false)
    setAuthed(true)

    // 2. Charger le profil backend en arrière-plan
    const { userId } = getSession()
    if (userId) {
      api.getUserProfile(userId).then(profile => {
        saveProfileCache(profile)
        // Synchroniser ui_mode depuis backend vers localStorage
        if (profile?.ui_chosen) {
          localStorage.setItem(UI_CHOSEN_KEY, '1')
          if (profile.ui_mode) localStorage.setItem(UI_MODE_KEY, profile.ui_mode)
        }
        // Merger l'état onboarding backend dans localStorage
        if (profile?.onboarding) {
          mergeOnboardingFromBackend(profile.onboarding)
        }
      }).catch(() => { /* silencieux — le backend profile n'est pas critique */ })
    }
  }

  const handleChoiceDone = () => {
    splashLabel.current = 'Préparation de votre espace'
    setSplash('pending')
    setSplashFading(false)
    setNeedChoice(false)
    armFallback(6000)
  }

  const handlePinUnlock = () => {
    splashLabel.current = 'Déverrouillage'
    setSplash('pending')
    setSplashFading(false)
    setLocked(false)
    armFallback(5000)
  }

  const showSplash = splash === 'pending' || splashFading

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <HashRouter>
        <CallProvider>
          <IncomingCallScreen />

          {!authed
            ? <Auth onSuccess={handleAuthSuccess} />
            : locked
              ? <PinLock onUnlock={handlePinUnlock} />
              : needChoice
                ? <InterfaceChoice onDone={handleChoiceDone} />
                : <MainApp onReady={closeSplash} />
          }

          {/* Splash superposé — couvre le montage de MainApp */}
          {showSplash && (
            <div style={{
              position: 'fixed', inset: 0, zIndex: 9800,
              opacity: splashFading ? 0 : 1,
              transition: splashFading ? 'opacity 0.38s ease' : 'none',
              pointerEvents: splashFading ? 'none' : 'all',
            }}>
              <PageLoader label={splashLabel.current} accent={EYESPAY.greenBright} />
            </div>
          )}
        </CallProvider>
      </HashRouter>
    </GoogleOAuthProvider>
  )
}
