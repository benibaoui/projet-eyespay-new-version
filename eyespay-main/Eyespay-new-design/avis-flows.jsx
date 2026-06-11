// Eyespay — "Avis & Achats" prototype · FLOWS
// CommentsSheet · PaySheet (bottom-sheets) · SearchScreen · ComposeScreen (pushed)
// Loaded AFTER avis-core.jsx.

// ── Bottom-sheet shell ────────────────────────────────────────
function SheetShell({ children, onClose, maxH = '78%' }) {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 80 }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(2px)', animation: 'avFade .2s ease' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, maxHeight: maxH, borderTopLeftRadius: 28, borderTopRightRadius: 28,
        background: 'linear-gradient(180deg, #0e1f17 0%, #07110c 100%)', border: '1px solid rgba(255,255,255,0.1)', borderBottom: 'none',
        boxShadow: '0 -20px 60px rgba(0,0,0,0.6)', display: 'flex', flexDirection: 'column', animation: 'avSlideUp .3s cubic-bezier(.2,.8,.2,1)', overflow: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0 4px' }}>
          <div style={{ width: 40, height: 5, borderRadius: 9, background: 'rgba(255,255,255,0.22)' }} />
        </div>
        {children}
      </div>
    </div>
  );
}

// ── Comments ──────────────────────────────────────────────────
function CommentsSheet({ params }) {
  const nav = useNav();
  const post = postById(params.id) || POSTS[0];
  const accent = EYESPAY.greenBright;
  const [list, setList] = React.useState(COMMENTS);
  const [val, setVal] = React.useState('');
  const send = () => { if (!val.trim()) return; setList(l => [...l, { user: 'nick', text: val.trim(), time: "à l'instant", likes: 0 }]); setVal(''); };
  return (
    <SheetShell onClose={nav.closeSheet}>
      <div style={{ padding: '4px 18px 12px', textAlign: 'center', fontSize: 15, fontWeight: 800, color: '#fff', borderBottom: `1px solid ${EYESPAY.cardLine}` }}>
        {post.comments} commentaires
      </div>
      <div className="scr" style={{ flex: 1, overflowY: 'auto', padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {list.map((c, i) => {
          const per = PEOPLE[c.user] || PEOPLE.nick;
          return (
            <div key={i} style={{ display: 'flex', gap: 11 }}>
              <Avatar name={per.name} size={36} ring={EYESPAY.bgPanel} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12.5, color: EYESPAY.textMuted }}><span style={{ color: '#fff', fontWeight: 700 }}>{per.name}</span> · {c.time}</div>
                <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.92)', margin: '2px 0 4px', lineHeight: 1.4, textWrap: 'pretty' }}>{c.text}</div>
                <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 600 }}>Répondre</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, color: EYESPAY.textMuted }}>
                <Icon d={G.heart} size={15} /> <span style={{ fontSize: 10 }}>{c.likes || ''}</span>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ padding: '12px 14px calc(14px + env(safe-area-inset-bottom))', borderTop: `1px solid ${EYESPAY.cardLine}`, display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(0,0,0,0.2)' }}>
        <Avatar name="Nick" size={34} ring={EYESPAY.bgPanel} />
        <input value={val} onChange={e => setVal(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Ajoute un commentaire…" style={{ flex: 1, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, borderRadius: 999, padding: '11px 16px', color: '#fff', fontSize: 14, outline: 'none', fontFamily: 'Inter, sans-serif' }} />
        <div onClick={send} style={{ width: 40, height: 40, borderRadius: '50%', background: val.trim() ? accent : EYESPAY.cardFill, color: val.trim() ? '#06231a' : EYESPAY.textMuted, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
          <Icon d={G.share} size={18} />
        </div>
      </div>
    </SheetShell>
  );
}

// ── Payer pareil (quick confirm → success) ───────────────────
function PaySheet({ params }) {
  const nav = useNav();
  const post = postById(params.id) || productById(params.id) || POSTS[0];
  const shop = BOUTIQUES[post.shop];
  const accent = EYESPAY.greenBright;
  const [stage, setStage] = React.useState('confirm');
  const [slide, setSlide] = React.useState(0); // slider 0..1
  // delivery
  const SAVED = { name: 'Nick', phone: '+225 07 00 00 00', line: 'Cocody, Rue des Jardins · Abidjan' };
  const [addrMode, setAddrMode] = React.useState('saved'); // 'saved' | 'new'
  const [editing, setEditing] = React.useState(false);
  const [form, setForm] = React.useState({ name: '', phone: '', line: '' });
  const newReady = form.name.trim() && form.phone.trim() && form.line.trim();
  const delivery = addrMode === 'new' && newReady ? form : SAVED;
  const fee = Math.round(post.price * 0.01);
  const addrIncomplete = addrMode === 'new' && !newReady;
  React.useEffect(() => { if (slide >= 0.97 && stage === 'confirm' && !addrIncomplete) { setStage('paying'); setTimeout(() => setStage('done'), 1100); } }, [slide, stage, addrIncomplete]);

  if (stage === 'done') {
    return (
      <SheetShell onClose={nav.closeSheet} maxH="70%">
        <div style={{ padding: '24px 24px 28px', textAlign: 'center', color: '#fff' }}>
          <div style={{ width: 78, height: 78, borderRadius: '50%', margin: '8px auto 16px', background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'avPop .4s cubic-bezier(.2,1.4,.4,1)', boxShadow: `0 0 40px ${accent}80` }}>
            <Icon d={G.check} size={40} stroke={3} />
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, letterSpacing: -0.5 }}>Paiement envoyé</div>
          <div style={{ fontSize: 14, color: EYESPAY.textSoft, marginTop: 6 }}>{fmt(post.price)} XOF à {shop.name}</div>
          <div style={{ margin: '20px 0', padding: '14px 16px', borderRadius: 16, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, textAlign: 'left' }}>
            {[['Article', post.product], ['Boutique', shop.name], ['Livraison', delivery.line.split('·')[0].trim()], ['Référence', '#EP' + post.id.toUpperCase() + '24'], ['Protection', '🛡 Séquestre actif']].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: 16, padding: '5px 0', fontSize: 13 }}>
                <span style={{ color: EYESPAY.textMuted, flexShrink: 0 }}>{k}</span><span style={{ fontWeight: 700, textAlign: 'right', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{v}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={nav.closeSheet} style={{ flex: 1, border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer', padding: '14px', borderRadius: 14, fontSize: 14, fontWeight: 800, background: 'transparent', color: '#fff' }}>Fermer</button>
            <button onClick={() => { nav.closeSheet(); nav.push('compose', { prefill: post.id }); }} style={{ flex: 1.4, border: 'none', cursor: 'pointer', padding: '14px', borderRadius: 14, fontSize: 14, fontWeight: 800, background: accent, color: '#06231a' }}>Donner mon avis</button>
          </div>
        </div>
      </SheetShell>
    );
  }

  return (
    <SheetShell onClose={nav.closeSheet} maxH="88%">
      <div className="scr" style={{ padding: '8px 20px 24px', color: '#fff', overflowY: 'auto' }}>
        <div style={{ fontSize: 17, fontWeight: 800, textAlign: 'center', marginBottom: 16 }}>Payer pareil</div>
        {/* item */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 13, borderRadius: 18, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}` }}>
          <div style={{ width: 48, height: 48, borderRadius: 14, position: 'relative', overflow: 'hidden', flexShrink: 0 }}><MediaBG hue={post.hue} showStamp={false} /></div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 14.5, fontWeight: 700 }}>{post.product}</div>
            <div style={{ fontSize: 12, color: EYESPAY.textMuted, display: 'flex', alignItems: 'center', gap: 4 }}><Icon d={G.loc} size={11} /> {shop.name}</div>
          </div>
        </div>

        {/* amount breakdown */}
        <div style={{ margin: '16px 0', padding: '4px 4px' }}>
          {[['Article', post.price], ['Frais Eyespay', fee]].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 13.5, color: EYESPAY.textSoft }}>
              <span>{k}</span><span style={{ fontFamily: 'JetBrains Mono, monospace' }}>{fmt(v)} XOF</span>
            </div>
          ))}
          <div style={{ height: 1, background: EYESPAY.cardLine, margin: '6px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '4px 0' }}>
            <span style={{ fontSize: 15, fontWeight: 800 }}>Total</span>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 20, fontWeight: 800, color: accent }}>{fmt(post.price + fee)} <span style={{ fontSize: 12 }}>XOF</span></span>
          </div>
        </div>

        {/* from account */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 12, borderRadius: 14, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, marginBottom: 18 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: `${accent}1f`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{I.card}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase' }}>Depuis</div>
            <div style={{ fontSize: 13.5, fontWeight: 700 }}>Portefeuille · 2 540 800 XOF</div>
          </div>
          <Icon d="m6 9 6 6 6-6" size={18} style={{ color: EYESPAY.textMuted }} />
        </div>

        {/* ── delivery ── */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 9 }}>
          <span style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>Livraison</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: accent, fontWeight: 700 }}><Icon d={G.loc} size={12} /> {shop.loc.split(',')[0]}</span>
        </div>

        {/* option: keep saved address */}
        <div onClick={() => { setAddrMode('saved'); setEditing(false); }} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: 12, borderRadius: 14, cursor: 'pointer', marginBottom: 8,
          background: addrMode === 'saved' ? `${accent}14` : EYESPAY.cardFill, border: `1px solid ${addrMode === 'saved' ? accent + '66' : EYESPAY.cardLine}` }}>
          <div style={{ width: 20, height: 20, borderRadius: '50%', flexShrink: 0, border: `2px solid ${addrMode === 'saved' ? accent : EYESPAY.cardLine}`, background: addrMode === 'saved' ? accent : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{addrMode === 'saved' && <Icon d={G.check} size={11} stroke={3} style={{ color: '#06231a' }} />}</div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>Mon adresse <span style={{ fontSize: 10, fontWeight: 800, color: accent, background: `${accent}1f`, padding: '1px 7px', borderRadius: 999 }}>ENREGISTRÉE</span></div>
            <div style={{ fontSize: 12, color: EYESPAY.textMuted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{SAVED.name} · {SAVED.line}</div>
          </div>
        </div>

        {/* option: new address */}
        <div onClick={() => { setAddrMode('new'); setEditing(true); }} style={{ padding: 12, borderRadius: 14, cursor: 'pointer', marginBottom: 18,
          background: addrMode === 'new' ? `${accent}14` : EYESPAY.cardFill, border: `1px solid ${addrMode === 'new' ? accent + '66' : EYESPAY.cardLine}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
            <div style={{ width: 20, height: 20, borderRadius: '50%', flexShrink: 0, border: `2px solid ${addrMode === 'new' ? accent : EYESPAY.cardLine}`, background: addrMode === 'new' ? accent : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{addrMode === 'new' && <Icon d={G.check} size={11} stroke={3} style={{ color: '#06231a' }} />}</div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13.5, fontWeight: 700 }}>Définir une autre adresse</div>
              <div style={{ fontSize: 12, color: EYESPAY.textMuted }}>{addrMode === 'new' && newReady && !editing ? form.line : 'Livrer ailleurs cette fois'}</div>
            </div>
            {addrMode === 'new' && newReady && (
              <span onClick={(e) => { e.stopPropagation(); setEditing(v => !v); }} style={{ fontSize: 12, fontWeight: 700, color: accent }}>{editing ? 'OK' : 'Modifier'}</span>
            )}
          </div>
          {addrMode === 'new' && editing && (
            <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }} onClick={e => e.stopPropagation()}>
              {[['name', 'Nom du destinataire'], ['phone', 'Téléphone'], ['line', 'Adresse de livraison']].map(([k, ph]) => (
                <input key={k} value={form[k]} onChange={e => setForm(f => ({ ...f, [k]: e.target.value }))} placeholder={ph}
                  type={k === 'phone' ? 'tel' : 'text'}
                  style={{ width: '100%', boxSizing: 'border-box', background: EYESPAY.bgDeep, border: `1px solid ${EYESPAY.cardLine}`, borderRadius: 11, padding: '11px 13px', color: '#fff', fontSize: 13.5, outline: 'none', fontFamily: 'Inter, sans-serif' }} />
              ))}
            </div>
          )}
        </div>

        {/* slide to pay */}
        <div style={{ position: 'relative', height: 58, borderRadius: 16, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, overflow: 'hidden', opacity: addrIncomplete ? 0.5 : 1 }}>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800, color: stage === 'paying' ? accent : EYESPAY.textMuted }}>
            {stage === 'paying' ? 'Paiement…' : addrIncomplete ? 'Complète l\'adresse' : 'Glisse pour payer →'}
          </div>
          <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `calc(52px + ${slide} * (100% - 52px))`, background: `linear-gradient(90deg, ${accent}, ${EYESPAY.greenLime})`, opacity: 0.18 }} />
          <input type="range" min="0" max="1" step="0.01" value={slide} disabled={stage === 'paying' || addrIncomplete}
            onChange={e => setSlide(parseFloat(e.target.value))}
            onMouseUp={() => { if (slide < 0.97) setSlide(0); }} onTouchEnd={() => { if (slide < 0.97) setSlide(0); }}
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0, cursor: addrIncomplete ? 'not-allowed' : 'grab', margin: 0 }} />
          <div style={{ position: 'absolute', top: 4, bottom: 4, left: `calc(4px + ${slide} * (100% - 56px))`, width: 50, borderRadius: 12, background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', boxShadow: `0 4px 14px ${accent}66` }}>
            <Icon d={G.bolt} size={22} />
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: 12, fontSize: 11, color: EYESPAY.textMuted, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5 }}>
          <Icon d={G.shield} size={13} /> Paiement protégé · séquestre Eyespay jusqu'à réception
        </div>
      </div>
    </SheetShell>
  );
}

