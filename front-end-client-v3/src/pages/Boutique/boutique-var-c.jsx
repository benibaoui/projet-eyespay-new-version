import React from 'react'
import { EYESPAY, Icon, fmt } from '../../shared/index.jsx'
import {
  G, SHOPX, CATSX, PRODX, SORTSX, filterSortX, catCountX, kCount,
  GlassBtn, Verified, MediaBG, SearchFieldX, ChipX, ProductCardX, HiliteX, EmptyX,
} from './boutique-data.jsx'

// ── Panneau de filtres (bottom sheet) ─────────────────────────
function FilterSheetC({ cat, setCat, maxPrice, setMaxPrice, minRating, setMinRating, onClose, onApply, accent }) {
  const prices = [5000, 10000, 15000, 30000, Infinity]
  const priceLbl = v => v === Infinity ? 'Tous' : '≤ ' + fmt(v)
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 60 }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(3px)', animation: 'avFade .2s ease' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, background: '#0a1510', borderRadius: '26px 26px 0 0', border: `1px solid ${EYESPAY.cardLine}`, borderBottom: 'none', padding: '12px 18px 28px', animation: 'avSlideUp .28s cubic-bezier(.2,.8,.2,1)' }}>
        <div style={{ width: 38, height: 4, borderRadius: 9, background: 'rgba(255,255,255,0.22)', margin: '0 auto 16px' }} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
          <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800, letterSpacing: -0.4 }}>Filtres</h2>
          <span onClick={() => { setCat('Tout'); setMaxPrice(Infinity); setMinRating(0) }} style={{ fontSize: 12.5, fontWeight: 700, color: EYESPAY.textMuted, cursor: 'pointer' }}>Réinitialiser</span>
        </div>

        <div style={{ fontSize: 12, color: EYESPAY.textMuted, fontWeight: 700, marginBottom: 9 }}>Catégorie</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
          {CATSX.map(c => <ChipX key={c} label={c} count={catCountX(c)} active={c === cat} onClick={() => setCat(c)} />)}
        </div>

        <div style={{ fontSize: 12, color: EYESPAY.textMuted, fontWeight: 700, marginBottom: 9 }}>Prix maximum</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
          {prices.map(v => <ChipX key={v} label={priceLbl(v)} active={v === maxPrice} onClick={() => setMaxPrice(v)} />)}
        </div>

        <div style={{ fontSize: 12, color: EYESPAY.textMuted, fontWeight: 700, marginBottom: 9 }}>Note minimum</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 24 }}>
          {[0, 4, 4.5, 4.8].map(v => (
            <ChipX key={v} label={
              v === 0 ? 'Toutes' : (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                  <Icon d={G.star} size={11} stroke={0} style={{ fill: v === minRating ? '#06231a' : EYESPAY.yellow }} />{v}+
                </span>
              )
            } active={v === minRating} onClick={() => setMinRating(v)} />
          ))}
        </div>

        <button onClick={onApply} style={{ width: '100%', border: 'none', cursor: 'pointer', padding: '15px', borderRadius: 16, fontSize: 15, fontWeight: 800, background: accent, color: '#06231a', boxShadow: `0 10px 24px ${accent}55` }}>
          Voir les {filterSortX(PRODX, { cat, maxPrice, minRating }).length} articles
        </button>
      </div>
    </div>
  )
}

