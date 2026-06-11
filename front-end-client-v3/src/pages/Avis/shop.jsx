import React from 'react'
import {
  EYESPAY, Icon, I, fmt,
  G, Verified, Stars, MediaBG, PricePill, kCount,
  BOUTIQUES, POSTS, postById, shopProducts, productById, VARIANTS, useNav, GlassBtn, TopBar,
} from './data.jsx'
import { ReviewRow, SimTile } from './detail.jsx'

// ════════════════════════════════════════════════════════════
// Avis & Achats · BOUTIQUE + PRODUIT
// Page boutique immersive (cover parallaxe, header collant, produit à la une,
// grille produits, avis communauté) et page produit complète.
// ════════════════════════════════════════════════════════════

// ── avis communauté d'une boutique (POSTS réels + synthétiques) ──
export function reviewsForShop(key) {
  const real = POSTS.filter(p => p.shop === key)
  const seed = [
    ['adjoua', 5, 'Exactement comme sur la photo, je recommande à 100% !', '3 j'],
    ['koffi', 4, 'Bon rapport qualité-prix, livraison rapide.', '5 j'],
    ['fatou', 5, 'Vendeur très pro, bien emballé. J\'achèterai encore.', '1 sem'],
    ['yao', 5, 'Conforme et soigné, rien à redire.', '2 sem'],
  ].map((s, i) => ({ id: key + '-r' + i, user: s[0], shop: key, rating: s[1], caption: s[2], time: s[3] }))
  return real.concat(seed)
}

