import React from 'react'

// ─── Brand tokens ────────────────────────────────────────────
export const EYESPAY = {
  // surfaces
  bgDeep: '#040806',
  bgPanel: '#0a1410',
  cardLine: 'rgba(255,255,255,0.08)',
  cardFill: 'rgba(255,255,255,0.04)',
  // greens — vivid, harmonized via oklch around L0.85 C0.20 H140-160
  greenDeep: '#0d4a2e',
  greenMid: '#16a34a',
  greenBright: '#4ade80',
  greenLime: '#a3e635',
  greenSoft: '#86efac',
  // accents
  yellow: '#facc15',
  yellowSoft: '#fde68a',
  rose: '#fb7185',
  blue: '#60a5fa',
  // type
  text: '#ffffff',
  textSoft: 'rgba(255,255,255,0.62)',
  textMuted: 'rgba(255,255,255,0.40)',
  textDim: 'rgba(255,255,255,0.28)',
  // gradient signature
  aurora: 'radial-gradient(120% 90% at 30% 10%, #4ade80 0%, #16a34a 32%, #0a3522 58%, #040806 95%)',
  auroraBright: 'radial-gradient(110% 80% at 20% 0%, #a3e635 0%, #4ade80 28%, #16a34a 55%, #0a3522 85%)',
}

// ─── Inline SVG icons (stroke-based, 24×24, currentColor) ─────
export function Icon({ d, size = 22, stroke = 1.6, style = {} }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0, ...style }}>
      <path d={d} />
    </svg>
  )
}

// Lucide-inspired silhouettes (re-drawn, simple)
export const I = {
  search: <Icon d="M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM20 21l-3.5-3.5" />,
  grid:   <Icon d="M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z" />,
  bell:   <Icon d="M6 8a6 6 0 0 1 12 0v5l1.5 3h-15L6 13zM10 19a2 2 0 0 0 4 0" />,
  plus:   <Icon d="M12 5v14M5 12h14" />,
  minus:  <Icon d="M5 12h14" />,
  arrowUR:<Icon d="M7 17 17 7M9 7h8v8" />,
  arrowDL:<Icon d="M17 7 7 17M15 17H7v-8" />,
  send:   <Icon d="m22 2-7 20-4-9-9-4 20-7z" />,
  qr:     <Icon d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 14h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2z" />,
  scan:   <Icon d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M4 17v2a1 1 0 0 0 1 1h2M17 20h2a1 1 0 0 0 1-1v-2M3 12h18" />,
  card:   <Icon d="M3 7h18v10H3zM3 11h18" />,
  bank:   <Icon d="M3 9 12 4l9 5M5 11v7M9 11v7M15 11v7M19 11v7M3 21h18" />,
  users:  <Icon d="M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a6 6 0 0 1 12 0M16 4a4 4 0 0 1 0 8M22 21a6 6 0 0 0-4-5.66" />,
  home:   <Icon d="M3 11 12 4l9 7v9h-6v-6h-6v6H3z" />,
  swap:   <Icon d="m7 4 4 4-4 4M17 12l-4-4 4-4M17 20l-4-4 4-4M7 12l4 4-4 4" />,
  chart:  <Icon d="M3 21h18M5 17V9M10 17V5M15 17v-7M20 17v-4" />,
  user:   <Icon d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" />,
  chev:   <Icon d="m9 6 6 6-6 6" />,
  chevD:  <Icon d="m6 9 6 6 6-6" />,
  back:   <Icon d="m15 6-6 6 6 6" />,
  arrowL: <Icon d="m15 6-6 6 6 6" />,
  filter: <Icon d="M3 5h18l-7 9v5l-4 2v-7z" />,
  more:   <Icon d="M5 12h.01M12 12h.01M19 12h.01" stroke={2.6} />,
  eye:    <Icon d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />,
  sparkle:<Icon d="M12 3v6M12 15v6M3 12h6M15 12h6M5.5 5.5l4 4M14.5 14.5l4 4M5.5 18.5l4-4M14.5 9.5l4-4" stroke={1.4} />,
  shop:   <Icon d="M4 8h16l-1 12H5zM8 8V5a4 4 0 0 1 8 0v3" />,
  calendar:<Icon d="M3 6h18v15H3zM3 10h18M8 3v5M16 3v5" />,
  zap:    <Icon d="M13 2 4 14h7l-1 8 9-12h-7z" />,
}

// ─── Color-coded avatar circle from a name ────────────────────
export function Avatar({ name, size = 40, ring = '#0a1410' }) {
  const init = (name || '?').split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
  // Hash to pick a hue
  let h = 0
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 360
  const bg1 = `oklch(0.78 0.18 ${h})`
  const bg2 = `oklch(0.55 0.20 ${(h + 30) % 360})`
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: `linear-gradient(135deg, ${bg1}, ${bg2})`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: '#fff', fontWeight: 700, fontSize: size * 0.36,
      fontFamily: 'Inter, sans-serif', letterSpacing: -0.5,
      border: `2px solid ${ring}`,
      boxShadow: '0 4px 12px rgba(0,0,0,0.35)',
      flexShrink: 0,
    }}>{init}</div>
  )
}