// ── Recherche / Explorer ──────────────────────────────────────
function SearchScreen({ accent = EYESPAY.greenBright }) {
  const nav = useNav();
  const [q, setQ] = React.useState('');
  const recents = ['sac wax', 'écouteurs', 'brunch cocody', 'baskets'];
  const trendShops = Object.entries(BOUTIQUES).slice(0, 4);
  return (
    <div className="scr" style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, color: '#fff', fontFamily: 'Inter, sans-serif', overflowY: 'auto' }}>
      {/* search bar */}
      <div style={{ position: 'sticky', top: 0, zIndex: 20, padding: '54px 16px 12px', background: 'rgba(4,8,6,0.82)', backdropFilter: 'blur(20px)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <GlassBtn d={G.back} onClick={nav.back} />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, borderRadius: 999, padding: '10px 14px' }}>
          <Icon d={I.search.props.d} size={18} style={{ color: EYESPAY.textMuted }} />
          <input autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="Boutiques, articles, personnes…" style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: 14, fontFamily: 'Inter, sans-serif' }} />
          {q && <Icon d={G.x} size={16} style={{ color: EYESPAY.textMuted, cursor: 'pointer' }} onClick={() => setQ('')} />}
        </div>
      </div>

      <div style={{ padding: '6px 18px 40px' }}>
        {/* recents */}
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, margin: '8px 0 10px' }}>Recherches récentes</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {recents.map(r => <span key={r} onClick={() => setQ(r)} style={{ padding: '8px 14px', borderRadius: 999, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, fontSize: 13, fontWeight: 600, cursor: 'pointer', color: EYESPAY.textSoft }}>{r}</span>)}
        </div>

        {/* trending shops */}
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, margin: '24px 0 10px' }}>Boutiques tendance</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {trendShops.map(([k, s]) => (
            <div key={k} onClick={() => nav.push('boutique', { id: k })} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, borderRadius: 16, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer' }}>
              <div style={{ width: 44, height: 44, borderRadius: 13, background: `linear-gradient(135deg, oklch(0.6 0.16 ${s.hue}), oklch(0.4 0.18 ${s.hue + 30}))`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 }}>{I.shop}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}><span style={{ fontSize: 14, fontWeight: 700 }}>{s.name}</span>{s.verified && <Verified accent={accent} size={12} />}</div>
                <div style={{ fontSize: 11.5, color: EYESPAY.textMuted, display: 'flex', alignItems: 'center', gap: 4 }}><Stars value={s.rating} size={10} /> {s.rating} · {s.cat}</div>
              </div>
              <Icon d="m9 6 6 6-6 6" size={16} style={{ color: EYESPAY.textMuted }} />
            </div>
          ))}
        </div>

        {/* suggested people */}
        <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, margin: '24px 0 10px' }}>Personnes à suivre</div>
        <div className="hs" style={{ display: 'flex', gap: 10, overflowX: 'auto', margin: '0 -18px', padding: '0 18px' }}>
          {peopleEntries().filter(([k]) => k !== 'nick').map(([k, p]) => (
            <div key={k} onClick={() => nav.push('profile', { id: k })} style={{ flexShrink: 0, width: 130, padding: 14, borderRadius: 18, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, textAlign: 'center', cursor: 'pointer' }}>
              <Avatar name={p.name} size={54} ring={EYESPAY.bgPanel} />
              <div style={{ fontSize: 13, fontWeight: 700, marginTop: 8 }}>{p.name}</div>
              <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{kCount(p.followers)} abonnés</div>
              <div style={{ marginTop: 8, padding: '7px', borderRadius: 10, background: accent, color: '#06231a', fontSize: 12, fontWeight: 800 }}>Suivre</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Composer un avis ──────────────────────────────────────────
const RECENT_TX = [
  { shop: 'akwaba', product: 'Sac à main en wax', price: 12500, hue: 28, date: "Aujourd'hui · 14:20" },
  { shop: 'coumba', product: 'Déjeuner', price: 4500, hue: 45, date: 'Hier · 13:05' },
  { shop: 'techc', product: 'Câble USB-C', price: 3500, hue: 215, date: 'Lun. · 18:40' },
  { shop: 'glow', product: 'Crème hydratante', price: 8900, hue: 350, date: '28 mai' },
];

function ComposeScreen({ params, accent = EYESPAY.greenBright }) {
  const nav = useNav();
  const prefillPost = params.prefill ? postById(params.prefill) : null;
  const initTx = prefillPost ? { shop: prefillPost.shop, product: prefillPost.product, price: prefillPost.price, hue: prefillPost.hue, date: "Aujourd'hui" } : null;
  const [step, setStep] = React.useState(initTx ? 1 : 0);
  const [tx, setTx] = React.useState(initTx);
  const [media, setMedia] = React.useState('photo');
  const [caption, setCaption] = React.useState('');
  const [rating, setRating] = React.useState(5);

  const shop = tx ? BOUTIQUES[tx.shop] : null;

  // step 2 — success
  if (step === 2) {
    return (
      <div style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, color: '#fff', fontFamily: 'Inter, sans-serif', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 30, textAlign: 'center' }}>
        <div style={{ width: 92, height: 92, borderRadius: '50%', background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'avPop .45s cubic-bezier(.2,1.4,.4,1)', boxShadow: `0 0 50px ${accent}80` }}>
          <Icon d={G.check} size={48} stroke={3} />
        </div>
        <h1 style={{ margin: '22px 0 0', fontSize: 26, fontWeight: 800, letterSpacing: -0.6 }}>Avis publié !</h1>
        <p style={{ margin: '10px 0 0', fontSize: 14.5, color: EYESPAY.textSoft, maxWidth: 280, lineHeight: 1.5 }}>Ton avis sur <strong style={{ color: '#fff' }}>{tx.product}</strong> est en ligne avec le badge <span style={{ color: accent, fontWeight: 700 }}>vérifié Eyespay</span>.</p>
        <div style={{ display: 'flex', gap: 10, marginTop: 28, width: '100%', maxWidth: 320 }}>
          <button onClick={() => nav.go('discover')} style={{ flex: 1, border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer', padding: '14px', borderRadius: 14, fontSize: 14, fontWeight: 800, background: 'transparent', color: '#fff' }}>Découvrir</button>
          <button onClick={() => nav.go('profile', { id: 'nick' })} style={{ flex: 1.3, border: 'none', cursor: 'pointer', padding: '14px', borderRadius: 14, fontSize: 14, fontWeight: 800, background: accent, color: '#06231a' }}>Voir mon profil</button>
        </div>
      </div>
    );
  }

  return (
    <div className="scr" style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, color: '#fff', fontFamily: 'Inter, sans-serif', overflowY: 'auto' }}>
      <TopBar title={step === 0 ? 'Choisis ton achat' : 'Ton avis'} onBack={() => step === 1 && !initTx ? setStep(0) : nav.back()} />

      {/* progress */}
      <div style={{ display: 'flex', gap: 6, padding: '4px 18px 8px' }}>
        {[0, 1].map(i => <span key={i} style={{ flex: 1, height: 4, borderRadius: 9, background: i <= step ? accent : EYESPAY.cardLine }} />)}
      </div>

      {step === 0 ? (
        <div style={{ padding: '8px 18px 40px' }}>
          <p style={{ margin: '0 0 16px', fontSize: 13.5, color: EYESPAY.textSoft, lineHeight: 1.5 }}>
            Seuls tes paiements Eyespay peuvent être partagés — c'est ce qui garantit le badge <strong style={{ color: accent }}>achat vérifié</strong>.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {RECENT_TX.map((t, i) => {
              const s = BOUTIQUES[t.shop];
              const sel = tx && tx.product === t.product;
              return (
                <div key={i} onClick={() => setTx(t)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 13, borderRadius: 16, cursor: 'pointer',
                  background: sel ? `${accent}14` : EYESPAY.cardFill, border: `1px solid ${sel ? accent + '66' : EYESPAY.cardLine}` }}>
                  <div style={{ width: 46, height: 46, borderRadius: 13, position: 'relative', overflow: 'hidden', flexShrink: 0 }}><MediaBG hue={t.hue} showStamp={false} /></div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>{t.product}</div>
                    <div style={{ fontSize: 11.5, color: EYESPAY.textMuted }}>{s.name} · {t.date}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13.5, fontWeight: 700 }}>{fmt(t.price)}</div>
                    <div style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${sel ? accent : EYESPAY.cardLine}`, background: sel ? accent : 'transparent', marginLeft: 'auto', marginTop: 4, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{sel && <Icon d={G.check} size={11} stroke={3} style={{ color: '#06231a' }} />}</div>
                  </div>
                </div>
              );
            })}
          </div>
          <button disabled={!tx} onClick={() => setStep(1)} style={{ marginTop: 22, width: '100%', border: 'none', cursor: tx ? 'pointer' : 'default', padding: '15px', borderRadius: 16, fontSize: 15, fontWeight: 800, background: tx ? accent : EYESPAY.cardFill, color: tx ? '#06231a' : EYESPAY.textMuted, boxShadow: tx ? `0 10px 24px ${accent}44` : 'none' }}>Continuer</button>
        </div>
      ) : (
        <div style={{ padding: '8px 18px 40px' }}>
          {/* locked purchase chip */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 11, padding: 12, borderRadius: 16, background: `${accent}10`, border: `1px solid ${accent}33`, marginBottom: 18 }}>
            <Verified accent={accent} size={20} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13.5, fontWeight: 700 }}>{tx.product}</div>
              <div style={{ fontSize: 11.5, color: EYESPAY.textMuted }}>{shop.name} · {fmt(tx.price)} XOF · vérifié</div>
            </div>
          </div>

          {/* media type */}
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>Ton média</div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
            {[{ k: 'photo', d: G.cam, l: 'Photo' }, { k: 'video', d: G.video, l: 'Vidéo' }, { k: 'text', d: G.text, l: 'Texte' }].map(m => (
              <div key={m.k} onClick={() => setMedia(m.k)} style={{ flex: 1, padding: '12px 4px', borderRadius: 14, textAlign: 'center', cursor: 'pointer',
                background: media === m.k ? `${accent}18` : EYESPAY.cardFill, border: `1px solid ${media === m.k ? accent + '66' : EYESPAY.cardLine}`, color: media === m.k ? accent : EYESPAY.textSoft }}>
                <Icon d={m.d} size={22} style={{ margin: '0 auto' }} />
                <div style={{ fontSize: 11.5, fontWeight: 700, marginTop: 4 }}>{m.l}</div>
              </div>
            ))}
          </div>
          {media !== 'text' && (
            <div style={{ height: 150, borderRadius: 18, background: EYESPAY.cardFill, border: `1.5px dashed ${EYESPAY.cardLine}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, color: EYESPAY.textMuted, marginBottom: 18 }}>
              <Icon d={media === 'video' ? G.video : G.cam} size={30} />
              <span style={{ fontSize: 12.5, fontWeight: 600 }}>Ajouter une {media === 'video' ? 'vidéo' : 'photo'}</span>
              <span style={{ fontSize: 10.5, fontFamily: 'JetBrains Mono, monospace' }}>glisser ou toucher</span>
            </div>
          )}

          {/* rating */}
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>Ta note</div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
            {[1, 2, 3, 4, 5].map(i => (
              <Icon key={i} d={G.star} size={34} stroke={0} onClick={() => setRating(i)} style={{ fill: i <= rating ? EYESPAY.yellow : 'rgba(255,255,255,0.16)', cursor: 'pointer' }} />
            ))}
          </div>

          {/* caption */}
          <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>Ton expérience</div>
          <textarea value={caption} onChange={e => setCaption(e.target.value)} placeholder="Raconte ton expérience, la qualité, le vendeur…" rows={4} style={{ width: '100%', boxSizing: 'border-box', background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, borderRadius: 16, padding: 14, color: '#fff', fontSize: 14, fontFamily: 'Inter, sans-serif', outline: 'none', resize: 'none', lineHeight: 1.5 }} />

          <button onClick={() => setStep(2)} style={{ marginTop: 20, width: '100%', border: 'none', cursor: 'pointer', padding: '15px', borderRadius: 16, fontSize: 15, fontWeight: 800, background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: `0 10px 24px ${accent}44` }}>
            <Icon d={G.share} size={18} /> Publier mon avis
          </button>
        </div>
      )}
    </div>
  );
}

