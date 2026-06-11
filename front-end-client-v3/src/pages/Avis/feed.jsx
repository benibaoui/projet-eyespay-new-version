import React from 'react'
import {
  EYESPAY, Icon, I, Avatar,
  G, Verified, Stars, MediaBG, PricePill, kCount,
  PEOPLE, BOUTIQUES, POSTS, useNav, GlassBtn,
} from './data.jsx'
import { toggleLikePost, bumpCommentCount } from './store.jsx'

// ════════════════════════════════════════════════════════════
// Avis & Achats · écrans FEED & HUB
// DiscoverScreen (hub) · ForYouScreen (reels) · AchatsScreen · NavDrawer
// ════════════════════════════════════════════════════════════

// ── Tiroir de navigation latéral ──────────────────────────────
export function NavDrawer() {
  const nav = useNav()
  const open = nav.drawer
  const items = [
    { key: 'discover', label: 'Découvrir', sub: 'Explorer la communauté', d: G.grid },
    { key: 'foryou',   label: 'Pour toi', sub: 'Le fil immersif', d: G.flame },
    { key: 'achats',   label: 'Achats du jour', sub: 'Les pépites validées', d: G.bolt },
    { key: 'compose',  label: 'Publier un avis', sub: 'Depuis un achat Eyespay', d: G.plus },
    { key: 'profile',  label: 'Mon profil', sub: 'Mes achats & avis', d: null, person: 'nick' },
  ]
  const current = nav.top.screen
  return (
    <>
      <div onClick={() => nav.setDrawer(false)} style={{
        position: 'absolute', inset: 0, zIndex: 90, background: 'rgba(0,0,0,0.55)',
        backdropFilter: 'blur(2px)', opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none',
        transition: 'opacity .25s',
      }} />
      <div style={{
        position: 'absolute', top: 0, bottom: 0, left: 0, width: 296, zIndex: 91,
        transform: open ? 'translateX(0)' : 'translateX(-104%)', transition: 'transform .3s cubic-bezier(.3,.8,.3,1)',
        background: 'linear-gradient(170deg, #0d1f17 0%, #060d09 100%)',
        borderRight: '1px solid rgba(255,255,255,0.08)', boxShadow: '24px 0 60px rgba(0,0,0,0.5)',
        padding: '64px 14px 24px', display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 8px 18px' }}>
          <div>
            <div style={{ fontSize: 11, color: EYESPAY.greenBright, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}>Eyespay</div>
            <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.6, color: '#fff', marginTop: 1 }}>Communauté</div>
          </div>
          <GlassBtn d={G.x} onClick={() => nav.setDrawer(false)} size={34} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {items.map(it => {
            const active = current === it.key
            return (
              <div key={it.key} onClick={() => nav.go(it.key)} style={{
                display: 'flex', alignItems: 'center', gap: 13, padding: '12px 12px', borderRadius: 16, cursor: 'pointer',
                background: active ? 'rgba(74,222,128,0.12)' : 'transparent',
                border: active ? '1px solid rgba(74,222,128,0.25)' : '1px solid transparent',
              }}>
                <div style={{ width: 40, height: 40, borderRadius: 13, flexShrink: 0,
                  background: active ? EYESPAY.greenBright : 'rgba(255,255,255,0.06)',
                  color: active ? '#06231a' : '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {it.person ? <Avatar name={PEOPLE[it.person].name} size={30} ring="transparent" /> : <Icon d={it.d} size={20} stroke={2.1} />}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>{it.label}</div>
                  <div style={{ fontSize: 11, color: EYESPAY.textMuted }}>{it.sub}</div>
                </div>
                {active && <span style={{ width: 7, height: 7, borderRadius: '50%', background: EYESPAY.greenBright }} />}
              </div>
            )
          })}
        </div>
        <div style={{ marginTop: 'auto', padding: 14, borderRadius: 18, background: 'rgba(255,255,255,0.04)', border: `1px solid ${EYESPAY.cardLine}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: EYESPAY.greenBright, fontSize: 12, fontWeight: 800 }}>
            <Icon d={G.shield} size={16} /> Achats vérifiés
          </div>
          <p style={{ margin: '6px 0 0', fontSize: 12, lineHeight: 1.45, color: EYESPAY.textSoft, textWrap: 'pretty' }}>
            Chaque avis provient d'un paiement réel passé par Eyespay. Pas de faux avis.
          </p>
        </div>
      </div>
    </>
  )
}

// ════════════════════════════════════════════════════════════
// DÉCOUVRIR (hub)
// ════════════════════════════════════════════════════════════
export function MosaicCard({ post, h, accent, onClick }) {
  const shop = BOUTIQUES[post.shop]
  return (
    <div onClick={onClick} style={{ breakInside: 'avoid', marginBottom: 10, borderRadius: 18, overflow: 'hidden',
      background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer' }}>
      <div style={{ position: 'relative', height: h }}>
        <MediaBG hue={post.hue} type={post.type} label="" showStamp={false} photo={post.photo} />
        <div style={{ position: 'absolute', top: 8, left: 8 }}><PricePill price={post.price} accent={accent} /></div>
        {post.type === 'video' && (
          <div style={{ position: 'absolute', top: 8, right: 8, width: 26, height: 26, borderRadius: '50%',
            background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon d={G.play} size={13} stroke={0} style={{ fill: '#fff', marginLeft: 1 }} />
          </div>
        )}
        <div style={{ position: 'absolute', bottom: 8, left: 8 }}><Stars value={post.rating} size={11} /></div>
      </div>
      <div style={{ padding: '9px 11px 11px' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', lineHeight: 1.25, marginBottom: 6, textWrap: 'pretty' }}>{post.product}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Avatar name={PEOPLE[post.user].name} size={20} ring={EYESPAY.bgPanel} />
          <span style={{ fontSize: 11, color: EYESPAY.textSoft, flex: 1, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{shop.name}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 11, fontWeight: 700, color: EYESPAY.textMuted }}>
            <Icon d={G.heart} size={12} stroke={0} style={{ fill: EYESPAY.rose }} /> {kCount(post.likes)}
          </span>
        </div>
      </div>
    </div>
  )
}

export function DiscoverScreen({ accent = EYESPAY.greenBright }) {
  const nav = useNav()
  const heights = [150, 196, 188, 142, 160, 178]
  const cats = ['Tout', 'Mode', 'Food', 'Tech', 'Beauté', 'Maison']
  const [cat, setCat] = React.useState(0)
  // Filtre réel : on garde les avis dont la boutique appartient à la catégorie choisie.
  const visibles = cat === 0
    ? POSTS
    : POSTS.filter((p) => (BOUTIQUES[p.shop]?.catGroupe || 'Tout') === cats[cat])
  // Stories = auteurs d'avis réels (toi + premiers contributeurs).
  const auteurs = [...new Set(POSTS.map((p) => p.user))].slice(0, 7)
  const stories = ['nick', ...auteurs.filter((u) => u !== 'nick')].slice(0, 7)
  return (
    <div className="scr" style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, color: '#fff',
      fontFamily: 'Inter, sans-serif', overflowY: 'auto' }}>
      {/* header */}
      <div style={{ padding: '58px 18px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <GlassBtn d={G.menu} onClick={() => nav.setDrawer(true)} />
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 1 }}>Communauté</div>
            <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: -0.5, marginTop: 1 }}>Découvrir</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <GlassBtn d={I.search.props.d} onClick={() => nav.push('search')} />
            <GlassBtn d={G.plus} accent={accent} fill onClick={() => nav.push('compose')} />
          </div>
        </div>
      </div>

      {/* stories */}
      <div className="hs" style={{ display: 'flex', gap: 14, overflowX: 'auto', padding: '18px 18px 4px' }}>
        {stories.map((s, i) => (
          <div key={s} onClick={() => i === 0 ? nav.push('compose') : nav.push('profile', { id: s })}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, flexShrink: 0, cursor: 'pointer' }}>
            <div style={{ padding: 2.5, borderRadius: '50%', background: i === 0 ? 'transparent' : `linear-gradient(135deg, ${accent}, ${EYESPAY.greenLime})` }}>
              <div style={{ padding: 2, borderRadius: '50%', background: EYESPAY.bgDeep }}>
                {i === 0
                  ? <div style={{ width: 52, height: 52, borderRadius: '50%', background: EYESPAY.cardFill, border: `1.5px dashed ${EYESPAY.cardLine}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: accent }}><Icon d={G.plus} size={20} stroke={2.2} /></div>
                  : <Avatar name={PEOPLE[s].name} size={52} ring={EYESPAY.bgDeep} />}
              </div>
            </div>
            <span style={{ fontSize: 10, color: EYESPAY.textSoft, fontWeight: 600 }}>{i === 0 ? 'Toi' : PEOPLE[s].name.split(' ')[0]}</span>
          </div>
        ))}
      </div>

      {/* categories */}
      <div className="hs" style={{ display: 'flex', gap: 7, overflowX: 'auto', padding: '12px 18px 14px' }}>
        {cats.map((c, i) => (
          <span key={c} onClick={() => setCat(i)} style={{ flexShrink: 0, padding: '7px 14px', borderRadius: 999, fontSize: 12.5, fontWeight: 700, cursor: 'pointer',
            background: i === cat ? '#fff' : EYESPAY.cardFill, color: i === cat ? '#06231a' : EYESPAY.textSoft,
            border: i === cat ? 'none' : `1px solid ${EYESPAY.cardLine}` }}>{c}</span>
        ))}
      </div>

      {/* mosaic — avis réels, filtrés par catégorie */}
      <div style={{ columns: 2, columnGap: 10, padding: '0 18px 40px' }}>
        {visibles.map((p, i) => <MosaicCard key={p.id} post={p} h={heights[i % heights.length]} accent={accent} onClick={() => nav.push('purchase', { id: p.id })} />)}
      </div>
      {visibles.length === 0 && (
        <div style={{ padding: '20px 18px 60px', textAlign: 'center', color: EYESPAY.textMuted, fontSize: 13 }}>
          Aucun avis dans cette catégorie pour l'instant.
        </div>
      )}
    </div>
  )
}

