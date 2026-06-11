import React from 'react'
import {
  EYESPAY, Icon, I, Avatar, fmt,
  G, Verified, Stars, MediaBG, PricePill, kCount,
  PEOPLE, BOUTIQUES, POSTS, postById, useNav, GlassBtn, TopBar,
} from './data.jsx'
import { PillAction } from './feed.jsx'
import { toggleLikePost, bumpCommentCount } from './store.jsx'

// ════════════════════════════════════════════════════════════
// Avis & Achats · écrans DÉTAIL
// PurchaseScreen (achat/article) · ReviewRow · SimTile
// ════════════════════════════════════════════════════════════

// ligne d'avis (compacte) pour les listes
export function ReviewRow({ post, accent, onClick }) {
  const person = PEOPLE[post.user]
  return (
    <div onClick={onClick} style={{ display: 'flex', gap: 11, padding: 13, borderRadius: 16, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer' }}>
      <Avatar name={person.name} size={38} ring={EYESPAY.bgPanel} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 13, fontWeight: 700 }}>{person.name}</span>
          <Verified accent={accent} size={13} />
          <span style={{ fontSize: 11, color: EYESPAY.textDim, marginLeft: 'auto' }}>{post.time}</span>
        </div>
        <div style={{ margin: '3px 0 5px' }}><Stars value={post.rating} size={11} /></div>
        <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.4, color: EYESPAY.textSoft, textWrap: 'pretty' }}>{post.caption}</p>
      </div>
    </div>
  )
}

