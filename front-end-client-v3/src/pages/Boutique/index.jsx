import React from 'react'
import { NavContext } from '../../ctx.jsx'
import { EYESPAY } from '../../shared/index.jsx'
import { BoutiqueA } from './boutique-var-a.jsx'
import { BoutiqueC } from './boutique-var-c.jsx'
import { BoutiqueB, PaySheetB, ShareSheetB } from './boutique-var-b.jsx'

const BOUTIQUE_CSS = `
  .boutique-stage * { box-sizing: border-box; }
  .boutique-stage .scr, .boutique-stage .hs { scrollbar-width: none; -ms-overflow-style: none; }
  .boutique-stage .scr::-webkit-scrollbar, .boutique-stage .hs::-webkit-scrollbar { display: none; width: 0; height: 0; }
  .boutique-stage input::placeholder { color: rgba(255,255,255,0.36); }
  @keyframes avFade { from { opacity: 0 } to { opacity: 1 } }
  @keyframes avSlideUp { from { transform: translateY(100%) } to { transform: translateY(0) } }
`

// Les 7 maquettes sélectionnées, dans l'ordre demandé
const SCREENS = [
  { id: 'a-search',   label: 'A · Recherche persistante', Component: () => <BoutiqueA /> },
  { id: 'c-catalog',  label: 'C · Catalogue intelligent',  Component: () => <BoutiqueC /> },
  { id: 'c-ac',       label: 'C · Autocomplétion en direct', Component: () => <BoutiqueC initialQuery="sa" /> },
  { id: 'c-filters',  label: 'C · Filtres avancés',       Component: () => <BoutiqueC initialSheet={true} /> },
  { id: 'b-pay',      label: 'B · Feuille Payer',         Component: () => <BoutiqueB initialPay={true} /> },
  { id: 'b-pay-ok',   label: 'B · Paiement confirmé',     Component: () => <BoutiqueB initialPaySuccess={true} /> },
  { id: 'b-share',    label: 'B · Feuille Partager',      Component: () => <BoutiqueB initialShare={true} /> },
]

export default function Boutique() {
  const { setHideNav } = React.useContext(NavContext)
  const [active, setActive] = React.useState(null)

  React.useEffect(() => {
    setHideNav(true)
    return () => setHideNav(false)
  }, [setHideNav])

  if (active !== null) {
    const screen = SCREENS[active]
    const Comp = screen.Component
    return (
      <>
        <style>{BOUTIQUE_CSS}</style>
        <div className="boutique-stage" style={{ position: 'fixed', inset: 0, background: EYESPAY.bgDeep, fontFamily: 'Inter, sans-serif', zIndex: 10 }}>
          {/* back button overlay */}
          <div
            onClick={() => setActive(null)}
            style={{
              position: 'absolute', top: 0, left: 0, right: 0, zIndex: 200,
              height: 48, display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-start',
              pointerEvents: 'none',
            }}
          />
          <div style={{ position: 'relative', width: '100%', height: '100%' }}>
            <Comp />
          </div>
          {/* floating back pill */}
          <div
            onClick={() => setActive(null)}
            style={{
              position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)',
              zIndex: 300, padding: '6px 16px', borderRadius: 999,
              background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.15)',
              fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.7)',
              cursor: 'pointer', userSelect: 'none', whiteSpace: 'nowrap',
            }}>
            ← Retour aux maquettes
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <style>{BOUTIQUE_CSS}</style>
      <div style={{ minHeight: '100vh', background: EYESPAY.bgDeep, fontFamily: 'Inter, sans-serif', color: '#fff', padding: '0 0 40px' }}>

        {/* header */}
        <div style={{ padding: '60px 20px 24px' }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: EYESPAY.greenBright, textTransform: 'uppercase', letterSpacing: 1, marginBottom: 8 }}>Boutique Améliorée</div>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, letterSpacing: -0.8, lineHeight: 1.15 }}>Marché Akwaba</h1>
          <p style={{ margin: '8px 0 0', fontSize: 13.5, color: EYESPAY.textMuted, lineHeight: 1.5 }}>7 maquettes sélectionnées — appuie pour ouvrir en plein écran</p>
        </div>

        {/* cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '0 16px' }}>
          {SCREENS.map((s, i) => {
            const variant = s.id.split('-')[0].toUpperCase()
            const varColors = { A: EYESPAY.greenBright, B: EYESPAY.blue, C: EYESPAY.yellow }
            const col = varColors[variant] || EYESPAY.greenBright
            return (
              <div
                key={s.id}
                onClick={() => setActive(i)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  padding: '16px 18px', borderRadius: 18,
                  background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`,
                  cursor: 'pointer', transition: 'background .15s',
                }}>
                <div style={{ width: 44, height: 44, borderRadius: 14, background: `${col}1a`, border: `1px solid ${col}44`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 16, fontWeight: 800, color: col }}>{variant}</span>
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14.5, fontWeight: 700, color: '#fff' }}>{s.label}</div>
                  <div style={{ fontSize: 11.5, color: EYESPAY.textMuted, marginTop: 2 }}>Maquette {i + 1} / {SCREENS.length}</div>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}
