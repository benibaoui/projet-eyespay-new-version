import React from 'react'
import { EYESPAY, Icon, I, fmt } from '../../shared/index.jsx'

// ── Icônes supplémentaires non présentes dans shared ─────────────
export const G = {
  back:     'M15 6-6 6 6 6',
  share:    'M4 12v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8M16 6l-4-4-4 4M12 2v13',
  bookmark: 'M5 4h14a1 1 0 0 1 1 1v16l-7-3-7 3V5a1 1 0 0 1 1-1z',
  star:     'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z',
  loc:      'M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  check:    'M20 6 9 17l-5-5',
  plus:     'M12 5v14M5 12h14',
  x:        'M18 6 6 18M6 6l12 12',
  shield:   'M12 3l8 4v5c0 5-4 8-8 9-4-1-8-4-8-9V7z',
  flame:    'M12 2c0 0-6 6-6 11a6 6 0 0 0 12 0c0-5-6-11-6-11zM9 17a3 3 0 0 0 6 0',
  play:     'M5 3l14 9-14 9z',
  bolt:     'M13 2 4 14h7l-1 8 9-12h-7z',
  filter:   'M3 5h18l-7 9v5l-4 2v-7z',
}

// ── Boutique démo ─────────────────────────────────────────────
export const SHOPX = {
  key: 'akwaba', name: 'Marché Akwaba', cat: 'Mode & wax', hue: 28,
  rating: 4.8, reviews: 214, followers: 3200, sales: 1895,
  loc: 'Treichville, Abidjan', verified: true,
  blurb: 'Artisanat & mode en wax fait main. Pièces uniques, livraison Abidjan, paiement Eyespay protégé.',
}

export const CATSX = ['Tout', 'Sacs', 'Vêtements', 'Accessoires', 'Chaussures', 'Enfant']

const PRODX_RAW = [
  ['Sac à main en wax',    'Sacs',         12500, 50, 480, 'photo', 'best'],
  ['Robe longue en pagne', 'Vêtements',    24000, 49, 210, 'photo', ''],
  ['Pochette perlée',      'Sacs',          6500, 48, 340, 'photo', ''],
  ['Foulard wax',          'Accessoires',   4500, 47, 620, 'video', ''],
  ['Sandales en cuir',     'Chaussures',   15000, 49, 150, 'photo', ''],
  ['Ensemble enfant',      'Enfant',        9000, 50,  95, 'photo', ''],
  ['Ensemble 2 pièces',    'Vêtements',    28000, 48, 120, 'photo', 'promo'],
  ["Boucles d'oreilles wax", 'Accessoires', 3500, 46, 410, 'photo', ''],
  ['Sac bandoulière',      'Sacs',         17500, 47,  88, 'photo', 'new'],
  ['Chemise homme wax',    'Vêtements',    13500, 47, 130, 'photo', ''],
  ['Babouches brodées',    'Chaussures',   11000, 48, 175, 'photo', ''],
  ['Bonnet bébé wax',      'Enfant',        2500, 49, 260, 'photo', 'new'],
]

export const PRODX = PRODX_RAW.map((p, i) => ({
  id: 'ak-' + i, name: p[0], cat: p[1], price: p[2],
  rating: p[3] / 10, sold: p[4], type: p[5], tag: p[6],
  hue: (SHOPX.hue + i * 17) % 360,
  reviews: Math.round(p[4] * 0.35),
}))

export const catCountX = c => c === 'Tout' ? PRODX.length : PRODX.filter(p => p.cat === c).length
export const featuredX = PRODX.find(p => p.tag === 'best') || PRODX[0]

export const SORTSX = [
  { key: 'pop',    label: 'Populaires' },
  { key: 'rating', label: 'Mieux notés' },
  { key: 'priceA', label: 'Prix ↑' },
  { key: 'priceD', label: 'Prix ↓' },
  { key: 'new',    label: 'Nouveautés' },
]
export const sortLabelX = k => (SORTSX.find(s => s.key === k) || SORTSX[0]).label

export const POPULARX = ['Sac wax', 'Robe pagne', 'Sandales cuir', 'Foulard', 'Bébé']