// ════════════════════════════════════════════════════════════
// POUR TOI (reels, snap vertical)
// ════════════════════════════════════════════════════════════
function RailBtn({ d, label, fill, accent, onClick }) {
  return (
    <div onClick={onClick} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, cursor: 'pointer' }}>
      <div style={{ width: 46, height: 46, borderRadius: '50%', background: 'rgba(0,0,0,0.32)', backdropFilter: 'blur(8px)',
        border: '1px solid rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: fill ? accent : '#fff' }}>
        <Icon d={d} size={23} stroke={fill ? 0 : 1.8} style={fill ? { fill: accent } : {}} />
      </div>
      {label !== '' && <span style={{ fontSize: 11, fontWeight: 700, color: '#fff', textShadow: '0 1px 4px rgba(0,0,0,0.6)' }}>{label}</span>}
    </div>
  )
}

export function ReelPost({ post, accent }) {
  const nav = useNav()
  const shop = BOUTIQUES[post.shop]
  const person = PEOPLE[post.user]
  const liked = !!post.likedByMe
  const [saved, setSaved] = React.useState(false)
  return (
    <div style={{ position: 'relative', height: '100%', scrollSnapAlign: 'start', flexShrink: 0, background: '#000' }}>
      <MediaBG hue={post.hue} type={post.type} label={post.product} />

      {/* rail droit */}
      <div style={{ position: 'absolute', right: 12, bottom: 176, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, zIndex: 6 }}>
        <div onClick={() => nav.push('profile', { id: post.user })} style={{ position: 'relative', cursor: 'pointer' }}>
          <Avatar name={person.name} size={48} ring="#fff" />
          <div style={{ position: 'absolute', bottom: -8, left: '50%', transform: 'translateX(-50%)', width: 22, height: 22, borderRadius: '50%', background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #000' }}>
            <Icon d={G.plus} size={13} stroke={2.6} />
          </div>
        </div>
        <RailBtn d={G.heart} label={kCount(post.likes)} fill={liked} accent={EYESPAY.rose} onClick={() => toggleLikePost(post.id)} />
        <RailBtn d={G.comment} label={kCount(post.comments)} onClick={() => nav.openSheet('comments', { id: post.id, onComment: () => bumpCommentCount(post.id) })} />
        <RailBtn d={G.share} label="Partager" onClick={() => nav.flash('Lien copié ✓')} />
        <RailBtn d={G.bookmark} label="Garder" fill={saved} accent={EYESPAY.yellow} onClick={() => { setSaved(v => !v); nav.flash(saved ? 'Retiré' : 'Enregistré ✓') }} />
      </div>

      {/* overlay bas */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 34, padding: '0 76px 0 18px', zIndex: 5 }}>
        <div onClick={() => nav.push('profile', { id: post.user })} style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8, cursor: 'pointer' }}>
          <span style={{ fontSize: 16, fontWeight: 800, textShadow: '0 1px 6px rgba(0,0,0,0.6)' }}>{person.handle}</span>
          <Verified accent={accent} />
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>· {post.time}</span>
        </div>
        <div style={{ marginBottom: 8 }}><Stars value={post.rating} size={14} /></div>
        <p style={{ margin: '0 0 12px', fontSize: 14, lineHeight: 1.4, color: 'rgba(255,255,255,0.92)', textShadow: '0 1px 6px rgba(0,0,0,0.55)', textWrap: 'pretty' }}>{post.caption}</p>
        {/* bande achat → détail */}
        <div onClick={() => nav.push('purchase', { id: post.id })} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 16,
          background: 'rgba(10,26,19,0.62)', backdropFilter: 'blur(16px) saturate(150%)', border: '1px solid rgba(255,255,255,0.12)', cursor: 'pointer' }}>
          <div onClick={(e) => { e.stopPropagation(); nav.push('boutique', { id: post.shop }) }} style={{ width: 36, height: 36, borderRadius: 11, background: `${accent}26`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{I.shop}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{post.product}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: 4 }}><Icon d={G.loc} size={11} /> {shop.name}</div>
          </div>
          <PricePill price={post.price} accent={accent} />
        </div>
      </div>
    </div>
  )
}

