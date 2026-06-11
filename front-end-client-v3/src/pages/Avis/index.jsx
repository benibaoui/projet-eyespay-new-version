import React from 'react'
import { useNavigate } from 'react-router-dom'
import { EYESPAY, NavProvider, useNav } from './data.jsx'
import { NavContext } from '../../ctx.jsx'
import { NavDrawer, DiscoverScreen, ForYouScreen, AchatsScreen } from './feed.jsx'
import { PurchaseScreen } from './detail.jsx'
import { BoutiqueScreen, ProductScreen } from './shop.jsx'
import { ProfileScreen } from './profile.jsx'
import { CommentsSheet, PaySheet, SearchScreen, ComposeScreen, MediaViewer } from './flows.jsx'
import { useAvisData } from './store.jsx'

// ════════════════════════════════════════════════════════════
// Avis & Achats — point d'entrée intégré à front-end-client-v3
// Reprend fidèlement le prototype "Avis & Achats" (eyespay-new-design)
// avec son propre routeur en pile, monté plein écran sur la route /avis.
// ════════════════════════════════════════════════════════════

const SCREENS = {
  discover: DiscoverScreen,
  foryou: ForYouScreen,
  achats: AchatsScreen,
  purchase: PurchaseScreen,
  boutique: BoutiqueScreen,
  product: ProductScreen,
  profile: ProfileScreen,
  search: SearchScreen,
  compose: ComposeScreen,
}

// Styles/keyframes propres à la section (équivalent du <style> du prototype)
const AVIS_CSS = `
  .avis-stage * { box-sizing: border-box; }
  .avis-stage .scr, .avis-stage .hs { scrollbar-width: none; -ms-overflow-style: none; }
  .avis-stage .scr::-webkit-scrollbar, .avis-stage .hs::-webkit-scrollbar { display: none; width: 0; height: 0; }
  .avis-stage input::placeholder, .avis-stage textarea::placeholder { color: rgba(255,255,255,0.34); }
  @keyframes avFade { from { opacity: 0 } to { opacity: 1 } }
  @keyframes avSlideUp { from { transform: translateY(100%) } to { transform: translateY(0) } }
  @keyframes avPop { 0% { transform: scale(0.3); opacity: 0 } 100% { transform: scale(1); opacity: 1 } }
  @keyframes avSpin { to { transform: rotate(360deg) } }
`

function Toast({ msg }) {
  return (
    <div style={{
      position: 'absolute', left: '50%', bottom: 40, transform: 'translateX(-50%)', zIndex: 95,
      padding: '11px 20px', borderRadius: 999, fontSize: 13.5, fontWeight: 700, color: '#06231a',
      background: EYESPAY.greenBright, boxShadow: '0 12px 30px rgba(0,0,0,0.5)', animation: 'avPop .25s ease',
      whiteSpace: 'nowrap',
    }}>{msg}</div>
  )
}

function LoadingState() {
  return (
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', gap: 14, background: EYESPAY.bgDeep, color: '#fff' }}>
      <div style={{ width: 38, height: 38, borderRadius: '50%', border: `3px solid ${EYESPAY.cardLine}`,
        borderTopColor: EYESPAY.greenBright, animation: 'avSpin 0.8s linear infinite' }} />
      <div style={{ fontSize: 13, color: EYESPAY.textMuted, fontWeight: 600 }}>Chargement de la communauté…</div>
    </div>
  )
}

function Router({ dataStatus }) {
  const nav = useNav()
  const Comp = SCREENS[nav.top.screen] || DiscoverScreen
  // Premier chargement : on attend les vraies données avant le premier rendu.
  if (dataStatus === 'loading' || dataStatus === 'idle') {
    return (
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: EYESPAY.bgDeep }}>
        <LoadingState />
      </div>
    )
  }
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: EYESPAY.bgDeep }}>
      <div key={nav.depth + ':' + nav.top.screen} style={{ position: 'absolute', inset: 0 }}>
        <Comp params={nav.top.params} />
      </div>
      <NavDrawer />
      {nav.sheet && (nav.sheet.type === 'comments'
        ? <CommentsSheet params={nav.sheet.params} />
        : nav.sheet.type === 'media'
        ? <MediaViewer params={nav.sheet.params} />
        : <PaySheet params={nav.sheet.params} />)}
      {nav.toast && <Toast msg={nav.toast} />}
    </div>
  )
}

export default function Avis() {
  const navigate = useNavigate()
  const { setHideNav } = React.useContext(NavContext)
  const dataStatus = useAvisData()  // charge les vraies boutiques/produits/avis

  // Section plein écran : on masque la barre de navigation globale pendant
  // qu'on est dans Avis & Achats, et on la restaure en sortant.
  React.useEffect(() => {
    setHideNav(true)
    return () => setHideNav(false)
  }, [setHideNav])

  return (
    <div className="avis-stage" style={{
      position: 'fixed', inset: 0, background: EYESPAY.bgDeep,
      fontFamily: 'Inter, system-ui, sans-serif', color: '#fff', overflow: 'hidden',
    }}>
      <style>{AVIS_CSS}</style>
      <NavProvider initial="discover" onExit={() => navigate('/')}>
        <Router dataStatus={dataStatus} />
      </NavProvider>
    </div>
  )
}
