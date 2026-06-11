// Eyespay — "Avis & Achats" social feed explorations
// A community feed where every post is a REAL purchase made through Eyespay.
// Each post surfaces: who bought · the boutique · the product · the price ·
// a "verified by Eyespay" mark · social actions · a fintech CTA.
//
// 4 distinct main-page directions, all on the Eyespay dark-green system:
//   AvisV1 — Reels social (full-bleed, vertical action rail)
//   AvisV2 — Reçu social (purchase becomes a hero card + "Acheter pareil")
//   AvisV3 — Mosaïque découverte (stories + Pinterest grid, browse-first)
//   AvisV4 — Card stack premium (inset swipe cards, chips flottantes)
//
// Loaded AFTER shared.jsx (uses EYESPAY, Icon, I, Avatar, fmt).

// ── Local glyphs (paths fed to <Icon d=…>) ───────────────────
const G = {
  heart:    'M12 20.4C12 20.4 3.6 15.3 3.6 9.1 3.6 6.2 5.9 4.4 8.3 4.4 10 4.4 11.3 5.3 12 6.5 12.7 5.3 14 4.4 15.7 4.4 18.1 4.4 20.4 6.2 20.4 9.1 20.4 15.3 12 20.4 12 20.4Z',
  comment:  'M21 11.5a8.5 8.5 0 0 1-12.6 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5Z',
  bookmark: 'M6 3.5h12a1 1 0 0 1 1 1V21l-7-4.4L5 21V4.5a1 1 0 0 1 1-1Z',
  play:     'M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z',
  star:     'M12 3.5l2.6 5.3 5.8.85-4.2 4.1 1 5.8L12 16.9l-5.2 2.74 1-5.8-4.2-4.1 5.8-.85Z',
  loc:      'M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  cart:     'M4 5h2l1.5 11h10L20 8H7M9 20a1 1 0 1 0 0 .01M17 20a1 1 0 1 0 0 .01',
  flame:    'M12 3c1 3 4 4 4 8a4 4 0 0 1-8 0c0-1 .5-2 1-2.5C9 11 8 12 8 14a4 4 0 0 0 8 0c0-4-3-7-4-11z',
};

// ── Verified-by-Eyespay badge ────────────────────────────────
function Verified({ size = 16, accent = '#4ade80' }) {
  return (
    <span style={{
      width: size, height: size, borderRadius: '50%', flexShrink: 0,
      background: accent, color: '#06231a',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: `0 0 8px ${accent}80`,
    }}>
      <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12l5 5L20 6" />
      </svg>
    </span>
  );
}

// ── Full-bleed media placeholder (intentional, not flat) ──────
function MediaBG({ hue = 145, type = 'photo', label = '', dim = 0 }) {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: `linear-gradient(165deg, oklch(0.56 0.15 ${hue}) 0%, oklch(0.34 0.17 ${(hue + 28) % 360}) 52%, #06120c 100%)`,
      }} />
      {/* diagonal weave */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.045) 0 6px, transparent 6px 24px)',
      }} />
      {/* soft glow top */}
      <div style={{
        position: 'absolute', top: -90, right: -60, width: 280, height: 280, borderRadius: '50%',
        background: `radial-gradient(circle, oklch(0.7 0.16 ${hue})66 0%, transparent 70%)`, filter: 'blur(8px)',
      }} />
      {/* center stamp */}
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: 12, textAlign: 'center', padding: 24,
      }}>
        {type === 'video' && (
          <div style={{
            width: 64, height: 64, borderRadius: '50%',
            background: 'rgba(255,255,255,0.14)', backdropFilter: 'blur(6px)',
            border: '1.5px solid rgba(255,255,255,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
          }}>
            <Icon d={G.play} size={26} stroke={0} style={{ fill: '#fff', marginLeft: 3 }} />
          </div>
        )}
        <span style={{
          fontFamily: 'JetBrains Mono, monospace', fontSize: 11, letterSpacing: 1,
          color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase',
        }}>{type === 'video' ? '◢ vidéo' : '▢ photo'} · {label}</span>
      </div>
      {/* readability scrims */}
      <div style={{
        position: 'absolute', inset: 0,
        background: `linear-gradient(180deg, rgba(4,8,6,${0.42 + dim}) 0%, transparent 26%, transparent 48%, rgba(4,8,6,0.85) 100%)`,
      }} />
    </div>
  );
}