// Compact XOF formatter
export function fmt(n) {
  const sign = n < 0 ? '-' : ''
  const abs = Math.abs(n)
  return sign + abs.toLocaleString('fr-FR').replace(/ /g, ' ')
}

// Smooth catmull-rom path for charts
export function smoothPath(points) {
  if (points.length < 2) return ''
  let d = `M ${points[0][0]} ${points[0][1]}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] || points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] || p2
    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2[0]} ${p2[1]}`
  }
  return d
}

// Bottom nav (glass dock)
export function GlassDock({ active = 0, accent = '#4ade80', dark = true }) {
  const items = [
    { key: 'home', icon: I.home },
    { key: 'chart', icon: I.chart },
    { key: 'card', icon: I.card },
    { key: 'bell', icon: I.bell },
  ]
  return (
    <div style={{
      position: 'absolute', left: '50%', bottom: 18, transform: 'translateX(-50%)',
      display: 'flex', alignItems: 'center', gap: 4, padding: 6,
      background: 'rgba(20, 35, 28, 0.55)',
      backdropFilter: 'blur(24px) saturate(150%)',
      border: '1px solid rgba(255,255,255,0.10)',
      borderRadius: 999,
      boxShadow: '0 16px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.10)',
    }}>
      {items.map((it, i) => (
        <div key={it.key} style={{
          width: 48, height: 48, borderRadius: 999,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: i === active ? '#fff' : 'transparent',
          color: i === active ? '#0a1410' : 'rgba(255,255,255,0.7)',
          boxShadow: i === active ? `0 6px 16px ${accent}66, inset 0 0 0 2px ${accent}44` : 'none',
          transition: 'all 0.2s',
        }}>
          {it.icon}
        </div>
      ))}
    </div>
  )
}

// Status-bar replacement
export function StatusBar({ tone = 'light' }) {
  const c = tone === 'light' ? '#fff' : '#0a1410'
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 28px 4px', fontFamily: 'Inter, sans-serif',
      fontSize: 15, fontWeight: 600, color: c,
    }}>
      <span>9:41</span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <svg width="16" height="11" viewBox="0 0 16 11"><g fill={c}>
          <rect x="0" y="7" width="2.5" height="4" rx="0.5" />
          <rect x="4" y="5" width="2.5" height="6" rx="0.5" />
          <rect x="8" y="3" width="2.5" height="8" rx="0.5" />
          <rect x="12" y="0" width="2.5" height="11" rx="0.5" />
        </g></svg>
        <svg width="16" height="11" viewBox="0 0 16 11" fill={c}>
          <path d="M8 2c2 0 4 1 5.5 2.5l1-1A8 8 0 0 0 8 1a8 8 0 0 0-6.5 2.5l1 1C4 3 6 2 8 2zM8 6c1.5 0 3 .5 4 1.5l1-1A6 6 0 0 0 8 5a6 6 0 0 0-5 1.5l1 1C5 6.5 6.5 6 8 6z" />
          <circle cx="8" cy="9.5" r="1.2" />
        </svg>
        <svg width="24" height="11" viewBox="0 0 24 11">
          <rect x="0.5" y="0.5" width="20" height="10" rx="2.5" fill="none" stroke={c} strokeOpacity="0.45" />
          <rect x="2" y="2" width="17" height="7" rx="1.5" fill={c} />
          <path d="M22 3.5v4c.7-.3 1.2-1.1 1.2-2s-.5-1.7-1.2-2z" fill={c} fillOpacity="0.5" />
        </svg>
      </span>
    </div>
  )
}

// Tiny sparkline
export function Sparkline({ data, w = 80, h = 28, color = '#4ade80' }) {
  const min = Math.min(...data), max = Math.max(...data)
  const range = max - min || 1
  const pts = data.map((v, i) => [
    (i / (data.length - 1)) * w,
    h - ((v - min) / range) * h * 0.85 - 2,
  ])
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
      <path d={smoothPath(pts)} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    </svg>
  )
}