export function ForYouScreen({ accent = EYESPAY.greenLime }) {
  const nav = useNav()
  const tabs = ['Pour toi', 'Suivis', 'Près de toi']
  const [tab, setTab] = React.useState(0)
  const scrollRef = React.useRef(null)
  React.useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = 0 }, [tab])
  const feed = tab === 1 ? POSTS.slice(1) : tab === 2 ? [POSTS[2], POSTS[0], POSTS[5]] : POSTS
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#000', color: '#fff', fontFamily: 'Inter, sans-serif' }}>
      {/* fil scroll-snap */}
      <div ref={scrollRef} className="scr" style={{ position: 'absolute', inset: 0, overflowY: 'auto', scrollSnapType: 'y mandatory', display: 'flex', flexDirection: 'column' }}>
        {feed.map(p => <ReelPost key={p.id + tab} post={p} accent={accent} />)}
      </div>

      {/* overlay haut : menu + onglets + recherche */}
      <div style={{ position: 'absolute', top: 56, left: 0, right: 0, padding: '0 14px', display: 'flex', alignItems: 'center', zIndex: 12 }}>
        <GlassBtn d={G.menu} onClick={() => nav.setDrawer(true)} />
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16 }}>
          {tabs.map((t, i) => (
            <span key={t} onClick={() => setTab(i)} style={{ fontSize: 15, fontWeight: i === tab ? 800 : 600, cursor: 'pointer',
              color: i === tab ? '#fff' : 'rgba(255,255,255,0.55)', textShadow: '0 1px 6px rgba(0,0,0,0.5)', position: 'relative', paddingBottom: 5 }}>
              {t}
              {i === tab && <span style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: 22, height: 3, borderRadius: 9, background: accent }} />}
            </span>
          ))}
        </div>
        <GlassBtn d={I.search.props.d} onClick={() => nav.push('search')} />
      </div>

      {/* indice scroll */}
      <div style={{ position: 'absolute', right: 22, bottom: 12, fontSize: 10, color: 'rgba(255,255,255,0.4)', fontFamily: 'JetBrains Mono, monospace', zIndex: 6 }}>↑ glisser</div>
    </div>
  )
}