// ── VARIATION C ───────────────────────────────────────────────
export function BoutiqueC({ initialQuery = '', initialSheet = false, accent = EYESPAY.greenBright }) {
  const shop = SHOPX
  const [q, setQ] = React.useState(initialQuery)
  const [focused, setFocused] = React.useState(!!initialQuery)
  const [sort, setSort] = React.useState('pop')
  const [cat, setCat] = React.useState('Tout')
  const [maxPrice, setMaxPrice] = React.useState(Infinity)
  const [minRating, setMinRating] = React.useState(0)
  const [sheet, setSheet] = React.useState(initialSheet)

  const qq = q.trim()
  const ac = qq ? filterSortX(PRODX, { q: qq, sort: 'pop' }) : []
  const catSugs = qq ? CATSX.slice(1).filter(c => c.toLowerCase().includes(qq.toLowerCase())) : []
  const grid = filterSortX(PRODX, { q, cat, sort, maxPrice, minRating })
  const trending = filterSortX(PRODX, { sort: 'pop' }).slice(0, 5)
  const activeFilters = (cat !== 'Tout' ? 1 : 0) + (maxPrice < Infinity ? 1 : 0) + (minRating > 0 ? 1 : 0)
  const showAC = focused && qq.length > 0

  return (
    <div className="scr" style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, color: '#fff', fontFamily: 'Inter, sans-serif', overflowY: 'auto' }}>

      {/* slim header */}
      <div style={{ padding: '52px 14px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
        <GlassBtn d={G.back} size={36} />
        <div style={{ flex: 1, minWidth: 0, textAlign: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
            <span style={{ fontSize: 15.5, fontWeight: 800, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{shop.name}</span>
            {shop.verified && <Verified accent={accent} size={13} />}
          </div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 1 }}>
            <Icon d={G.star} size={10} stroke={0} style={{ fill: EYESPAY.yellow, display: 'inline', verticalAlign: '-1px' }} /> {shop.rating} · {kCount(shop.sales)} ventes
          </div>
        </div>
        <GlassBtn d={G.share} size={36} />
      </div>

      {/* HERO search + autocomplete */}
      <div style={{ position: 'sticky', top: 0, zIndex: 25, padding: '12px 14px 12px', background: 'rgba(4,9,7,0.92)', backdropFilter: 'blur(20px)' }}>
        <div style={{ display: 'flex', gap: 9 }}>
          <div style={{ flex: 1 }}>
            <SearchFieldX
              value={q}
              onChange={v => { setQ(v); setFocused(true) }}
              onFocus={() => setFocused(true)}
              onClear={() => setQ('')}
              accent={accent} big glow={showAC}
              placeholder="Que cherches-tu chez Akwaba ?"
            />
          </div>
        </div>

        {/* live autocomplete dropdown */}
        {showAC && (
          <div style={{ marginTop: 9, borderRadius: 16, background: '#0c1a13', border: `1px solid ${EYESPAY.cardLine}`, boxShadow: '0 22px 50px rgba(0,0,0,0.6)', overflow: 'hidden' }}>
            {catSugs.length > 0 && (
              <div style={{ padding: '10px 12px', borderBottom: `1px solid ${EYESPAY.cardLine}`, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {catSugs.map(c => (
                  <span key={c} onClick={() => { setCat(c); setQ(''); setFocused(false) }} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 11px', borderRadius: 999, fontSize: 12.5, fontWeight: 700, background: `${accent}1c`, color: accent, cursor: 'pointer' }}>
                    <Icon d="M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z" size={13} /> {c}
                  </span>
                ))}
              </div>
            )}
            {ac.length === 0
              ? <div style={{ padding: '20px 14px', textAlign: 'center', fontSize: 13, color: EYESPAY.textMuted }}>Aucun article pour « {q} »</div>
              : (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    {ac.slice(0, 4).map((p, i) => (
                      <div key={p.id} onClick={() => setFocused(false)} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '9px 12px', cursor: 'pointer', borderTop: i === 0 && catSugs.length === 0 ? 'none' : `1px solid ${EYESPAY.cardLine}` }}>
                        <div style={{ position: 'relative', width: 42, height: 42, borderRadius: 10, overflow: 'hidden', flexShrink: 0 }}>
                          <MediaBG hue={p.hue} type={p.type} showStamp={false} />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 13.5, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            <HiliteX text={p.name} q={q} accent={accent} />
                          </div>
                          <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 2 }}>
                            {p.cat} · <Icon d={G.star} size={10} stroke={0} style={{ fill: EYESPAY.yellow, display: 'inline', verticalAlign: '-1px' }} /> {p.rating.toFixed(1)}
                          </div>
                        </div>
                        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 700, color: accent }}>{fmt(p.price)}</span>
                      </div>
                    ))}
                  </div>
                  <div onClick={() => setFocused(false)} style={{ padding: '12px', textAlign: 'center', fontSize: 13, fontWeight: 800, color: accent, cursor: 'pointer', borderTop: `1px solid ${EYESPAY.cardLine}`, background: `${accent}0e` }}>
                    Voir les {filterSortX(PRODX, { q }).length} résultats →
                  </div>
                </>
              )}
          </div>
        )}
      </div>

      {/* quick sort + filters row */}
      <div className="hs" style={{ display: 'flex', gap: 7, overflowX: 'auto', padding: '4px 14px 12px', alignItems: 'center' }}>
        <div onClick={() => setSheet(true)} style={{ flexShrink: 0, display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 13px', borderRadius: 999, fontSize: 13, fontWeight: 700, cursor: 'pointer', background: activeFilters ? accent : EYESPAY.cardFill, color: activeFilters ? '#06231a' : '#fff', border: `1px solid ${activeFilters ? accent : EYESPAY.cardLine}` }}>
          <Icon d={G.filter} size={15} /> Filtres{activeFilters ? ` · ${activeFilters}` : ''}
        </div>
        <div style={{ width: 1, height: 22, background: EYESPAY.cardLine, flexShrink: 0 }} />
        {SORTSX.map(s => <ChipX key={s.key} label={s.label} active={s.key === sort} onClick={() => setSort(s.key)} />)}
      </div>

      {/* trending rail (only when no active query) */}
      {!qq && (
        <div style={{ marginBottom: 4 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 16px 10px', fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>
            <Icon d={G.flame} size={13} stroke={0} style={{ fill: accent }} /> Tendances cette semaine
          </div>
          <div className="hs" style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '0 16px 4px' }}>
            {trending.map((p, i) => (
              <div key={p.id} style={{ width: 132, flexShrink: 0, position: 'relative' }}>
                <div style={{ position: 'absolute', top: -2, left: -2, zIndex: 2, width: 24, height: 24, borderRadius: '50%', background: '#fff', color: '#06231a', fontWeight: 800, fontSize: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 3px 10px rgba(0,0,0,0.4)' }}>{i + 1}</div>
                <ProductCardX p={p} accent={accent} compact />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* result count + grid */}
      <div style={{ padding: '14px 16px 10px', fontSize: 13, color: EYESPAY.textSoft }}>
        <b style={{ color: '#fff', fontWeight: 800 }}>{grid.length}</b> article{grid.length > 1 ? 's' : ''}
        {qq ? <> pour « <span style={{ color: accent, fontWeight: 700 }}>{q}</span> »</> : (cat !== 'Tout' ? <> · {cat}</> : '')}
        {activeFilters > 0 && <span style={{ color: EYESPAY.textMuted }}> · {activeFilters} filtre{activeFilters > 1 ? 's' : ''}</span>}
      </div>
      {grid.length === 0
        ? <EmptyX q={q || cat} accent={accent} onReset={() => { setQ(''); setCat('Tout'); setMaxPrice(Infinity); setMinRating(0) }} />
        : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, padding: '0 16px 30px' }}>
            {grid.map(p => <ProductCardX key={p.id} p={p} accent={accent} q={q} />)}
          </div>
        )}

      {sheet && <FilterSheetC {...{ cat, setCat, maxPrice, setMaxPrice, minRating, setMinRating, accent }} onClose={() => setSheet(false)} onApply={() => setSheet(false)} />}
    </div>
  )
}