// ── Fullscreen media viewer (photo lightbox / video player) ──
function MediaViewer({ params }) {
  const nav = useNav();
  const post = postById(params.id) || productById(params.id) || POSTS[0];
  const shop = BOUTIQUES[post.shop];
  const person = PEOPLE[post.user];
  const accent = EYESPAY.greenBright;
  const isVideo = (params.type || post.type) === 'video';
  const DUR = 34; // fake duration (s)
  const [playing, setPlaying] = React.useState(isVideo);
  const [progress, setProgress] = React.useState(0); // 0..1
  const [muted, setMuted] = React.useState(false);
  const [chrome, setChrome] = React.useState(true); // controls visible
  const trackRef = React.useRef(null);

  React.useEffect(() => {
    if (!isVideo || !playing) return;
    const t = setInterval(() => setProgress(p => { const n = p + 0.1 / DUR; return n >= 1 ? (setPlaying(false), 1) : n; }), 100);
    return () => clearInterval(t);
  }, [isVideo, playing]);
  // auto-hide chrome while playing
  React.useEffect(() => {
    if (isVideo && playing && chrome) { const t = setTimeout(() => setChrome(false), 2600); return () => clearTimeout(t); }
  }, [isVideo, playing, chrome, progress]);

  const cur = Math.round(progress * DUR);
  const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const seek = (e) => {
    const r = trackRef.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    setProgress(Math.max(0, Math.min(1, x)));
  };
  const tapStage = () => { if (isVideo) { setChrome(true); setPlaying(p => !p); } };

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 100, background: '#000', animation: 'avFade .2s ease', overflow: 'hidden' }}>
      <MediaBG hue={post.hue} type={isVideo ? 'video' : 'photo'} label="" showStamp={false} dim={0.12} />
      {/* tap layer */}
      <div onClick={tapStage} style={{ position: 'absolute', inset: 0 }} />

      {/* top bar */}
      <div style={{ position: 'absolute', top: 54, left: 14, right: 14, display: 'flex', alignItems: 'center', gap: 12, zIndex: 4, opacity: chrome ? 1 : 0, transition: 'opacity .25s', pointerEvents: chrome ? 'auto' : 'none' }}>
        <GlassBtn d={G.x} onClick={nav.closeSheet} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 14, fontWeight: 800, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textShadow: '0 1px 6px rgba(0,0,0,0.6)' }}>{post.product}</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{person.name} · {shop.name}</div>
        </div>
        <GlassBtn d={G.share} onClick={() => nav.flash('Lien copié ✓')} />
      </div>

      {/* center play (video, paused) */}
      {isVideo && !playing && (
        <div onClick={() => { setPlaying(true); setChrome(true); }} style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 3 }}>
          <div style={{ width: 84, height: 84, borderRadius: '50%', background: 'rgba(255,255,255,0.16)', backdropFilter: 'blur(8px)', border: '1.5px solid rgba(255,255,255,0.32)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.4)' }}>
            <Icon d={G.play} size={38} stroke={0} style={{ fill: '#fff', marginLeft: 5 }} />
          </div>
        </div>
      )}

      {/* bottom controls */}
      {isVideo ? (
        <div style={{ position: 'absolute', left: 14, right: 14, bottom: 38, zIndex: 4, opacity: chrome ? 1 : 0, transition: 'opacity .25s', pointerEvents: chrome ? 'auto' : 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div onClick={() => setPlaying(p => !p)} style={{ cursor: 'pointer', color: '#fff', flexShrink: 0 }}>
              <Icon d={playing ? G.pause : G.play} size={24} stroke={0} style={{ fill: '#fff' }} />
            </div>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#fff', flexShrink: 0 }}>{mmss(cur)}</span>
            <div ref={trackRef} onClick={seek} style={{ flex: 1, height: 4, borderRadius: 9, background: 'rgba(255,255,255,0.25)', position: 'relative', cursor: 'pointer' }}>
              <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${progress * 100}%`, borderRadius: 9, background: accent }} />
              <div style={{ position: 'absolute', left: `calc(${progress * 100}% - 6px)`, top: -4, width: 12, height: 12, borderRadius: '50%', background: '#fff', boxShadow: `0 0 8px ${accent}` }} />
            </div>
            <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: 'rgba(255,255,255,0.6)', flexShrink: 0 }}>{mmss(DUR)}</span>
            <div onClick={() => setMuted(m => !m)} style={{ cursor: 'pointer', color: '#fff', flexShrink: 0 }}>
              <Icon d={muted ? G.mute : G.sound} size={20} stroke={1.8} />
            </div>
          </div>
        </div>
      ) : (
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 40, zIndex: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, opacity: chrome ? 1 : 0, transition: 'opacity .25s' }}>
          {post.caption && (
            <p style={{ margin: 0, padding: '0 28px', fontSize: 13, lineHeight: 1.45, color: 'rgba(255,255,255,0.9)', textAlign: 'center', textShadow: '0 1px 6px rgba(0,0,0,0.6)', textWrap: 'pretty' }}>{post.caption}</p>
          )}
          <span style={{ fontSize: 10.5, color: 'rgba(255,255,255,0.45)', fontFamily: 'JetBrains Mono, monospace' }}>pincez pour zoomer</span>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { SheetShell, CommentsSheet, PaySheet, SearchScreen, ComposeScreen, MediaViewer });