// ════════════════════════════════════════════════════════════
// ACHATS DU JOUR (pile de cartes)
// ════════════════════════════════════════════════════════════
export function PillAction({ d, label, fill, accent, onClick }) {
  return (
    <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '9px 13px', borderRadius: 999, cursor: 'pointer',
      background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', color: fill ? accent : '#fff' }}>
      <Icon d={d} size={17} stroke={fill ? 0 : 1.8} style={fill ? { fill: accent } : {}} />
      {label !== '' && <span style={{ fontSize: 12.5, fontWeight: 700 }}>{label}</span>}
    </div>
  )
}

export function AchatsScreen({ accent = EYESPAY.greenBright }) {
  const nav = useNav()
  const [idx, setIdx] = React.useState(0)
  if (POSTS.length === 0) {
    return (
      <div style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, padding: 30, textAlign: 'center' }}>
        <div style={{ position: 'absolute', top: 54, left: 14 }}><GlassBtn d={G.menu} onClick={() => nav.setDrawer(true)} /></div>
        <Icon d={G.bolt} size={34} style={{ color: EYESPAY.textMuted }} />
        <div style={{ fontSize: 15, fontWeight: 800 }}>Pas encore d'achats partagés</div>
        <div style={{ fontSize: 13, color: EYESPAY.textMuted, maxWidth: 240, lineHeight: 1.45 }}>Les avis vérifiés de la communauté apparaîtront ici.</div>
      </div>
    )
  }
  const p = POSTS[idx % POSTS.length]
  const shop = BOUTIQUES[p.shop]
  const person = PEOPLE[p.user]
  const advance = () => setIdx(i => (i + 1) % POSTS.length)
  return (
    <div style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, color: '#fff', fontFamily: 'Inter, sans-serif' }}>
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(70% 50% at 50% 0%, oklch(0.4 0.12 ${p.hue})55 0%, transparent 65%), ${EYESPAY.bgDeep}`, transition: 'background .3s' }} />

      {/* header */}
      <div style={{ position: 'absolute', top: 54, left: 0, right: 0, padding: '0 14px', zIndex: 8, display: 'flex', alignItems: 'center', gap: 12 }}>
        <GlassBtn d={G.menu} onClick={() => nav.setDrawer(true)} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 18, fontWeight: 800, letterSpacing: -0.5 }}>Achats du jour</div>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted }}>Les pépites validées par la commu</div>
        </div>
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: EYESPAY.textMuted }}>{String(idx + 1).padStart(2, '0')} / {String(POSTS.length).padStart(2, '0')}</span>
      </div>

      {/* points de page */}
      <div style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', gap: 6, zIndex: 8 }}>
        {POSTS.map((_, i) => <span key={i} style={{ width: 5, height: i === idx ? 18 : 5, borderRadius: 9, background: i === idx ? accent : 'rgba(255,255,255,0.25)', transition: 'all .2s' }} />)}
      </div>

      {/* aperçu derrière */}
      <div style={{ position: 'absolute', left: 28, right: 28, top: 122, bottom: 150, borderRadius: 30, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.06)', transform: 'translateY(14px) scale(0.96)' }} />

      {/* carte principale */}
      <div onClick={advance} style={{ position: 'absolute', left: 18, right: 18, top: 108, bottom: 122, borderRadius: 30, overflow: 'hidden', boxShadow: '0 30px 70px rgba(0,0,0,0.55)', border: '1px solid rgba(255,255,255,0.1)', cursor: 'pointer' }}>
        <MediaBG hue={p.hue} type={p.type} label={p.product} />

        <div onClick={(e) => { e.stopPropagation(); nav.push('boutique', { id: p.shop }) }} style={{ position: 'absolute', top: 14, left: 14, display: 'flex', alignItems: 'center', gap: 8, padding: '7px 12px 7px 7px', borderRadius: 999, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.14)', cursor: 'pointer' }}>
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: `${accent}30`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon d={I.shop.props.d} size={15} /></div>
          <span style={{ fontSize: 12.5, fontWeight: 700 }}>{shop.name}</span>
          <Verified accent={accent} size={15} />
        </div>

        <div style={{ position: 'absolute', top: 14, right: 14 }}><Stars value={p.rating} size={13} /></div>

        <div style={{ position: 'absolute', left: 14, right: 14, bottom: 14 }}>
          <div onClick={(e) => { e.stopPropagation(); nav.push('profile', { id: p.user }) }} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, cursor: 'pointer' }}>
            <Avatar name={person.name} size={28} ring="transparent" />
            <span style={{ fontSize: 13, fontWeight: 700, textShadow: '0 1px 5px rgba(0,0,0,0.6)' }}>{person.name}</span>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>· {p.time}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 10 }}>
            <div style={{ minWidth: 0 }} onClick={(e) => { e.stopPropagation(); nav.push('purchase', { id: p.id }) }}>
              <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: -0.4, textShadow: '0 1px 6px rgba(0,0,0,0.5)' }}>{p.product}</div>
              <p style={{ margin: '4px 0 0', fontSize: 12.5, color: 'rgba(255,255,255,0.78)', lineHeight: 1.35, textWrap: 'pretty' }}>{p.caption}</p>
            </div>
            <PricePill price={p.price} accent={accent} big />
          </div>
        </div>
      </div>

      {/* barre d'action */}
      <div style={{ position: 'absolute', left: 18, right: 18, bottom: 44, display: 'flex', alignItems: 'center', gap: 8, zIndex: 8 }}>
        <PillAction d={G.heart} label={kCount(p.likes)} fill={!!p.likedByMe} accent={EYESPAY.rose} onClick={() => toggleLikePost(p.id)} />
        <PillAction d={G.comment} label={kCount(p.comments)} onClick={() => nav.openSheet('comments', { id: p.id, onComment: () => bumpCommentCount(p.id) })} />
        <PillAction d={G.bookmark} label="" onClick={() => nav.flash('Enregistré ✓')} />
        <button onClick={() => nav.openSheet('pay', { id: p.id })} style={{ marginLeft: 'auto', flex: 1, border: 'none', cursor: 'pointer', padding: '13px 16px', borderRadius: 999, fontSize: 13.5, fontWeight: 800, background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, boxShadow: `0 10px 24px ${accent}55` }}>
          <Icon d={G.cart} size={17} /> Payer pareil
        </button>
      </div>
    </div>
  )
}