export function filterSortX(list, { q = '', cat = 'Tout', sort = 'pop', maxPrice = Infinity, minRating = 0 } = {}) {
  let r = list
  if (cat && cat !== 'Tout') r = r.filter(p => p.cat === cat)
  if (maxPrice < Infinity) r = r.filter(p => p.price <= maxPrice)
  if (minRating > 0) r = r.filter(p => p.rating >= minRating)
  const qq = q.trim().toLowerCase()
  if (qq) r = r.filter(p => (p.name + ' ' + p.cat).toLowerCase().includes(qq))
  const by = {
    pop:    (a, b) => b.sold - a.sold,
    priceA: (a, b) => a.price - b.price,
    priceD: (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating,
    new:    (a, b) => (b.tag === 'new') - (a.tag === 'new') || b.sold - a.sold,
  }[sort] || (() => 0)
  return [...r].sort(by)
}

export function kCount(n) {
  if (n >= 1000) return (n / 1000).toFixed(n % 1000 === 0 ? 0 : 1) + 'k'
  return String(n)
}

// ── Composants atomes ─────────────────────────────────────────

export function HiliteX({ text, q, accent }) {
  const qq = (q || '').trim()
  if (!qq) return text
  const idx = text.toLowerCase().indexOf(qq.toLowerCase())
  if (idx < 0) return text
  return (
    <>{text.slice(0, idx)}
      <span style={{ color: accent, fontWeight: 800 }}>{text.slice(idx, idx + qq.length)}</span>
      {text.slice(idx + qq.length)}</>
  )
}

export function TagX({ tag, accent }) {
  if (!tag) return null
  const map = {
    best:  { txt: 'Best-seller', bg: accent, fg: '#06231a', d: G.flame },
    promo: { txt: '-15%',        bg: EYESPAY.rose,  fg: '#2a0810', d: null },
    new:   { txt: 'Nouveau',     bg: '#fff',  fg: '#06231a', d: null },
  }[tag]
  if (!map) return null
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 9px', borderRadius: 999,
      fontSize: 10.5, fontWeight: 800, background: map.bg, color: map.fg, boxShadow: '0 3px 10px rgba(0,0,0,0.3)' }}>
      {map.d && <Icon d={map.d} size={11} stroke={0} style={{ fill: map.fg }} />}{map.txt}
    </span>
  )
}

export function PricePill({ price, accent, big }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: big ? '6px 12px' : '4px 9px', borderRadius: 999,
      background: 'rgba(0,0,0,0.54)', backdropFilter: 'blur(8px)',
      border: '1px solid rgba(255,255,255,0.14)',
      fontFamily: 'JetBrains Mono, monospace', fontSize: big ? 15 : 12,
      fontWeight: 800, color: accent,
    }}>{fmt(price)} F</span>
  )
}

export function Stars({ value, size = 14 }) {
  return (
    <span style={{ display: 'inline-flex', gap: 2 }}>
      {[1,2,3,4,5].map(i => (
        <Icon key={i} d={G.star} size={size} stroke={0}
          style={{ fill: i <= Math.round(value) ? EYESPAY.yellow : 'rgba(255,255,255,0.15)' }} />
      ))}
    </span>
  )
}

export function Verified({ accent, size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={accent}>
      <path d="M12 2l2.4 4.8 5.3.8-3.8 3.7.9 5.3L12 14l-4.8 2.6.9-5.3L4.3 7.6l5.3-.8z" />
      <path d="M9 12l2 2 4-4" fill="none" stroke="#06231a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function MediaBG({ hue, type, showStamp = false, dim = 0 }) {
  return (
    <>
      <div style={{
        position: 'absolute', inset: 0,
        background: `linear-gradient(135deg, oklch(0.38 0.14 ${hue}), oklch(0.22 0.16 ${(hue + 50) % 360}))`,
      }} />
      {dim > 0 && <div style={{ position: 'absolute', inset: 0, background: `rgba(0,0,0,${dim})` }} />}
      {type === 'video' && (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.25 }}>
          <Icon d={G.play} size={32} stroke={0} style={{ fill: '#fff' }} />
        </div>
      )}
    </>
  )
}

export function GlassBtn({ d, size = 38, onClick }) {
  return (
    <div onClick={onClick} style={{
      width: size, height: size, borderRadius: size * 0.37,
      background: 'rgba(0,0,0,0.38)', backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255,255,255,0.14)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      cursor: 'pointer', color: '#fff',
    }}>
      <Icon d={d} size={size * 0.47} stroke={2.2} />
    </div>
  )
}

export function SearchFieldX({ value, onChange, onFocus, onClear, placeholder, accent, autoFocus, big, readOnly, glow }) {
  const ref = React.useRef(null)
  React.useEffect(() => { if (autoFocus && ref.current) ref.current.focus() }, [autoFocus])
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10, padding: big ? '0 16px' : '0 14px',
      height: big ? 52 : 46, borderRadius: big ? 16 : 14,
      background: glow ? 'rgba(255,255,255,0.07)' : EYESPAY.cardFill,
      border: `1px solid ${glow ? accent + '66' : EYESPAY.cardLine}`,
      boxShadow: glow ? `0 0 0 4px ${accent}14, 0 10px 30px rgba(0,0,0,0.3)` : 'none',
    }}>
      <Icon d="M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM20 21l-3.5-3.5" size={big ? 21 : 19} stroke={2} style={{ color: glow ? accent : EYESPAY.textMuted }} />
      <input ref={ref} value={value} readOnly={readOnly}
        onChange={e => onChange && onChange(e.target.value)} onFocus={onFocus}
        placeholder={placeholder}
        style={{ flex: 1, minWidth: 0, background: 'transparent', border: 'none', outline: 'none',
          color: '#fff', fontSize: big ? 16 : 15, fontWeight: 500, fontFamily: 'Inter, sans-serif' }} />
      {value
        ? <div onClick={onClear} style={{ cursor: 'pointer', color: EYESPAY.textMuted, display: 'flex', width: 24, height: 24, alignItems: 'center', justifyContent: 'center', borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }}>
            <Icon d={G.x} size={15} stroke={2.2} />
          </div>
        : <span style={{ fontSize: 10, fontFamily: 'JetBrains Mono, monospace', color: EYESPAY.textDim, border: `1px solid ${EYESPAY.cardLine}`, borderRadius: 6, padding: '2px 6px' }}>↵</span>}
    </div>
  )
}

