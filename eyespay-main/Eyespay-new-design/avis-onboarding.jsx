// Eyespay — "Avis & Achats" · ONBOARDING screens (new user)
// 5 magic-feeling intro screens. Loaded AFTER shared.jsx + avis-core.jsx.

// ════════════════════════════════════════════════════════════
// Helpers
// ════════════════════════════════════════════════════════════
function Sparkle({ accent, size = 22, ...pos }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24"
      style={{ position: 'absolute', filter: `drop-shadow(0 0 6px ${accent}aa)`, ...pos }}>
      <path d="M12 1 L13.6 10.4 L23 12 L13.6 13.6 L12 23 L10.4 13.6 L1 12 L10.4 10.4 Z"
        fill={accent} />
    </svg>
  );
}

function Eyebrow({ idx, total, label, accent }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <span style={{
        fontFamily: 'JetBrains Mono, monospace', fontSize: 10, color: accent,
        fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase',
      }}>
        {String(idx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} · {label}
      </span>
      <div style={{ display: 'flex', gap: 5 }}>
        {Array.from({ length: total }).map((_, i) => (
          <span key={i} style={{
            height: 3, borderRadius: 9,
            width: i === idx ? 26 : 14,
            background: i <= idx ? accent : 'rgba(255,255,255,0.16)',
            transition: 'all .35s cubic-bezier(.3,.8,.3,1)',
          }} />
        ))}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 1 · Welcome — floating stack of avis cards
// ════════════════════════════════════════════════════════════
function MiniAvis({ hue, user, product, shop, price, rating, type, tilt, dx, dy, scale, z }) {
  const person = PEOPLE[user];
  const boutique = BOUTIQUES[shop];
  return (
    <div style={{
      position: 'absolute', left: '50%', top: '50%',
      width: 220, height: 290,
      transform: `translate(-50%,-50%) translate(${dx}px, ${dy}px) rotate(${tilt}deg) scale(${scale})`,
      borderRadius: 26, overflow: 'hidden',
      boxShadow: '0 28px 60px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.08), inset 0 1px 0 rgba(255,255,255,0.10)',
      zIndex: z,
    }}>
      <MediaBG hue={hue} type={type} label="" showStamp={false} dim={0.06} />
      <div style={{ position: 'absolute', top: 10, left: 10 }}>
        <PricePill price={price} accent={EYESPAY.greenLime} />
      </div>
      <div style={{ position: 'absolute', top: 12, right: 10 }}>
        <Stars value={rating} size={11} />
      </div>
      <div style={{ position: 'absolute', left: 12, right: 12, bottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
        <Avatar name={person.name} size={28} ring="transparent" />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12.5, fontWeight: 800, textShadow: '0 1px 4px rgba(0,0,0,0.6)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{product}</div>
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: 3 }}>
            <Verified accent={EYESPAY.greenBright} size={9} />
            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{boutique.name}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroWelcome({ accent }) {
  return (
    <div style={{ position: 'relative', width: 320, height: 380 }}>
      <MiniAvis hue={350} user="fatou" shop="glow" product="Routine soin" price={15400} rating={5} type="video"
        tilt={-11} dx={-62} dy={56} scale={0.84} z={1} />
      <MiniAvis hue={215} user="moussa" shop="techc" product="Écouteurs sans fil" price={18900} rating={4} type="video"
        tilt={9} dx={54} dy={28} scale={0.90} z={2} />
      <MiniAvis hue={28} user="adjoua" shop="akwaba" product="Sac à main en wax" price={12500} rating={5} type="photo"
        tilt={-2} dx={0} dy={0} scale={1} z={3} />
      <Sparkle accent={EYESPAY.yellow} top={6} right={26} size={18} />
      <Sparkle accent={accent} top={40} left={10} size={22} />
      <Sparkle accent={accent} bottom={28} right={8} size={16} />
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 2 · Verified — Receipt → Avis (paiement réel = avis réel)
// ════════════════════════════════════════════════════════════
function HeroVerified({ accent }) {
  return (
    <div style={{ position: 'relative', width: 320, height: 380, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      {/* Payment confirmation card */}
      <div style={{
        width: 252, padding: '14px 16px', borderRadius: 18,
        background: 'rgba(255,255,255,0.06)', border: `1.5px solid ${accent}44`,
        boxShadow: `0 24px 50px rgba(0,0,0,0.5), 0 0 0 6px ${accent}0d`,
        transform: 'rotate(-4deg)',
        backdropFilter: 'blur(20px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
          <div style={{ width: 38, height: 38, borderRadius: '50%', background: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 6px 14px ${accent}66` }}>
            <Icon d={G.check} size={22} stroke={3.6} style={{ color: '#06231a' }} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 9, color: accent, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1.2 }}>Payé via Eyespay</div>
            <div style={{ fontSize: 13.5, fontWeight: 800, marginTop: 1, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Sac à main en wax</div>
          </div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap' }}>
            12 500<span style={{ fontSize: 9, opacity: 0.5, marginLeft: 2 }}>XOF</span>
          </div>
        </div>
      </div>

      {/* Dotted arrow connector */}
      <svg width="32" height="46" viewBox="0 0 32 46" style={{ margin: '2px 0 -4px' }}>
        <path d="M16 4 V 32" stroke={accent} strokeWidth="1.4" strokeDasharray="3 5" fill="none" strokeLinecap="round" />
        <path d="M10 30 L 16 40 L 22 30" stroke={accent} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      {/* Avis card */}
      <div style={{
        width: 252, padding: '12px 14px', borderRadius: 18,
        background: 'rgba(255,255,255,0.06)', border: '1.5px solid rgba(255,255,255,0.10)',
        boxShadow: '0 24px 50px rgba(0,0,0,0.5)',
        transform: 'rotate(4deg)',
        backdropFilter: 'blur(20px)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
          <Avatar name="Adjoua K." size={38} ring="transparent" />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <span style={{ fontSize: 12.5, fontWeight: 800, color: '#fff' }}>Adjoua K.</span>
              <Verified accent={accent} size={12} />
            </div>
            <Stars value={5} size={10} />
          </div>
        </div>
        <p style={{ margin: '8px 0 0', fontSize: 11.5, lineHeight: 1.4, color: EYESPAY.textSoft, textWrap: 'pretty' }}>
          « Trop fière de ce sac fait main 😍 La finition est dingue. »
        </p>
      </div>

      {/* Authentique seal */}
      <div style={{
        position: 'absolute', top: 6, right: 6,
        width: 78, height: 78, borderRadius: '50%',
        border: `1.5px dashed ${accent}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(4,8,6,0.7)', backdropFilter: 'blur(8px)',
        transform: 'rotate(14deg)',
        boxShadow: `0 0 0 4px ${accent}10`,
      }}>
        <div style={{ fontSize: 9, fontWeight: 900, color: accent, letterSpacing: 1.4, textAlign: 'center', lineHeight: 1.15 }}>
          100%<br />RÉEL
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 3 · Discover — mosaic preview
// ════════════════════════════════════════════════════════════
function MiniTile({ hue, label, price, h, accent, type = 'photo' }) {
  return (
    <div style={{
      position: 'relative', height: h, borderRadius: 14, overflow: 'hidden',
      background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`,
      boxShadow: '0 12px 26px rgba(0,0,0,0.4)',
    }}>
      <MediaBG hue={hue} type={type} showStamp={false} dim={0.08} />
      <span style={{
        position: 'absolute', top: 6, left: 6,
        fontFamily: 'JetBrains Mono, monospace', fontSize: 8.5,
        color: 'rgba(255,255,255,0.85)', textTransform: 'uppercase', letterSpacing: 0.9,
        background: 'rgba(0,0,0,0.55)', padding: '2px 6px', borderRadius: 6,
        backdropFilter: 'blur(4px)',
      }}>{label}</span>
      <span style={{
        position: 'absolute', bottom: 6, left: 6,
        fontFamily: 'JetBrains Mono, monospace', fontSize: 10, fontWeight: 800,
        color: '#06231a', background: accent, padding: '2px 7px', borderRadius: 6,
        boxShadow: `0 4px 10px ${accent}55`,
      }}>{(price / 1000).toFixed(price >= 10000 ? 0 : 1).replace('.0', '')}k</span>
    </div>
  );
}

function HeroMosaic({ accent }) {
  return (
    <div style={{ position: 'relative', width: 300, height: 380, transform: 'rotate(-2deg)' }}>
      {/* category chips floating above */}
      <div style={{
        position: 'absolute', top: -8, left: '50%', transform: 'translateX(-50%) rotate(2deg)',
        display: 'flex', gap: 5, zIndex: 5,
      }}>
        {['Tout', 'Mode', 'Food', 'Tech', 'Beauté'].map((c, i) => (
          <span key={c} style={{
            padding: '6px 11px', borderRadius: 999, fontSize: 10.5, fontWeight: 700,
            background: i === 0 ? '#fff' : 'rgba(20,30,24,0.85)',
            color: i === 0 ? '#06231a' : EYESPAY.textSoft,
            border: i === 0 ? 'none' : `1px solid ${EYESPAY.cardLine}`,
            backdropFilter: 'blur(8px)',
            boxShadow: i === 0 ? `0 6px 14px ${accent}33` : 'none',
            whiteSpace: 'nowrap',
          }}>{c}</span>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, paddingTop: 28 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <MiniTile hue={28} label="Mode" price={12500} h={130} accent={accent} />
          <MiniTile hue={45} label="Food" price={9000} h={92} accent={accent} />
          <MiniTile hue={350} label="Beauté" price={15400} h={104} accent={accent} type="video" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 26 }}>
          <MiniTile hue={215} label="Tech" price={18900} h={98} accent={accent} type="video" />
          <MiniTile hue={320} label="Mode" price={32000} h={126} accent={accent} />
          <MiniTile hue={165} label="Culture" price={7800} h={94} accent={accent} />
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 4 · Payer pareil — single post + tap pulse
// ════════════════════════════════════════════════════════════
function HeroPay({ accent }) {
  return (
    <div style={{ position: 'relative', width: 300, height: 380, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{
        width: 252, height: 340, borderRadius: 26, overflow: 'hidden',
        boxShadow: '0 30px 60px rgba(0,0,0,0.55)',
        border: '1px solid rgba(255,255,255,0.10)', position: 'relative',
      }}>
        <MediaBG hue={45} type="photo" showStamp={false} dim={0.1} />

        {/* Header pill (shop) */}
        <div style={{
          position: 'absolute', top: 12, left: 12,
          display: 'flex', alignItems: 'center', gap: 7,
          padding: '5px 11px 5px 5px', borderRadius: 999,
          background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.16)',
        }}>
          <Avatar name="Awa D." size={22} ring="transparent" />
          <span style={{ fontSize: 11.5, fontWeight: 700, color: '#fff' }}>@awacooks</span>
          <Verified accent={accent} size={11} />
        </div>

        <div style={{ position: 'absolute', top: 14, right: 14 }}>
          <Stars value={5} size={11} />
        </div>

        {/* Caption */}
        <div style={{ position: 'absolute', bottom: 80, left: 14, right: 14 }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', textShadow: '0 1px 6px rgba(0,0,0,0.6)' }}>Brunch 2 personnes</div>
          <p style={{ margin: '4px 0 0', fontSize: 11, color: 'rgba(255,255,255,0.78)', lineHeight: 1.4 }}>« Le meilleur attiéké-poisson du quartier. »</p>
        </div>

        {/* Glowing CTA */}
        <div style={{ position: 'absolute', bottom: 16, left: 14, right: 14 }}>
          <div className="onb-pulse" style={{
            padding: '12px 16px', borderRadius: 14,
            background: accent, color: '#06231a',
            fontWeight: 800, fontSize: 13,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
          }}>
            <Icon d={G.cart} size={16} stroke={2.1} /> Payer pareil · 9 000 XOF
          </div>
        </div>
      </div>

      {/* Finger tap indicator */}
      <div className="onb-tap" style={{
        position: 'absolute', right: 24, bottom: 64,
        width: 40, height: 40, borderRadius: '50%',
        background: 'rgba(255,255,255,0.20)', backdropFilter: 'blur(6px)',
        border: '2px solid rgba(255,255,255,0.85)',
        boxShadow: '0 4px 14px rgba(0,0,0,0.35)',
      }}>
        <span className="onb-ripple" style={{
          position: 'absolute', inset: -10, borderRadius: '50%',
          border: `2px solid ${accent}`,
        }} />
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// 5 · Share — polaroid composer card
// ════════════════════════════════════════════════════════════
function HeroShare({ accent }) {
  return (
    <div style={{ position: 'relative', width: 300, height: 380, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{
        width: 232, padding: '11px 11px 16px', borderRadius: 18,
        background: '#fdfaf2', color: '#0a1410',
        boxShadow: '0 32px 60px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.8)',
        transform: 'rotate(-4deg)',
      }}>
        {/* Photo slot */}
        <div style={{ height: 200, borderRadius: 12, overflow: 'hidden', position: 'relative' }}>
          <MediaBG hue={140} type="photo" showStamp={false} dim={0} />
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{
              width: 56, height: 56, borderRadius: '50%',
              background: 'rgba(255,255,255,0.22)', backdropFilter: 'blur(10px)',
              border: '1.5px dashed rgba(255,255,255,0.6)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff',
            }}>
              <Icon d={G.cam} size={26} stroke={1.6} />
            </div>
          </div>
          <div style={{
            position: 'absolute', bottom: 10, left: 10,
            padding: '3px 8px', borderRadius: 8,
            background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(6px)',
            fontFamily: 'JetBrains Mono, monospace', fontSize: 9, color: '#fff', letterSpacing: 0.8,
          }}>ajoute une photo</div>
        </div>
        {/* Caption row */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, padding: '0 4px' }}>
          <Avatar name="Nick" size={30} ring="#fdfaf2" />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#0a1410', display: 'flex', alignItems: 'center', gap: 4 }}>
              Nick <Verified accent={accent} size={11} />
            </div>
            <Stars value={5} size={10} />
          </div>
        </div>
        <div style={{
          marginTop: 8, padding: '6px 8px', borderRadius: 8,
          background: 'rgba(10,20,16,0.06)', fontSize: 11, color: '#0a1410',
          fontStyle: 'italic', textWrap: 'pretty', lineHeight: 1.4,
        }}>« Mon avis ici… »<span className="onb-caret" style={{ display: 'inline-block', width: 1.5, height: 11, background: accent, marginLeft: 2, verticalAlign: 'middle' }} /></div>
      </div>

      {/* +50 points badge */}
      <div style={{
        position: 'absolute', top: 28, right: 22,
        background: accent, color: '#06231a',
        padding: '5px 11px', borderRadius: 999,
        fontSize: 11, fontWeight: 800, transform: 'rotate(9deg)',
        boxShadow: `0 10px 22px ${accent}66`,
        display: 'flex', alignItems: 'center', gap: 4,
      }}>
        <Icon d={G.bolt} size={12} stroke={0} style={{ fill: '#06231a' }} /> +50 pts
      </div>

      {/* Sparkles */}
      <Sparkle accent={accent} top={10} left={26} size={22} />
      <Sparkle accent={EYESPAY.yellow} top={60} right={6} size={16} />
      <Sparkle accent={accent} bottom={36} right={26} size={14} />
      <Sparkle accent={EYESPAY.yellow} bottom={14} left={20} size={20} />
    </div>
  );
}

// ════════════════════════════════════════════════════════════
// Frame
// ════════════════════════════════════════════════════════════
const ONB_STEPS = [
  {
    key: 'welcome', step: 'Bienvenue', bgHue: 145,
    title: 'Avis & Achats,\nta nouvelle adresse.',
    sub: 'Une communauté où chaque avis vient d’un achat réel passé par Eyespay.',
    cta: 'Découvrir', Hero: HeroWelcome,
  },
  {
    key: 'verified', step: '100% vérifié', bgHue: 145,
    title: 'Zéro faux avis.\nPromis juré.',
    sub: 'Chaque avis est lié à un paiement Eyespay. Pas de bots, pas de placements payés.',
    cta: 'Suivant', Hero: HeroVerified,
  },
  {
    key: 'discover', step: 'Découvre', bgHue: 38,
    title: 'Trouve les pépites\nde ta ville.',
    sub: 'Mode, food, tech, beauté — explore les achats que ta commu adore.',
    cta: 'Suivant', Hero: HeroMosaic,
  },
  {
    key: 'pay', step: 'Achète', bgHue: 50,
    title: 'Aimé ?\nPaie pareil, en 1 tap.',
    sub: 'Tape n’importe quel avis pour acheter le même produit, à la même boutique.',
    cta: 'Suivant', Hero: HeroPay,
  },
  {
    key: 'share', step: 'Partage', bgHue: 145,
    title: 'À ton tour\nde partager.',
    sub: 'Publie un avis après ton premier paiement et gagne des points fidélité.',
    cta: 'C’est parti', Hero: HeroShare,
  },
];

function OnbScreen({ idx, accent = EYESPAY.greenBright, onNext, onSkip, onDot }) {
  const total = ONB_STEPS.length;
  const s = ONB_STEPS[idx];
  const Hero = s.Hero;
  const isLast = idx === total - 1;
  return (
    <div style={{
      position: 'absolute', inset: 0, color: '#fff', overflow: 'hidden',
      background: EYESPAY.bgDeep, fontFamily: 'Inter, sans-serif',
    }}>
      {/* hue-tinted radial backdrop */}
      <div style={{
        position: 'absolute', inset: 0, transition: 'background .4s',
        background: `radial-gradient(75% 55% at 50% -4%, oklch(0.55 0.18 ${s.bgHue})40 0%, transparent 62%),
                     radial-gradient(60% 40% at 50% 100%, oklch(0.40 0.12 ${s.bgHue})26 0%, transparent 70%)`,
      }} />
      {/* grain */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.35,
        background: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.018) 0 2px, transparent 2px 4px)',
      }} />

      {/* status bar */}
      <div style={{ position: 'absolute', top: 14, left: 24, right: 24, display: 'flex', justifyContent: 'space-between', fontSize: 15, fontWeight: 600, color: '#fff', zIndex: 10 }}>
        <span>9:41</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ display: 'flex', gap: 1.8, alignItems: 'flex-end' }}>
            {[3, 5, 7, 9].map((h, i) => (<span key={i} style={{ width: 2.6, height: h, background: '#fff', borderRadius: 0.6 }} />))}
          </span>
          <svg width="22" height="11" viewBox="0 0 24 11"><rect x="0.5" y="0.5" width="20" height="10" rx="2.5" fill="none" stroke="#fff" strokeOpacity="0.45" /><rect x="2" y="2" width="17" height="7" rx="1.5" fill="#fff" /></svg>
        </span>
      </div>

      {/* top row: eyebrow + dots // skip */}
      <div style={{ position: 'absolute', top: 56, left: 22, right: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', zIndex: 10 }}>
        <Eyebrow idx={idx} total={total} label={s.step} accent={accent} />
        {!isLast && (
          <div onClick={onSkip} style={{
            padding: '7px 13px', borderRadius: 999, cursor: 'pointer',
            fontSize: 11.5, fontWeight: 700, color: EYESPAY.textSoft,
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
            backdropFilter: 'blur(10px)',
          }}>Passer</div>
        )}
      </div>

      {/* hero */}
      <div key={'h' + idx} className="onb-rise" style={{
        position: 'absolute', left: 0, right: 0, top: 132, height: 400,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <Hero accent={accent} />
      </div>

      {/* title + sub */}
      <div key={'t' + idx} className="onb-rise-2" style={{ position: 'absolute', left: 24, right: 24, bottom: 144 }}>
        <h1 style={{
          margin: 0, fontSize: 33, lineHeight: 1.05, fontWeight: 800,
          letterSpacing: -1.3, color: '#fff', whiteSpace: 'pre-line', textWrap: 'balance',
        }}>{s.title}</h1>
        <p style={{ margin: '12px 0 0', fontSize: 13.5, lineHeight: 1.5, color: EYESPAY.textSoft, textWrap: 'pretty', maxWidth: 320 }}>
          {s.sub}
        </p>
      </div>

      {/* bottom CTA + dot nav */}
      <div style={{ position: 'absolute', left: 24, right: 24, bottom: 46, display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {ONB_STEPS.map((_, i) => (
            <span key={i} onClick={() => onDot && onDot(i)} style={{
              width: i === idx ? 24 : 8, height: 8, borderRadius: 999, cursor: 'pointer',
              background: i === idx ? accent : 'rgba(255,255,255,0.18)',
              transition: 'all .3s',
            }} />
          ))}
        </div>
        <button onClick={onNext} style={{
          marginLeft: 'auto', flex: '0 0 auto', minWidth: 152,
          padding: '15px 22px', borderRadius: 999, border: 'none', cursor: 'pointer',
          background: `linear-gradient(135deg, ${EYESPAY.greenLime}, ${accent})`,
          color: '#06231a', fontWeight: 800, fontSize: 14, letterSpacing: -0.2,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          boxShadow: `0 16px 30px ${accent}66, inset 0 1px 0 rgba(255,255,255,0.4)`,
        }}>
          {s.cta}
          <Icon d="M5 12h14M13 5l7 7-7 7" size={17} stroke={2.4} />
        </button>
      </div>
    </div>
  );
}

// Standalone (carousel) — interactive prototype
function OnbCarousel({ accent = EYESPAY.greenBright, onFinish }) {
  const [idx, setIdx] = React.useState(0);
  const next = () => idx < ONB_STEPS.length - 1 ? setIdx(idx + 1) : (onFinish && onFinish());
  const skip = () => onFinish ? onFinish() : setIdx(ONB_STEPS.length - 1);
  return <OnbScreen idx={idx} accent={accent} onNext={next} onSkip={skip} onDot={setIdx} />;
}

Object.assign(window, {
  ONB_STEPS, OnbScreen, OnbCarousel,
  HeroWelcome, HeroVerified, HeroMosaic, HeroPay, HeroShare,
});
