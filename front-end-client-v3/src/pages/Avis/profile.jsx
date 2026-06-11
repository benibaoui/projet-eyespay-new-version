import React from 'react'
import {
  EYESPAY, Icon, Avatar,
  G, Verified, Stars, MediaBG, PricePill, kCount,
  PEOPLE, BOUTIQUES, POSTS, useNav, GlassBtn, TopBar, I,
} from './data.jsx'
import { MosaicCard } from './feed.jsx'
import { ReviewRow } from './detail.jsx'

// ════════════════════════════════════════════════════════════
// Avis & Achats · PROFIL
// Header cinématique · carte de confiance · réputation/badges · stats · onglets.
// ════════════════════════════════════════════════════════════

// ── achats partagés de "nick" (alimentent aussi le fil) ──────
const NICK_POSTS = [
  { id: 'n1', user: 'nick', shop: 'coumba', product: 'Petit-déj solo', price: 3500, hue: 45, type: 'photo', rating: 5,
    caption: 'Mon café du matin avant le boulot — service rapide et toujours au top. Payé en 2 sec avec Eyespay.', likes: 47, comments: 6, time: '2 j' },
  { id: 'n2', user: 'nick', shop: 'techc', product: 'Câble USB-C tressé', price: 3500, hue: 215, type: 'photo', rating: 4,
    caption: 'Solide, charge vite. Petit prix mais ça fait le job, je recommande.', likes: 19, comments: 2, time: '6 j' },
]
// seed une seule fois dans POSTS (idempotent)
if (!window.__nickSeeded) {
  window.__nickSeeded = true
  NICK_POSTS.forEach(p => { if (!POSTS.find(x => x.id === p.id)) POSTS.push(p) })
}

// ── paiements Eyespay récents en attente d'avis ──────────────
const NICK_PENDING = [
  { shop: 'glow',    product: 'Crème hydratante',  price: 8900, hue: 350, when: 'Hier' },
  { shop: 'sneaker', product: 'Chaussettes ×3',     price: 4000, hue: 320, when: 'Il y a 3 j' },
  { shop: 'saphir',  product: 'Carnet cuir',        price: 5000, hue: 165, when: 'Il y a 5 j' },
]

// ── méta identité (lieu / membre depuis / rôle) ──────────────
const PROFILE_META = {
  nick:   { loc: 'Abidjan, CI', since: '2024', role: 'Acheteur de confiance' },
  adjoua: { loc: 'Abidjan, CI', since: '2022', role: 'Top contributrice' },
  moussa: { loc: 'Abidjan, CI', since: '2021', role: 'Expert tech vérifié' },
  awa:    { loc: 'Abidjan, CI', since: '2022', role: 'Guide food de confiance' },
  koffi:  { loc: 'Abidjan, CI', since: '2023', role: 'Membre vérifié' },
  fatou:  { loc: 'Abidjan, CI', since: '2022', role: 'Beauté · vérifiée' },
  yao:    { loc: 'Abidjan, CI', since: '2023', role: 'Membre vérifié' },
}

// ── niveaux de réputation (liés aux actions vérifiées) ───────
function repFor(key, sharedCount) {
  if (key === 'nick') {
    return { level: 'Explorateur', next: 'Habitué', pct: 42, remain: '1 avis publié', verified: 5 }
  }
  return { level: 'Ambassadeur', next: 'Légende', pct: 76, remain: '12 avis utiles', verified: Math.max(18, sharedCount * 4) }
}

// ════════════════════════════════════════════════════════════
// Petits blocs
// ════════════════════════════════════════════════════════════