// tuile "similaire" horizontale
export function SimTile({ post, accent, onClick }) {
  return (
    <div onClick={onClick} style={{ flexShrink: 0, width: 138, borderRadius: 16, overflow: 'hidden', background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer' }}>
      <div style={{ position: 'relative', height: 110 }}>
        <MediaBG hue={post.hue} type={post.type} showStamp={false} photo={post.photo} />
        <div style={{ position: 'absolute', bottom: 7, left: 7 }}><PricePill price={post.price} accent={accent} /></div>
      </div>
      <div style={{ padding: '8px 10px 10px' }}>
        <div style={{ fontSize: 12, fontWeight: 700, lineHeight: 1.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{post.product}</div>
        <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, marginTop: 2 }}>{BOUTIQUES[post.shop].name}</div>
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════════════════
// ACHAT / DÉTAIL ARTICLE
// ════════════════════════════════════════════════════════════
export function PurchaseScreen({ params, accent = EYESPAY.greenBright }) {
  const nav = useNav()
  const post = postById(params.id) || POSTS[0]
  const shop = BOUTIQUES[post.shop]
  const person = PEOPLE[post.user]
  const liked = !!post.likedByMe
  const [follow, setFollow] = React.useState(false)
  const similar = POSTS.filter(p => p.id !== post.id).slice(0, 5)
  const otherReviews = POSTS.filter(p => p.shop === post.shop && p.id !== post.id).concat(POSTS.filter(p => p.id !== post.id)).slice(0, 2)
  return (
    <div className="scr" style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, color: '#fff', fontFamily: 'Inter, sans-serif', overflowY: 'auto' }}>
      <TopBar title="" transparent action={<GlassBtn d={G.share} onClick={() => nav.flash('Lien copié ✓')} />} />

      {/* média héro */}
      <div onClick={() => nav.openSheet('media', { id: post.id, type: post.type })} style={{ position: 'relative', height: 440, cursor: 'pointer' }}>
        <MediaBG hue={post.hue} type={post.type} label={post.product} photo={post.photo} />
        <div style={{ position: 'absolute', top: 56, right: 64 }}><GlassBtn d={G.bookmark} onClick={(e) => { e.stopPropagation(); nav.flash('Enregistré ✓') }} /></div>
        <div style={{ position: 'absolute', bottom: 16, right: 14, display: 'flex', alignItems: 'center', gap: 7, padding: '7px 12px', borderRadius: 999, background: 'rgba(0,0,0,0.42)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.14)' }}>
          <Icon d={post.type === 'video' ? G.play : G.expand} size={15} stroke={post.type === 'video' ? 0 : 1.9} style={post.type === 'video' ? { fill: '#fff' } : {}} />
          <span style={{ fontSize: 12, fontWeight: 700 }}>{post.type === 'video' ? 'Regarder' : 'Agrandir'}</span>
        </div>
        <div style={{ position: 'absolute', left: 18, bottom: 16 }}>
          <PricePill price={post.price} accent={accent} big />
        </div>
      </div>

      <div style={{ padding: '18px 18px 40px' }}>
        {/* auteur */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
          <div onClick={() => nav.push('profile', { id: post.user })} style={{ cursor: 'pointer' }}><Avatar name={person.name} size={44} ring={EYESPAY.bgPanel} /></div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 15, fontWeight: 700 }}>{person.name}</span>
              <Verified accent={accent} size={14} />
            </div>
            <div style={{ fontSize: 12, color: EYESPAY.textMuted }}>{person.handle} · {post.time}</div>
          </div>
          <button onClick={() => { setFollow(f => !f); nav.flash(follow ? 'Désabonné' : 'Abonné ✓') }} style={{ border: follow ? `1px solid ${EYESPAY.cardLine}` : 'none', cursor: 'pointer', padding: '8px 16px', borderRadius: 999, fontSize: 13, fontWeight: 800, background: follow ? 'transparent' : '#fff', color: follow ? EYESPAY.textSoft : '#06231a' }}>
            {follow ? 'Suivi' : 'Suivre'}
          </button>
        </div>

        {/* note + produit */}
        <div style={{ marginTop: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Stars value={post.rating} size={16} showVal /><span style={{ fontSize: 12, color: EYESPAY.textMuted }}>· avis vérifié</span></div>
          <h1 style={{ margin: '8px 0 0', fontSize: 23, fontWeight: 800, letterSpacing: -0.6, lineHeight: 1.15, textWrap: 'pretty' }}>{post.product}</h1>
          <p style={{ margin: '10px 0 0', fontSize: 14.5, lineHeight: 1.5, color: 'rgba(255,255,255,0.86)', textWrap: 'pretty' }}>{post.caption}</p>
        </div>

        {/* bannière vérifié-par-eyespay */}
        <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', borderRadius: 16, background: `linear-gradient(120deg, ${accent}1f, ${accent}08)`, border: `1px solid ${accent}33` }}>
          <Verified accent={accent} size={22} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: accent }}>Achat vérifié</div>
            <div style={{ fontSize: 11.5, color: EYESPAY.textSoft }}>Payé via Eyespay · {post.time === '2 h' ? "aujourd'hui" : 'récemment'}</div>
          </div>
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: EYESPAY.textMuted }}>#EP{post.id.toUpperCase()}24</span>
        </div>

        {/* carte boutique */}
        <div onClick={() => nav.push('boutique', { id: post.shop })} style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 12, padding: 13, borderRadius: 18, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer' }}>
          <div style={{ width: 46, height: 46, borderRadius: 14, background: `linear-gradient(135deg, oklch(0.6 0.16 ${shop.hue}), oklch(0.4 0.18 ${shop.hue + 30}))`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 }}>{I.shop}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span style={{ fontSize: 14.5, fontWeight: 700 }}>{shop.name}</span>{shop.verified && <Verified accent={accent} size={13} />}</div>
            <div style={{ fontSize: 11.5, color: EYESPAY.textMuted, display: 'flex', alignItems: 'center', gap: 5 }}><Stars value={shop.rating} size={10} /> {shop.rating} · {shop.reviews} avis · <Icon d={G.loc} size={11} /> {shop.loc.split(',')[0]}</div>
          </div>
          <Icon d="m9 6 6 6-6 6" size={18} style={{ color: EYESPAY.textMuted }} />
        </div>

        {/* engagement */}
        <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 10 }}>
          <PillAction d={G.heart} label={kCount(post.likes)} fill={liked} accent={EYESPAY.rose} onClick={() => toggleLikePost(post.id)} />
          <PillAction d={G.comment} label={kCount(post.comments)} onClick={() => nav.openSheet('comments', { id: post.id, onComment: () => bumpCommentCount(post.id) })} />
          <PillAction d={G.share} label="" onClick={() => nav.flash('Lien copié ✓')} />
        </div>

        {/* autres avis */}
        <div style={{ marginTop: 26 }}>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>Autres avis sur {shop.name}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {otherReviews.map(r => <ReviewRow key={r.id} post={r} accent={accent} onClick={() => nav.push('purchase', { id: r.id })} />)}
          </div>
        </div>

        {/* similaires */}
        <div style={{ marginTop: 26 }}>
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>Articles similaires</div>
          <div className="hs" style={{ display: 'flex', gap: 10, overflowX: 'auto', margin: '0 -18px', padding: '0 18px' }}>
            {similar.map(s => <SimTile key={s.id} post={s} accent={accent} onClick={() => nav.push('purchase', { id: s.id })} />)}
          </div>
        </div>
      </div>

      {/* barre d'achat collante */}
      <div style={{ position: 'sticky', bottom: 0, padding: '12px 16px calc(12px + env(safe-area-inset-bottom))', background: 'linear-gradient(180deg, transparent, rgba(4,8,6,0.92) 30%)', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div>
          <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700 }}>PRIX PAYÉ</div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, fontWeight: 700, color: accent }}>{fmt(post.price)} <span style={{ fontSize: 11 }}>XOF</span></div>
        </div>
        <button onClick={() => nav.openSheet('pay', { id: post.id })} style={{ flex: 1, border: 'none', cursor: 'pointer', padding: '15px 16px', borderRadius: 16, fontSize: 15, fontWeight: 800, background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: `0 10px 24px ${accent}55` }}>
          <Icon d={G.cart} size={19} /> Payer pareil
        </button>
      </div>
    </div>
  )
}