// ── Sample purchases ──────────────────────────────────────────
const FEED = [
  { user: 'Adjoua K.', handle: '@adjoua', boutique: 'Marché Akwaba', cat: 'Mode',
    product: 'Sac à main en wax', price: 12500, hue: 28, type: 'photo',
    caption: 'Trop fière de ce sac fait main 😍 La finition est dingue.', likes: 342, comments: 28, time: '2 h' },
  { user: 'Moussa T.', handle: '@moussadev', boutique: 'TechCorner Plateau', cat: 'Tech',
    product: 'Écouteurs sans fil', price: 18900, hue: 215, type: 'video',
    caption: 'Test son en live — pour ce prix c\'est imbattable 🔥', likes: 1208, comments: 96, time: '5 h' },
  { user: 'Awa D.', handle: '@awacooks', boutique: 'Coumba Café', cat: 'Food',
    product: 'Brunch 2 personnes', price: 9000, hue: 45, type: 'photo',
    caption: 'Le meilleur attiéké-poisson du quartier, sans hésiter.', likes: 521, comments: 41, time: '1 j' },
];

// shared small bits ───────────────────────────────────────────
function PricePill({ price, accent = '#a3e635', big = false }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'baseline', gap: 4,
      fontFamily: 'JetBrains Mono, monospace', fontWeight: 700,
      fontSize: big ? 22 : 13, color: '#06231a',
      background: accent, padding: big ? '6px 12px' : '4px 9px', borderRadius: 999,
      boxShadow: `0 4px 14px ${accent}55`, whiteSpace: 'nowrap',
    }}>
      {fmt(price)}<span style={{ fontSize: big ? 11 : 9, fontWeight: 800, opacity: 0.7 }}>XOF</span>
    </span>
  );
}

// ════════════════════════════════════════════════════════════
// V1 — REELS SOCIAL
// ════════════════════════════════════════════════════════════
function RailBtn({ d, label, fill, accent, onClick }) {
  return (
    <div onClick={onClick} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, cursor: 'pointer' }}>
      <div style={{
        width: 46, height: 46, borderRadius: '50%',
        background: 'rgba(0,0,0,0.32)', backdropFilter: 'blur(8px)',
        border: '1px solid rgba(255,255,255,0.14)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: fill ? accent : '#fff',
      }}>
        <Icon d={d} size={23} stroke={fill ? 0 : 1.8} style={fill ? { fill: accent } : {}} />
      </div>
      {label && <span style={{ fontSize: 11, fontWeight: 700, color: '#fff', textShadow: '0 1px 4px rgba(0,0,0,0.6)' }}>{label}</span>}
    </div>
  );
}