// Carte de confiance "vérifié par Eyespay" — pièce centrale de l'idéologie
function TrustCard({ accent }) {
  return (
    <div style={{
      marginTop: 18, padding: '14px 15px', borderRadius: 18, position: 'relative', overflow: 'hidden',
      display: 'flex', alignItems: 'center', gap: 12,
      background: 'linear-gradient(155deg, rgba(74,222,128,0.12) 0%, rgba(163,230,53,0.04) 60%, rgba(255,255,255,0.02) 100%)',
      border: '1px solid rgba(74,222,128,0.22)',
    }}>
      <div style={{ position: 'absolute', top: -40, right: -30, width: 150, height: 150, borderRadius: '50%',
        background: `radial-gradient(circle, ${accent}26 0%, transparent 70%)`, pointerEvents: 'none' }} />
      <div style={{ width: 38, height: 38, borderRadius: 12, flexShrink: 0, background: accent, color: '#06231a',
        display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 6px 16px ${accent}55`, position: 'relative' }}>
        <Icon d={G.shield} size={21} />
      </div>
      <div style={{ flex: 1, minWidth: 0, position: 'relative' }}>
        <div style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>Profil vérifié Eyespay</div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 2, textWrap: 'pretty' }}>
          Chaque avis vient d'un paiement réel.
        </div>
      </div>
    </div>
  )
}

// Bande de stats à 3 colonnes
function StatStrip({ stats, onTap }) {
  return (
    <div style={{ marginTop: 12, display: 'flex', borderRadius: 20, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, overflow: 'hidden' }}>
      {stats.map((s, i) => (
        <div key={s.l} onClick={() => onTap && onTap(s)} style={{
          flex: 1, padding: '14px 6px', textAlign: 'center', cursor: onTap ? 'pointer' : 'default',
          borderLeft: i ? `1px solid ${EYESPAY.cardLine}` : 'none',
        }}>
          <div style={{ fontSize: 19, fontWeight: 800, color: '#fff', fontFamily: 'JetBrains Mono, monospace' }}>{s.v}</div>
          <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, marginTop: 2 }}>{s.l}</div>
        </div>
      ))}
    </div>
  )
}

// "Prêts à être notés" — paiements Eyespay récents → invitations à noter
function PendingReviews({ accent }) {
  const nav = useNav()
  return (
    <div style={{ marginTop: 22 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <Icon d={G.bolt} size={16} style={{ color: accent }} />
        <span style={{ fontSize: 13, fontWeight: 800 }}>Prêts à être notés</span>
        <span style={{ fontSize: 11, fontWeight: 800, color: '#06231a', background: accent, borderRadius: 999, padding: '2px 8px' }}>{NICK_PENDING.length}</span>
      </div>
      <div className="hs" style={{ display: 'flex', gap: 11, overflowX: 'auto', margin: '0 -18px', padding: '0 18px 2px' }}>
        {NICK_PENDING.map((p, i) => {
          const shop = BOUTIQUES[p.shop]
          return (
            <div key={i} style={{ flexShrink: 0, width: 168, borderRadius: 18, overflow: 'hidden', background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}` }}>
              <div style={{ position: 'relative', height: 96 }}>
                <MediaBG hue={p.hue} type="photo" showStamp={false} />
                <div style={{ position: 'absolute', top: 8, left: 8 }}><PricePill price={p.price} accent={accent} /></div>
                <div style={{ position: 'absolute', bottom: 7, left: 8, fontSize: 10, fontWeight: 700, color: '#fff', textShadow: '0 1px 4px rgba(0,0,0,0.6)' }}>{p.when}</div>
              </div>
              <div style={{ padding: '10px 11px 11px' }}>
                <div style={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.product}</div>
                <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, margin: '2px 0 9px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{shop.name}</div>
                <button onClick={() => nav.push('compose')} style={{ width: '100%', border: 'none', cursor: 'pointer', padding: '9px', borderRadius: 11,
                  fontSize: 12, fontWeight: 800, background: `${accent}1f`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, whiteSpace: 'nowrap' }}>
                  <Icon d={G.star} size={13} /> Donner mon avis
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// Ligne boutique suivie
function ShopRow({ shopKey, accent, onClick }) {
  const shop = BOUTIQUES[shopKey]
  return (
    <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, borderRadius: 16, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer' }}>
      <div style={{ width: 46, height: 46, borderRadius: 13, flexShrink: 0, position: 'relative', overflow: 'hidden' }}>
        <MediaBG hue={shop.hue} type="photo" showStamp={false} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <span style={{ fontSize: 13.5, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{shop.name}</span>
          {shop.verified && <Verified accent={accent} size={12} />}
        </div>
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, marginTop: 1 }}>{shop.cat} · {kCount(shop.followers)} abonnés</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 800, color: EYESPAY.yellow }}>
        <Icon d={G.star} size={13} stroke={0} style={{ fill: EYESPAY.yellow }} /> {shop.rating}
      </div>
    </div>
  )
}