// ── tuile produit riche pour la grille ───────────────────────
export function ProductCard({ p, accent, onClick }) {
  return (
    <div onClick={onClick} style={{ borderRadius: 18, overflow: 'hidden', background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer' }}>
      <div style={{ position: 'relative', aspectRatio: '1 / 1' }}>
        <MediaBG hue={p.hue} type={p.type} showStamp={false} photo={p.photo} />
        <div style={{ position: 'absolute', top: 8, left: 8 }}><PricePill price={p.price} accent={accent} /></div>
        {p.type === 'video' && (
          <div style={{ position: 'absolute', top: 8, right: 8, width: 26, height: 26, borderRadius: '50%', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon d={G.play} size={13} stroke={0} style={{ fill: '#fff', marginLeft: 1 }} />
          </div>
        )}
      </div>
      <div style={{ padding: '9px 11px 11px' }}>
        <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.25, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.product}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 5 }}>
          <Icon d={G.star} size={12} stroke={0} style={{ fill: EYESPAY.yellow }} />
          <span style={{ fontSize: 11.5, fontWeight: 700 }}>{p.rating.toFixed(1)}</span>
          <span style={{ fontSize: 11, color: EYESPAY.textMuted }}>· {kCount(p.sold)} vendus</span>
        </div>
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════════════════
// BOUTIQUE — immersive
// ════════════════════════════════════════════════════════════
export function BoutiqueScreen({ params, accent = EYESPAY.greenBright }) {
  const nav = useNav()
  const key = params.id || 'akwaba'
  const shop = BOUTIQUES[key]
  const [follow, setFollow] = React.useState(false)
  const [tab, setTab] = React.useState(0)
  const [sc, setSc] = React.useState(0)
  const products = shopProducts(key)
  const featured = products[0]
  const reviews = reviewsForShop(key)

  const heroH = 300
  const stickyOn = sc > heroH - 120

  return (
    <div className="scr" onScroll={e => setSc(e.target.scrollTop)} style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, color: '#fff', fontFamily: 'Inter, sans-serif', overflowY: 'auto' }}>

      {/* ── header condensé collant ── */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 40, padding: '52px 14px 12px', display: 'flex', alignItems: 'center', gap: 10,
        background: 'rgba(6,12,9,0.82)', backdropFilter: 'blur(20px) saturate(150%)',
        opacity: stickyOn ? 1 : 0, transform: stickyOn ? 'translateY(0)' : 'translateY(-8px)', transition: 'opacity .25s, transform .25s', pointerEvents: stickyOn ? 'auto' : 'none' }}>
        <GlassBtn d={G.back} onClick={nav.back} />
        <div style={{ width: 32, height: 32, borderRadius: 10, background: `linear-gradient(135deg, oklch(0.6 0.16 ${shop.hue}), oklch(0.4 0.18 ${shop.hue + 30}))`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon d={I.shop.props.d} size={17} /></div>
        <div style={{ flex: 1, minWidth: 0, display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ fontSize: 15, fontWeight: 800, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{shop.name}</span>
          {shop.verified && <Verified accent={accent} size={13} />}
        </div>
        <button onClick={() => { setFollow(f => !f); nav.flash(follow ? 'Désabonné' : 'Abonné ✓') }} style={{ border: 'none', cursor: 'pointer', padding: '8px 16px', borderRadius: 999, fontSize: 12.5, fontWeight: 800, background: follow ? 'rgba(255,255,255,0.12)' : accent, color: follow ? '#fff' : '#06231a' }}>{follow ? 'Suivi' : 'Suivre'}</button>
      </div>

      {/* ── cover parallaxe ── */}
      <div style={{ position: 'relative', height: heroH, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, transform: `translateY(${sc * 0.4}px) scale(${1 + Math.max(0, -sc) / 600})` }}>
          <MediaBG hue={shop.hue} showStamp={false} dim={0.16} photo={shop.cover || shop.photo} />
        </div>
        {/* capsule note flottante */}
        <div style={{ position: 'absolute', top: 108, right: 16, display: 'flex', alignItems: 'center', gap: 7, padding: '8px 13px', borderRadius: 999, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.16)', opacity: stickyOn ? 0 : 1, transition: 'opacity .2s' }}>
          <Icon d={G.star} size={15} stroke={0} style={{ fill: EYESPAY.yellow }} />
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, fontWeight: 700 }}>{shop.rating.toFixed(1)}</span>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)' }}>· {kCount(shop.reviews)} avis</span>
        </div>
      </div>

      {/* contrôles transparents (au-dessus du cover) */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 30, padding: '52px 14px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: stickyOn ? 0 : 1, pointerEvents: stickyOn ? 'none' : 'auto', transition: 'opacity .2s' }}>
        <GlassBtn d={G.back} onClick={nav.back} />
        <div style={{ display: 'flex', gap: 8 }}>
          <GlassBtn d={G.bookmark} onClick={() => nav.flash('Boutique enregistrée ✓')} />
          <GlassBtn d={G.share} onClick={() => nav.flash('Lien copié ✓')} />
        </div>
      </div>

      {/* ── bloc identité ── */}
      <div style={{ padding: '0 18px 40px', marginTop: -52, position: 'relative', zIndex: 5 }}>
        <div style={{ width: 92, height: 92, borderRadius: 26, background: `linear-gradient(135deg, oklch(0.64 0.17 ${shop.hue}), oklch(0.42 0.18 ${shop.hue + 34}))`, border: `3px solid ${EYESPAY.bgDeep}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: '0 14px 36px rgba(0,0,0,0.55)' }}>
          <Icon d={I.shop.props.d} size={38} />
        </div>

        <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 7 }}>
          <h1 style={{ margin: 0, fontSize: 25, fontWeight: 800, letterSpacing: -0.7, minWidth: 0, flexShrink: 1 }}>{shop.name}</h1>
          {shop.verified && <Verified accent={accent} size={19} />}
        </div>
        <div style={{ marginTop: 5, fontSize: 13, color: EYESPAY.textMuted, display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <span style={{ padding: '3px 9px', borderRadius: 999, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, fontWeight: 700, color: EYESPAY.textSoft }}>{shop.cat}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Icon d={G.loc} size={13} /> {shop.loc}</span>
        </div>
        <p style={{ margin: '12px 0 0', fontSize: 13.5, lineHeight: 1.5, color: 'rgba(255,255,255,0.84)', textWrap: 'pretty' }}>{shop.blurb}</p>

        {/* bande de stats */}
        <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', borderRadius: 18, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, padding: '12px 0' }}>
          {[
            { l: 'Note', v: shop.rating.toFixed(1), star: true },
            { l: 'Avis', v: kCount(shop.reviews) },
            { l: 'Abonnés', v: kCount(shop.followers) },
            { l: 'Ventes', v: kCount(products.reduce((a, p) => a + p.sold, 0)) },
          ].map((s, i) => (
            <React.Fragment key={s.l}>
              {i > 0 && <div style={{ width: 1, height: 28, background: EYESPAY.cardLine }} />}
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: 17, fontWeight: 800, color: s.star ? EYESPAY.yellow : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3 }}>{s.star && <Icon d={G.star} size={13} stroke={0} style={{ fill: EYESPAY.yellow }} />}{s.v}</div>
                <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 2 }}>{s.l}</div>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* actions */}
        <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
          <button onClick={() => { setFollow(f => !f); nav.flash(follow ? 'Désabonné' : 'Abonné ✓') }} style={{ flex: 1, border: follow ? `1px solid ${EYESPAY.cardLine}` : 'none', cursor: 'pointer', padding: '13px', borderRadius: 14, fontSize: 14, fontWeight: 800, background: follow ? 'transparent' : accent, color: follow ? '#fff' : '#06231a', boxShadow: follow ? 'none' : `0 8px 20px ${accent}44` }}>{follow ? 'Abonné ✓' : '+ Suivre'}</button>
          <button onClick={() => nav.openSheet('pay', { id: featured.id })} style={{ flex: 1, border: `1px solid ${accent}44`, cursor: 'pointer', padding: '13px', borderRadius: 14, fontSize: 14, fontWeight: 800, background: 'rgba(255,255,255,0.06)', color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}><Icon d={G.bolt} size={16} /> Payer</button>
        </div>
        <div style={{ marginTop: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 11, color: EYESPAY.textMuted }}>
          <Icon d={G.shield} size={13} /> Paiements protégés · séquestre Eyespay
        </div>

        {/* ── À la une (featured) ── */}
        <div style={{ marginTop: 24, fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>À la une</div>
        <div onClick={() => nav.push('product', { id: featured.id })} style={{ borderRadius: 22, overflow: 'hidden', background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer', boxShadow: '0 16px 40px rgba(0,0,0,0.4)' }}>
          <div style={{ position: 'relative', height: 188 }}>
            <MediaBG hue={featured.hue} type={featured.type} showStamp={false} photo={featured.photo} />
            <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', alignItems: 'center', gap: 5, padding: '5px 11px', borderRadius: 999, background: accent, color: '#06231a', fontSize: 11, fontWeight: 800 }}><Icon d={G.flame} size={13} stroke={0} style={{ fill: '#06231a' }} /> Best-seller</div>
            <div style={{ position: 'absolute', bottom: 12, right: 12 }}><PricePill price={featured.price} accent={accent} big /></div>
          </div>
          <div style={{ padding: '13px 15px 15px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: -0.3 }}>{featured.product}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                <Stars value={featured.rating} size={12} />
                <span style={{ fontSize: 11.5, color: EYESPAY.textMuted }}>{featured.rating.toFixed(1)} · {kCount(featured.sold)} vendus</span>
              </div>
            </div>
            <div style={{ width: 42, height: 42, borderRadius: 13, background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon d="m9 6 6 6-6 6" size={20} stroke={2.4} /></div>
          </div>
        </div>

        {/* ── onglets ── */}
        <div style={{ marginTop: 24, display: 'flex', gap: 8 }}>
          {[`Articles ${products.length}`, `Avis ${shop.reviews}`, 'Infos'].map((t, i) => (
            <span key={t} onClick={() => setTab(i)} style={{ flex: 1, textAlign: 'center', padding: '10px', borderRadius: 12, fontSize: 13, fontWeight: 800, cursor: 'pointer', background: i === tab ? '#fff' : EYESPAY.cardFill, color: i === tab ? '#06231a' : EYESPAY.textSoft, border: i === tab ? 'none' : `1px solid ${EYESPAY.cardLine}` }}>{t}</span>
          ))}
        </div>

        {tab === 0 && (
          <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {products.map(p => <ProductCard key={p.id} p={p} accent={accent} onClick={() => nav.push('product', { id: p.id })} />)}
          </div>
        )}
        {tab === 1 && (
          <div style={{ marginTop: 14 }}>
            {/* résumé note */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 16px', borderRadius: 16, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, marginBottom: 12 }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 32, fontWeight: 800, lineHeight: 1 }}>{shop.rating.toFixed(1)}</div>
                <Stars value={shop.rating} size={11} />
                <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, marginTop: 3 }}>{kCount(shop.reviews)} avis</div>
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
                {[5, 4, 3, 2, 1].map(n => (
                  <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                    <span style={{ fontSize: 10, color: EYESPAY.textMuted, width: 8 }}>{n}</span>
                    <div style={{ flex: 1, height: 5, borderRadius: 9, background: EYESPAY.cardLine, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: [82, 13, 3, 1, 1][5 - n] + '%', background: EYESPAY.yellow, borderRadius: 9 }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {reviews.map((r, i) => <ReviewRow key={r.id + i} post={r} accent={accent} onClick={() => nav.push(postById(r.id) ? 'purchase' : 'boutique', { id: postById(r.id) ? r.id : key })} />)}
            </div>
          </div>
        )}
        {tab === 2 && (
          <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ borderRadius: 16, overflow: 'hidden', border: `1px solid ${EYESPAY.cardLine}` }}>
              <div style={{ height: 120, position: 'relative' }}>
                <MediaBG hue={shop.hue} showStamp={false} dim={0.1} />
                <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}><Icon d={G.loc} size={30} /></div>
              </div>
              <div style={{ padding: 13, background: EYESPAY.cardFill, fontSize: 13, color: EYESPAY.textSoft }}>{shop.loc}</div>
            </div>
            {[['Horaires', 'Lun – Sam · 9h – 19h'], ['Paiement', 'Eyespay · Mobile money · Espèces'], ['Protection', '🛡 Séquestre actif sur tout achat']].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '13px 15px', borderRadius: 14, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}` }}>
                <span style={{ fontSize: 12.5, color: EYESPAY.textMuted, fontWeight: 600 }}>{k}</span>
                <span style={{ fontSize: 13, fontWeight: 700 }}>{v}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════════════════
// PRODUIT — page complète
// ════════════════════════════════════════════════════════════
export function ProductScreen({ params, accent = EYESPAY.greenBright }) {
  const nav = useNav()
  const p = productById(params.id) || shopProducts('akwaba')[0]
  const shop = BOUTIQUES[p.shop]
  const variant = VARIANTS[p.shop] || { label: 'Option', opts: ['Standard'] }
  const [vSel, setVSel] = React.useState(Math.min(1, variant.opts.length - 1))
  const [liked, setLiked] = React.useState(false)
  const reviews = reviewsForShop(p.shop).slice(0, 3)
  const others = shopProducts(p.shop).filter(x => x.id !== p.id).slice(0, 6)

  return (
    <div className="scr" style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, color: '#fff', fontFamily: 'Inter, sans-serif', overflowY: 'auto' }}>
      <TopBar title="" transparent action={
        <div style={{ display: 'flex', gap: 8 }}>
          <GlassBtn d={G.heart} fill={liked} accent={EYESPAY.rose} onClick={() => setLiked(v => !v)} />
          <GlassBtn d={G.share} onClick={() => nav.flash('Lien copié ✓')} />
        </div>
      } />

      {/* média héro → viewer */}
      <div onClick={() => nav.openSheet('media', { id: p.id, type: p.type })} style={{ position: 'relative', height: 420, cursor: 'pointer' }}>
        <MediaBG hue={p.hue} type={p.type} label={p.product} photo={p.photo} />
        <div style={{ position: 'absolute', bottom: 14, right: 14, display: 'flex', alignItems: 'center', gap: 7, padding: '7px 12px', borderRadius: 999, background: 'rgba(0,0,0,0.42)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.14)' }}>
          <Icon d={p.type === 'video' ? G.play : G.expand} size={15} stroke={p.type === 'video' ? 0 : 1.9} style={p.type === 'video' ? { fill: '#fff' } : {}} />
          <span style={{ fontSize: 12, fontWeight: 700 }}>{p.type === 'video' ? 'Regarder' : 'Agrandir'}</span>
        </div>
      </div>

      <div style={{ padding: '16px 18px 40px' }}>
        {/* chip boutique */}
        <div onClick={() => nav.push('boutique', { id: p.shop })} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 12px 6px 6px', borderRadius: 999, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer' }}>
          <div style={{ width: 26, height: 26, borderRadius: '50%', background: `linear-gradient(135deg, oklch(0.6 0.16 ${shop.hue}), oklch(0.4 0.18 ${shop.hue + 30}))`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}><Icon d={I.shop.props.d} size={14} /></div>
          <span style={{ fontSize: 12.5, fontWeight: 700 }}>{shop.name}</span>
          {shop.verified && <Verified accent={accent} size={13} />}
        </div>

        <h1 style={{ margin: '14px 0 0', fontSize: 24, fontWeight: 800, letterSpacing: -0.6, lineHeight: 1.15, textWrap: 'pretty' }}>{p.product}</h1>
        <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Stars value={p.rating} size={15} showVal />
          <span style={{ fontSize: 12.5, color: EYESPAY.textMuted }}>· {kCount(p.reviews)} avis · {kCount(p.sold)} vendus</span>
        </div>

        {/* bloc prix */}
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 30, fontWeight: 800, color: accent }}>{fmt(p.price)}</span>
          <span style={{ fontSize: 13, fontWeight: 800, color: accent }}>XOF</span>
        </div>

        {/* sélecteur de variante */}
        <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 12.5, fontWeight: 700, color: EYESPAY.textSoft }}>{variant.label}</span>
          <span style={{ fontSize: 12, color: EYESPAY.textMuted }}>{variant.opts[vSel]}</span>
        </div>
        <div style={{ marginTop: 9, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {variant.opts.map((o, i) => (
            <span key={o} onClick={() => setVSel(i)} style={{ minWidth: 46, textAlign: 'center', padding: '10px 14px', borderRadius: 12, fontSize: 13, fontWeight: 700, cursor: 'pointer',
              background: i === vSel ? accent : EYESPAY.cardFill, color: i === vSel ? '#06231a' : EYESPAY.textSoft, border: `1px solid ${i === vSel ? accent : EYESPAY.cardLine}` }}>{o}</span>
          ))}
        </div>

        {/* description */}
        <div style={{ marginTop: 22, fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>Description</div>
        <p style={{ margin: '8px 0 0', fontSize: 14, lineHeight: 1.55, color: 'rgba(255,255,255,0.86)', textWrap: 'pretty' }}>{p.desc}</p>

        {/* bannière séquestre / protection */}
        <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 11, padding: '13px 14px', borderRadius: 16, background: `linear-gradient(120deg, ${accent}1f, ${accent}08)`, border: `1px solid ${accent}33` }}>
          <Icon d={G.shield} size={22} style={{ color: accent }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: accent }}>Achat protégé par Eyespay</div>
            <div style={{ fontSize: 11.5, color: EYESPAY.textSoft }}>Fonds en séquestre, libérés à la réception. Remboursé en cas de problème.</div>
          </div>
        </div>

        {/* avis */}
        <div style={{ marginTop: 26, display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <span style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>Avis vérifiés · {kCount(p.reviews)}</span>
          <span onClick={() => nav.push('boutique', { id: p.shop })} style={{ fontSize: 12.5, fontWeight: 700, color: accent, cursor: 'pointer' }}>Voir tout</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {reviews.map((r, i) => <ReviewRow key={r.id + i} post={r} accent={accent} onClick={() => nav.push(postById(r.id) ? 'purchase' : 'boutique', { id: postById(r.id) ? r.id : p.shop })} />)}
        </div>

        {/* autres produits */}
        <div style={{ marginTop: 26, fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>Autres articles de {shop.name}</div>
        <div className="hs" style={{ display: 'flex', gap: 10, overflowX: 'auto', margin: '0 -18px', padding: '0 18px' }}>
          {others.map(o => <SimTile key={o.id} post={o} accent={accent} onClick={() => nav.push('product', { id: o.id })} />)}
        </div>
      </div>

      {/* barre d'achat collante */}
      <div style={{ position: 'sticky', bottom: 0, padding: '12px 16px calc(12px + env(safe-area-inset-bottom))', background: 'linear-gradient(180deg, transparent, rgba(4,8,6,0.94) 28%)', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700 }}>PRIX</div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, fontWeight: 700, color: accent }}>{fmt(p.price)} <span style={{ fontSize: 11 }}>XOF</span></div>
        </div>
        <button onClick={() => nav.openSheet('pay', { id: p.id })} style={{ flex: 1, border: 'none', cursor: 'pointer', padding: '15px 16px', borderRadius: 16, fontSize: 15, fontWeight: 800, background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: `0 10px 24px ${accent}55` }}>
          <Icon d={G.cart} size={19} /> Payer · protégé
        </button>
      </div>
    </div>
  )
}