function AvisV1({ accent = EYESPAY.greenLime }) {
  const p = FEED[0];
  const [liked, setLiked] = React.useState(false);
  const tabs = ['Pour toi', 'Suivis', 'Près de toi'];
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#000', color: '#fff', fontFamily: 'Inter, sans-serif' }}>
      <MediaBG hue={p.hue} type={p.type} label={p.product} />

      {/* top tabs */}
      <div style={{ position: 'absolute', top: 58, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 18, zIndex: 5 }}>
        {tabs.map((t, i) => (
          <span key={t} style={{
            fontSize: 15, fontWeight: i === 0 ? 800 : 600,
            color: i === 0 ? '#fff' : 'rgba(255,255,255,0.55)',
            textShadow: '0 1px 6px rgba(0,0,0,0.5)', position: 'relative', paddingBottom: 4,
          }}>
            {t}
            {i === 0 && <span style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: 22, height: 3, borderRadius: 9, background: accent }} />}
          </span>
        ))}
        <div style={{ position: 'absolute', right: 18, color: '#fff', opacity: 0.9 }}>{I.search}</div>
      </div>

      {/* right action rail */}
      <div style={{ position: 'absolute', right: 12, bottom: 168, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18, zIndex: 6 }}>
        <div style={{ position: 'relative' }}>
          <Avatar name={p.user} size={48} ring="#fff" />
          <div style={{ position: 'absolute', bottom: -8, left: '50%', transform: 'translateX(-50%)', width: 22, height: 22, borderRadius: '50%', background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #000' }}>
            <Icon d='M12 5v14M5 12h14' size={13} stroke={2.6} />
          </div>
        </div>
        <RailBtn d={G.heart} label={fmt(p.likes + (liked ? 1 : 0))} fill={liked} accent={EYESPAY.rose} onClick={() => setLiked(v => !v)} />
        <RailBtn d={G.comment} label={fmt(p.comments)} />
        <RailBtn d={I.send.props.d} label="Partager" />
        <RailBtn d={G.bookmark} label="Garder" />
      </div>

      {/* bottom overlay — author + caption + purchase strip */}
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 30, padding: '0 76px 0 18px', zIndex: 5 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8 }}>
          <span style={{ fontSize: 16, fontWeight: 800, textShadow: '0 1px 6px rgba(0,0,0,0.6)' }}>{p.handle}</span>
          <Verified accent={accent} />
          <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>· {p.time}</span>
        </div>
        <p style={{ margin: '0 0 12px', fontSize: 14, lineHeight: 1.4, color: 'rgba(255,255,255,0.92)', textShadow: '0 1px 6px rgba(0,0,0,0.55)', textWrap: 'pretty' }}>
          {p.caption}
        </p>
        {/* purchase strip */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderRadius: 16,
          background: 'rgba(10,26,19,0.62)', backdropFilter: 'blur(16px) saturate(150%)',
          border: '1px solid rgba(255,255,255,0.12)',
        }}>
          <div style={{ width: 36, height: 36, borderRadius: 11, background: `${accent}26`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{I.shop}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.product}</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', gap: 4 }}>
              <Icon d={G.loc} size={11} /> {p.boutique}
            </div>
          </div>
          <PricePill price={p.price} accent={accent} />
        </div>
      </div>

      {/* post FAB */}
      <div style={{ position: 'absolute', bottom: 34, right: 16, zIndex: 7, display: 'none' }} />
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// V2 — REÇU SOCIAL (purchase = hero card)
// ════════════════════════════════════════════════════════════
function AvisV2({ accent = EYESPAY.greenBright }) {
  const p = FEED[1];
  const [liked, setLiked] = React.useState(true);
  return (
    <div style={{ position: 'absolute', inset: 0, background: '#000', color: '#fff', fontFamily: 'Inter, sans-serif' }}>
      <MediaBG hue={p.hue} type={p.type} label={p.product} dim={0.05} />

      {/* top: title + filter chips */}
      <div style={{ position: 'absolute', top: 56, left: 0, right: 0, padding: '0 18px', zIndex: 5 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.6, textShadow: '0 1px 6px rgba(0,0,0,0.5)' }}>Le Fil</span>
          <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{I.search}</div>
        </div>
        <div style={{ display: 'flex', gap: 7, marginTop: 12, overflowX: 'auto' }}>
          {['Tendances', 'Mode', 'Food', 'Tech', 'Beauté'].map((c, i) => (
            <span key={c} style={{
              flexShrink: 0, padding: '6px 13px', borderRadius: 999, fontSize: 12, fontWeight: 700,
              background: i === 0 ? '#fff' : 'rgba(0,0,0,0.32)', color: i === 0 ? '#06231a' : '#fff',
              backdropFilter: 'blur(8px)', border: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.14)',
            }}>{c}</span>
          ))}
        </div>
      </div>

      {/* right rail (compact) */}
      <div style={{ position: 'absolute', right: 12, bottom: 280, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, zIndex: 6 }}>
        <RailBtn d={G.heart} label={fmt(p.likes)} fill={liked} accent={EYESPAY.rose} onClick={() => setLiked(v => !v)} />
        <RailBtn d={G.comment} label={fmt(p.comments)} />
        <RailBtn d={I.send.props.d} label="" />
      </div>

      {/* author line */}
      <div style={{ position: 'absolute', left: 18, right: 76, bottom: 226, zIndex: 5, display: 'flex', alignItems: 'center', gap: 9 }}>
        <Avatar name={p.user} size={34} ring="#000" />
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <span style={{ fontSize: 14, fontWeight: 800, textShadow: '0 1px 5px rgba(0,0,0,0.6)' }}>{p.user}</span>
            <Verified accent={accent} size={14} />
          </div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)' }}>{p.caption}</div>
        </div>
      </div>

      {/* HERO purchase card docked */}
      <div style={{ position: 'absolute', left: 14, right: 14, bottom: 34, zIndex: 5 }}>
        <div style={{
          borderRadius: 24, overflow: 'hidden',
          background: 'linear-gradient(160deg, rgba(16,32,24,0.92), rgba(8,18,13,0.92))',
          backdropFilter: 'blur(24px) saturate(160%)', border: '1px solid rgba(255,255,255,0.12)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
        }}>
          <div style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 13 }}>
            <div style={{ width: 54, height: 54, borderRadius: 16, background: `linear-gradient(135deg, oklch(0.6 0.16 ${p.hue}), oklch(0.4 0.18 ${p.hue + 30}))`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 }}>{I.shop}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: -0.3 }}>{p.product}</div>
              <div style={{ fontSize: 12, color: EYESPAY.textSoft, display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                <Icon d={G.loc} size={12} /> {p.boutique}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 19, fontWeight: 700, color: accent, whiteSpace: 'nowrap' }}>{fmt(p.price)}</div>
              <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700 }}>XOF</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 16px 14px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, fontWeight: 700, color: accent }}>
              <Verified accent={accent} size={14} /> Achat vérifié · payé via Eyespay
            </span>
            <button style={{
              marginLeft: 'auto', border: 'none', cursor: 'pointer',
              padding: '10px 16px', borderRadius: 13, fontSize: 13, fontWeight: 800,
              background: accent, color: '#06231a', display: 'flex', alignItems: 'center', gap: 6,
              boxShadow: `0 8px 20px ${accent}50`,
            }}>
              <Icon d={G.cart} size={16} /> Acheter pareil
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// V3 — MOSAÏQUE DÉCOUVERTE (browse-first)
// ════════════════════════════════════════════════════════════
function MosaicCard({ item, h, accent }) {
  return (
    <div style={{ breakInside: 'avoid', marginBottom: 10, borderRadius: 18, overflow: 'hidden', background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}` }}>
      <div style={{ position: 'relative', height: h }}>
        <MediaBG hue={item.hue} type={item.type} label="" />
        <div style={{ position: 'absolute', top: 8, left: 8 }}><PricePill price={item.price} accent={accent} /></div>
        {item.type === 'video' && (
          <div style={{ position: 'absolute', top: 8, right: 8, width: 26, height: 26, borderRadius: '50%', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon d={G.play} size={13} stroke={0} style={{ fill: '#fff', marginLeft: 1 }} />
          </div>
        )}
      </div>
      <div style={{ padding: '9px 11px 11px' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', lineHeight: 1.25, marginBottom: 6, textWrap: 'pretty' }}>{item.product}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <Avatar name={item.user} size={20} ring={EYESPAY.bgPanel} />
          <span style={{ fontSize: 11, color: EYESPAY.textSoft, flex: 1, minWidth: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.boutique}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 11, fontWeight: 700, color: EYESPAY.textMuted }}>
            <Icon d={G.heart} size={12} stroke={0} style={{ fill: EYESPAY.rose }} /> {item.likes > 999 ? (item.likes / 1000).toFixed(1) + 'k' : item.likes}
          </span>
        </div>
      </div>
    </div>
  );
}

function AvisV3({ accent = EYESPAY.greenBright }) {
  const grid = [
    { ...FEED[0], h: 150 }, { ...FEED[1], h: 196 },
    { ...FEED[2], h: 188 }, { user: 'Koffi B.', boutique: 'Sneaker Lab', product: 'Baskets rétro', price: 32000, hue: 320, type: 'photo', likes: 870, h: 142 },
    { user: 'Fatou N.', boutique: 'Glow Beauté', product: 'Routine soin visage', price: 15400, hue: 350, type: 'video', likes: 2100, h: 160 },
    { user: 'Yao M.', boutique: 'Librairie Saphir', product: 'Roman + carnet', price: 7800, hue: 165, type: 'photo', likes: 233, h: 178 },
  ];
  const cats = ['Tout', 'Mode', 'Food', 'Tech', 'Beauté', 'Maison'];
  const stories = ['Adjoua', 'Moussa', 'Awa', 'Koffi', 'Fatou', 'Yao'];
  return (
    <div style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, color: '#fff', fontFamily: 'Inter, sans-serif', overflow: 'auto' }}>
      {/* header */}
      <div style={{ padding: '60px 18px 0' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>Communauté</div>
            <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.8, marginTop: 2 }}>Découvrir</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <div style={{ width: 38, height: 38, borderRadius: '50%', background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{I.search}</div>
            <div style={{ width: 38, height: 38, borderRadius: '50%', background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 6px 16px ${accent}55` }}><Icon d="M12 5v14M5 12h14" size={20} stroke={2.4} /></div>
          </div>
        </div>
      </div>

      {/* stories — people who just bought */}
      <div style={{ display: 'flex', gap: 14, overflowX: 'auto', padding: '16px 18px 4px' }}>
        {stories.map((s, i) => (
          <div key={s} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, flexShrink: 0 }}>
            <div style={{ padding: 2.5, borderRadius: '50%', background: i === 0 ? 'transparent' : `linear-gradient(135deg, ${accent}, ${EYESPAY.greenLime})` }}>
              <div style={{ padding: 2, borderRadius: '50%', background: EYESPAY.bgDeep }}>
                {i === 0
                  ? <div style={{ width: 52, height: 52, borderRadius: '50%', background: EYESPAY.cardFill, border: `1.5px dashed ${EYESPAY.cardLine}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: accent }}><Icon d="M12 5v14M5 12h14" size={20} stroke={2.2} /></div>
                  : <Avatar name={s} size={52} ring={EYESPAY.bgDeep} />}
              </div>
            </div>
            <span style={{ fontSize: 10, color: EYESPAY.textSoft, fontWeight: 600 }}>{i === 0 ? 'Toi' : s}</span>
          </div>
        ))}
      </div>

      {/* category chips */}
      <div style={{ display: 'flex', gap: 7, overflowX: 'auto', padding: '12px 18px 14px' }}>
        {cats.map((c, i) => (
          <span key={c} style={{
            flexShrink: 0, padding: '7px 14px', borderRadius: 999, fontSize: 12.5, fontWeight: 700,
            background: i === 0 ? '#fff' : EYESPAY.cardFill, color: i === 0 ? '#06231a' : EYESPAY.textSoft,
            border: i === 0 ? 'none' : `1px solid ${EYESPAY.cardLine}`,
          }}>{c}</span>
        ))}
      </div>

      {/* mosaic */}
      <div style={{ columns: 2, columnGap: 10, padding: '0 18px 110px' }}>
        {grid.map((it, i) => <MosaicCard key={i} item={it} h={it.h} accent={accent} />)}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// V4 — CARD STACK PREMIUM (inset swipe cards)
// ════════════════════════════════════════════════════════════
function PillAction({ d, label, fill, accent, onClick }) {
  return (
    <div onClick={onClick} style={{
      display: 'flex', alignItems: 'center', gap: 6, padding: '9px 13px', borderRadius: 999, cursor: 'pointer',
      background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)',
      color: fill ? accent : '#fff',
    }}>
      <Icon d={d} size={17} stroke={fill ? 0 : 1.8} style={fill ? { fill: accent } : {}} />
      <span style={{ fontSize: 12.5, fontWeight: 700 }}>{label}</span>
    </div>
  );
}

function AvisV4({ accent = EYESPAY.greenBright }) {
  const p = FEED[2];
  const [liked, setLiked] = React.useState(false);
  return (
    <div style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, color: '#fff', fontFamily: 'Inter, sans-serif' }}>
      {/* ambient bg */}
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(70% 50% at 50% 0%, oklch(0.4 0.12 ${p.hue})55 0%, transparent 65%), ${EYESPAY.bgDeep}` }} />

      {/* header */}
      <div style={{ position: 'absolute', top: 58, left: 0, right: 0, padding: '0 20px', zIndex: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.5 }}>Achats du jour</span>
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: EYESPAY.textMuted }}>03 / 24</span>
      </div>

      {/* page dots */}
      <div style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', gap: 6, zIndex: 8 }}>
        {[0, 1, 2, 3].map(i => (
          <span key={i} style={{ width: 5, height: i === 2 ? 18 : 5, borderRadius: 9, background: i === 2 ? accent : 'rgba(255,255,255,0.25)', transition: 'all .2s' }} />
        ))}
      </div>

      {/* peeked next card behind */}
      <div style={{ position: 'absolute', left: 28, right: 28, top: 118, bottom: 150, borderRadius: 30, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.06)', transform: 'translateY(14px) scale(0.96)' }} />

      {/* main card */}
      <div style={{ position: 'absolute', left: 18, right: 18, top: 104, bottom: 122, borderRadius: 30, overflow: 'hidden', boxShadow: '0 30px 70px rgba(0,0,0,0.55)', border: '1px solid rgba(255,255,255,0.1)' }}>
        <MediaBG hue={p.hue} type={p.type} label={p.product} />

        {/* boutique pill top */}
        <div style={{ position: 'absolute', top: 14, left: 14, display: 'flex', alignItems: 'center', gap: 8, padding: '7px 12px 7px 7px', borderRadius: 999, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.14)' }}>
          <div style={{ width: 28, height: 28, borderRadius: '50%', background: `${accent}30`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon d={I.shop.props.d} size={15} /></div>
          <span style={{ fontSize: 12.5, fontWeight: 700 }}>{p.boutique}</span>
          <Verified accent={accent} size={15} />
        </div>

        {/* info block bottom */}
        <div style={{ position: 'absolute', left: 14, right: 14, bottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <Avatar name={p.user} size={28} ring="transparent" />
            <span style={{ fontSize: 13, fontWeight: 700, textShadow: '0 1px 5px rgba(0,0,0,0.6)' }}>{p.user}</span>
            <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>· {p.time}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 10 }}>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: -0.4, textShadow: '0 1px 6px rgba(0,0,0,0.5)' }}>{p.product}</div>
              <p style={{ margin: '4px 0 0', fontSize: 12.5, color: 'rgba(255,255,255,0.78)', lineHeight: 1.35, textWrap: 'pretty' }}>{p.caption}</p>
            </div>
            <PricePill price={p.price} accent={accent} big />
          </div>
        </div>
      </div>

      {/* horizontal action bar */}
      <div style={{ position: 'absolute', left: 18, right: 18, bottom: 44, display: 'flex', alignItems: 'center', gap: 8, zIndex: 8 }}>
        <PillAction d={G.heart} label={fmt(p.likes + (liked ? 1 : 0))} fill={liked} accent={EYESPAY.rose} onClick={() => setLiked(v => !v)} />
        <PillAction d={G.comment} label={fmt(p.comments)} />
        <PillAction d={G.bookmark} label="" />
        <button style={{
          marginLeft: 'auto', flex: 1, border: 'none', cursor: 'pointer',
          padding: '13px 16px', borderRadius: 999, fontSize: 13.5, fontWeight: 800,
          background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
          boxShadow: `0 10px 24px ${accent}55`,
        }}>
          <Icon d={G.cart} size={17} /> Payer pareil
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { AvisV1, AvisV2, AvisV3, AvisV4 });