export function ChipX({ label, active, onClick, count }) {
  return (
    <span onClick={onClick} style={{ flexShrink: 0, display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '8px 14px', borderRadius: 999, fontSize: 13, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap',
      background: active ? '#fff' : EYESPAY.cardFill, color: active ? '#06231a' : EYESPAY.textSoft,
      border: active ? '1px solid #fff' : `1px solid ${EYESPAY.cardLine}`, transition: 'all .15s' }}>
      {label}{count != null && <span style={{ fontSize: 11, fontWeight: 800, opacity: active ? 0.55 : 0.5 }}>{count}</span>}
    </span>
  )
}

export function ProductCardX({ p, accent, q = '', onClick, compact, noSold }) {
  return (
    <div onClick={onClick} style={{ borderRadius: 18, overflow: 'hidden', background: EYESPAY.cardFill,
      border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer' }}>
      <div style={{ position: 'relative', aspectRatio: compact ? '4 / 3' : '1 / 1' }}>
        <MediaBG hue={p.hue} type={p.type} showStamp={false} />
        <div style={{ position: 'absolute', top: 8, left: 8 }}><PricePill price={p.price} accent={accent} /></div>
        {p.tag && <div style={{ position: 'absolute', bottom: 8, left: 8 }}><TagX tag={p.tag} accent={accent} /></div>}
        {p.type === 'video' && (
          <div style={{ position: 'absolute', top: 8, right: 8, width: 26, height: 26, borderRadius: '50%', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon d={G.play} size={13} stroke={0} style={{ fill: '#fff', marginLeft: 1 }} />
          </div>
        )}
      </div>
      <div style={{ padding: '9px 11px 11px' }}>
        <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.25, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          <HiliteX text={p.name} q={q} accent={accent} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 5 }}>
          <Icon d={G.star} size={12} stroke={0} style={{ fill: EYESPAY.yellow }} />
          <span style={{ fontSize: 11.5, fontWeight: 700, color: '#fff' }}>{p.rating.toFixed(1)}</span>
          {!noSold && <span style={{ fontSize: 11, color: EYESPAY.textMuted }}>· {kCount(p.sold)} vendus</span>}
          {noSold  && <span style={{ fontSize: 11, color: EYESPAY.textMuted }}>· {p.cat}</span>}
        </div>
      </div>
    </div>
  )
}

export function ProductRowX({ p, accent, q = '', onClick }) {
  return (
    <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 8, borderRadius: 14,
      background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer' }}>
      <div style={{ position: 'relative', width: 56, height: 56, borderRadius: 12, overflow: 'hidden', flexShrink: 0 }}>
        <MediaBG hue={p.hue} type={p.type} showStamp={false} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          <HiliteX text={p.name} q={q} accent={accent} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 3, fontSize: 11.5, color: EYESPAY.textMuted }}>
          <Icon d={G.star} size={11} stroke={0} style={{ fill: EYESPAY.yellow }} />
          <span style={{ color: '#fff', fontWeight: 700 }}>{p.rating.toFixed(1)}</span> · {p.cat} · {kCount(p.sold)} vendus
        </div>
      </div>
      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, fontWeight: 700, color: accent, flexShrink: 0 }}>{fmt(p.price)}</span>
    </div>
  )
}

export function EmptyX({ q, onReset, accent }) {
  return (
    <div style={{ padding: '38px 24px', textAlign: 'center' }}>
      <div style={{ width: 56, height: 56, borderRadius: 18, margin: '0 auto 14px', background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: EYESPAY.textMuted }}>
        <Icon d="M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM20 21l-3.5-3.5" size={24} />
      </div>
      <div style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>Aucun article pour « {q} »</div>
      <div style={{ fontSize: 12.5, color: EYESPAY.textMuted, marginTop: 4 }}>Essaie un autre mot-clé ou parcours les catégories.</div>
      <button onClick={onReset} style={{ marginTop: 16, border: 'none', cursor: 'pointer', padding: '10px 18px', borderRadius: 12, fontSize: 13, fontWeight: 800, background: accent, color: '#06231a' }}>Tout afficher</button>
    </div>
  )
}