// ════════════════════════════════════════════════════════════
// PROFIL
// ════════════════════════════════════════════════════════════
export function ProfileScreen({ params, accent = EYESPAY.greenBright }) {
  const nav = useNav()
  const key = params.id || 'nick'
  const person = PEOPLE[key]
  const meta = PROFILE_META[key] || { loc: 'Abidjan, CI', since: '2023', role: 'Membre vérifié' }
  const isMe = key === 'nick'
  const [follow, setFollow] = React.useState(false)
  const [tab, setTab] = React.useState('achats')

  const mine = isMe ? NICK_POSTS : POSTS.filter(p => p.user === key)
  const sharedCount = mine.length || (isMe ? 0 : 12)
  const rep = repFor(key, sharedCount)
  const gridPosts = mine.length ? mine : POSTS.filter(p => p.user !== key).slice(0, 4)
  const heights = [160, 188, 150, 196, 142, 178]
  const followedShops = isMe ? ['coumba', 'techc', 'glow'] : ['akwaba', 'sneaker']

  const stats = [
    { l: 'Achats partagés', v: kCount(sharedCount), tab: 'achats' },
    { l: 'Abonnés', v: kCount(person.followers) },
    { l: 'Abonnements', v: kCount(person.following) },
  ]

  const TABS = [
    { k: 'achats', label: 'Achats', icon: G.grid },
    { k: 'avis', label: 'Avis', icon: G.star },
    { k: 'boutiques', label: 'Boutiques', icon: G.cart },
  ]

  return (
    <div className="scr" style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, color: '#fff', fontFamily: 'Inter, sans-serif', overflowY: 'auto' }}>
      <TopBar title="" transparent
        action={isMe
          ? <GlassBtn d={G.menu} onClick={() => nav.setDrawer(true)} />
          : <GlassBtn d={G.share} onClick={() => nav.flash('Profil partagé ✓')} />} />

      {/* cover cinématique */}
      <div style={{ position: 'relative', height: 168, overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0,
          background: `radial-gradient(120% 150% at 26% -20%, oklch(0.64 0.16 152) 0%, oklch(0.42 0.13 158) 38%, ${EYESPAY.bgDeep} 82%)` }} />
        <div style={{ position: 'absolute', inset: 0,
          background: 'radial-gradient(rgba(255,255,255,0.10) 1px, transparent 1.4px)', backgroundSize: '15px 15px', maskImage: 'linear-gradient(180deg, #000 0%, transparent 75%)' }} />
        <div style={{ position: 'absolute', top: -50, right: -30, width: 200, height: 200, borderRadius: '50%',
          background: `radial-gradient(circle, ${EYESPAY.greenLime}33 0%, transparent 70%)`, filter: 'blur(6px)' }} />
      </div>

      <div style={{ padding: '0 18px 40px', marginTop: -54, position: 'relative' }}>
        {/* avatar + action principale */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div style={{ position: 'relative' }}>
            <div style={{ padding: 3, borderRadius: '50%', background: `linear-gradient(135deg, ${EYESPAY.greenLime}, ${accent})`, boxShadow: `0 8px 24px ${accent}44` }}>
              <div style={{ borderRadius: '50%', border: `3px solid ${EYESPAY.bgDeep}` }}>
                <Avatar name={person.name} size={88} ring="transparent" />
              </div>
            </div>
            <div style={{ position: 'absolute', right: 4, bottom: 4 }}><Verified accent={accent} size={26} /></div>
          </div>
          <div style={{ display: 'flex', gap: 8, paddingBottom: 8 }}>
            {isMe ? (
              <React.Fragment>
                <GlassBtn d={I.qr.props.d} onClick={() => nav.flash('Ton QR profil')} size={42} />
                <button onClick={() => nav.flash('Édition du profil')} style={{ border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer', padding: '0 18px', height: 42, borderRadius: 999, fontSize: 13.5, fontWeight: 800, background: 'rgba(255,255,255,0.06)', color: '#fff', display: 'flex', alignItems: 'center', gap: 7 }}>
                  <Icon d={G.text} size={15} /> Modifier
                </button>
              </React.Fragment>
            ) : (
              <React.Fragment>
                <GlassBtn d={G.comment} onClick={() => nav.flash('Message envoyé bientôt')} size={42} />
                <button onClick={() => { setFollow(f => !f); nav.flash(follow ? 'Désabonné' : 'Abonné ✓') }} style={{ border: 'none', cursor: 'pointer', padding: '0 26px', height: 42, borderRadius: 999, fontSize: 13.5, fontWeight: 800, background: follow ? 'rgba(255,255,255,0.1)' : accent, color: follow ? '#fff' : '#06231a', boxShadow: follow ? 'none' : `0 8px 20px ${accent}44` }}>{follow ? 'Suivi' : 'Suivre'}</button>
              </React.Fragment>
            )}
          </div>
        </div>

        {/* identité */}
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 7 }}>
          <h1 style={{ margin: 0, fontSize: 23, fontWeight: 800, letterSpacing: -0.5, whiteSpace: 'nowrap' }}>{person.name}</h1>
          <Verified accent={accent} size={16} />
        </div>
        <div style={{ marginTop: 7 }}>
          <span style={{ fontSize: 11, fontWeight: 800, color: accent, background: `${accent}1c`, border: `1px solid ${accent}40`, borderRadius: 999, padding: '4px 10px', display: 'inline-flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap' }}>
            <Icon d={G.shield} size={11} /> {meta.role}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: EYESPAY.textMuted, marginTop: 5 }}>
          <span>{person.handle}</span>
          <span style={{ opacity: 0.5 }}>·</span>
          <Icon d={G.loc} size={12} style={{ color: EYESPAY.textMuted }} />
          <span>{meta.loc}</span>
          <span style={{ opacity: 0.5 }}>·</span>
          <span>Depuis {meta.since}</span>
        </div>
        <p style={{ margin: '9px 0 0', fontSize: 13.5, lineHeight: 1.5, color: 'rgba(255,255,255,0.84)', textWrap: 'pretty' }}>{person.bio}</p>

        {/* confiance + stats */}
        <TrustCard accent={accent} />
        <StatStrip stats={stats} onTap={(s) => s.tab ? setTab(s.tab) : nav.flash(s.l)} />

        {/* avis en attente (moi uniquement) */}
        {isMe && <PendingReviews accent={accent} />}

        {/* onglets */}
        <div style={{ marginTop: 22, display: 'flex', gap: 6, padding: 4, borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: `1px solid ${EYESPAY.cardLine}` }}>
          {TABS.map(t => {
            const active = tab === t.k
            return (
              <button key={t.k} onClick={() => setTab(t.k)} style={{
                flex: 1, border: 'none', cursor: 'pointer', padding: '9px 4px', borderRadius: 10,
                fontSize: 12.5, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                background: active ? accent : 'transparent', color: active ? '#06231a' : EYESPAY.textSoft,
              }}>
                <Icon d={t.icon} size={14} stroke={active ? 2 : 1.8} /> {t.label}
              </button>
            )
          })}
        </div>

        {/* contenu onglet */}
        <div style={{ marginTop: 16 }}>
          {tab === 'achats' && (
            (isMe && mine.length === 0) ? (
              <EmptyShare accent={accent} />
            ) : (
              <div style={{ columns: 2, columnGap: 10 }}>
                {gridPosts.map((p, i) => (
                  <MosaicCard key={p.id + i} post={p} h={heights[i % heights.length]} accent={accent} onClick={() => nav.push('purchase', { id: p.id })} />
                ))}
              </div>
            )
          )}
          {tab === 'avis' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {(mine.length ? mine : POSTS.slice(0, 3)).map((p, i) => (
                <ReviewRow key={p.id + i} post={p} accent={accent} onClick={() => nav.push('purchase', { id: p.id })} />
              ))}
            </div>
          )}
          {tab === 'boutiques' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {followedShops.map(sk => (
                <ShopRow key={sk} shopKey={sk} accent={accent} onClick={() => nav.push('boutique', { id: sk })} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// état vide raffiné
function EmptyShare({ accent }) {
  const nav = useNav()
  return (
    <div style={{ padding: '34px 20px', borderRadius: 20, background: EYESPAY.cardFill, border: `1px dashed ${EYESPAY.cardLine}`, textAlign: 'center' }}>
      <div style={{ width: 56, height: 56, borderRadius: 18, background: `${accent}1f`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}><Icon d={G.cart} size={26} /></div>
      <div style={{ fontSize: 15, fontWeight: 800 }}>Partage ton premier achat</div>
      <p style={{ margin: '6px auto 16px', fontSize: 13, color: EYESPAY.textSoft, maxWidth: 240, lineHeight: 1.45 }}>Choisis un paiement Eyespay récent et raconte ton expérience à la communauté.</p>
      <button onClick={() => nav.push('compose')} style={{ border: 'none', cursor: 'pointer', padding: '12px 22px', borderRadius: 14, fontSize: 14, fontWeight: 800, background: accent, color: '#06231a', boxShadow: `0 8px 20px ${accent}44` }}>+ Publier un avis</button>
    </div>
  )
}