// ── PageLoader — écran de chargement plein écran ─────────────
export function PageLoader({ label = 'Chargement…', accent = '#4ade80', progress = null }) {
  const [dots, setDots] = React.useState(0)
  const [bar,  setBar]  = React.useState(progress ?? 0)

  // Barre auto-animée si pas de progress fourni
  React.useEffect(() => {
    if (progress !== null) { setBar(progress); return }
    const id = setInterval(() => setBar(b => b < 82 ? b + (82 - b) * 0.06 + 0.4 : b), 120)
    return () => clearInterval(id)
  }, [progress])

  // Points animés "…"
  React.useEffect(() => {
    const id = setInterval(() => setDots(d => (d + 1) % 4), 420)
    return () => clearInterval(id)
  }, [])

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9500,
      background: '#040806',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      fontFamily: 'Inter, system-ui, sans-serif',
    }}>
      <style>{`
        @keyframes ep-spin { to { transform: rotate(360deg) } }
        @keyframes ep-pulse { 0%,100%{opacity:0.45;transform:scale(0.96)} 50%{opacity:1;transform:scale(1.04)} }
        @keyframes ep-fadein { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      {/* Orbes de fond */}
      <div style={{ position: 'absolute', top: -100, left: -60, width: 340, height: 340, borderRadius: '50%', background: `radial-gradient(circle, ${accent}18 0%, transparent 70%)`, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: -80, right: -80, width: 280, height: 280, borderRadius: '50%', background: `radial-gradient(circle, ${accent}0e 0%, transparent 70%)`, pointerEvents: 'none' }} />

      {/* Logo */}
      <div style={{ animation: 'ep-fadein .5s ease both', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
        <div style={{
          width: 72, height: 72, borderRadius: 22,
          background: `linear-gradient(135deg, ${accent}, #16a34a)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: `0 0 0 12px ${accent}18, 0 20px 50px ${accent}44`,
          animation: 'ep-pulse 2.4s ease-in-out infinite',
          fontSize: 32, fontWeight: 900, color: '#041a0d',
          letterSpacing: -1,
        }}>
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <path d="M18 4C10.3 4 4 10.3 4 18s6.3 14 14 14 14-6.3 14-14S25.7 4 18 4z" fill="rgba(255,255,255,0.15)" />
            <path d="M12 18h8M16 14l4 4-4 4" stroke="#041a0d" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="26" cy="12" r="4" fill="#041a0d" opacity="0.7" />
          </svg>
        </div>

        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 22, fontWeight: 900, color: '#fff', letterSpacing: -0.6, lineHeight: 1 }}>EyesPay</div>
          <div style={{ marginTop: 4, fontSize: 12, color: `${accent}cc`, fontWeight: 600, letterSpacing: 0.4 }}>
            {label}{'.'.repeat(dots)}
          </div>
        </div>
      </div>

      {/* Barre de progression */}
      <div style={{
        position: 'absolute', bottom: 'calc(env(safe-area-inset-bottom,24px) + 40px)',
        left: 48, right: 48,
        animation: 'ep-fadein .7s .2s ease both',
        opacity: 0,
      }}>
        <div style={{ height: 3, borderRadius: 999, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
          <div style={{
            height: '100%', borderRadius: 999,
            background: `linear-gradient(90deg, ${accent}, #a3e635)`,
            boxShadow: `0 0 10px ${accent}88`,
            width: `${bar}%`,
            transition: 'width 0.3s cubic-bezier(.4,0,.2,1)',
          }} />
        </div>
        <div style={{ marginTop: 8, textAlign: 'center', fontSize: 10, color: 'rgba(255,255,255,0.30)', fontWeight: 600, letterSpacing: 0.5 }}>
          {progress !== null ? `${Math.round(progress)}%` : 'Connexion sécurisée'}
        </div>
      </div>
    </div>
  )
}

// HeroTopo — decorative background for hero sections
export function HeroTopo({ accent, style = 'topo' }) {
  if (style === 'minimal') {
    return null
  }
  if (style === 'aurora') {
    return (
      <>
        <div style={{
          position: 'absolute', inset: 0,
          background: EYESPAY.auroraBright, opacity: 0.92
        }} />
        <div style={{
          position: 'absolute', top: -80, right: -60, width: 280, height: 280,
          borderRadius: '50%', background: `radial-gradient(circle, ${accent} 0%, transparent 70%)`,
          filter: 'blur(20px)'
        }} />
      </>
    )
  }
  // default topo
  return (
    <>
      <svg width="390" height="380" viewBox="0 0 390 380" style={{ position: 'absolute', top: 0, left: 0, opacity: 0.20 }}>
        {[...Array(8)].map((_, i) => {
          const y = 40 + i * 44
          const pts = [...Array(8)].map((_, j) => [j * 60, y + Math.sin((i + j) * 0.7) * 18])
          return <path key={i} d={smoothPath(pts)} fill="none" stroke="#fff" strokeWidth="1" />
        })}
      </svg>
      <div style={{
        position: 'absolute', top: -100, right: -60, width: 260, height: 260,
        borderRadius: '50%', background: `radial-gradient(circle, ${accent}88 0%, transparent 70%)`,
        filter: 'blur(10px)'
      }} />
    </>
  )
}
