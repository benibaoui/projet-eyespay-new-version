// Eyespay — Boutique améliorée · VARIATION B — « Immersive éditoriale »
// Thèse : audacieux. Grand cover, hero best-seller, catégories en tuiles visuelles,
// et une recherche qui s'ouvre en plein écran avec résultats EN DIRECT + clavier.

// ── Overlay de recherche plein écran ──────────────────────────
function SearchOverlayB({ q, setQ, onClose, accent, onPick }) {
  const results = filterSortX(PRODX, { q, sort: 'pop' });
  const qq = q.trim();
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 60, background: 'rgba(4,9,7,0.96)', backdropFilter: 'blur(8px)', display: 'flex', flexDirection: 'column', animation: 'avFade .2s ease' }}>
      {/* search header */}
      <div style={{ padding: '54px 14px 12px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1 }}>
          <SearchFieldX value={q} onChange={setQ} onClear={() => setQ('')} accent={accent} autoFocus glow placeholder="Que cherches-tu chez Akwaba ?" />
        </div>
        <span onClick={onClose} style={{ fontSize: 14, fontWeight: 700, color: accent, cursor: 'pointer', whiteSpace: 'nowrap' }}>Annuler</span>
      </div>

      <div className="scr" style={{ flex: 1, overflowY: 'auto', padding: '4px 16px 16px' }}>
        {!qq && (
          <>
            <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, margin: '6px 0 10px' }}>Recherches populaires</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 22 }}>
              {POPULARX.map(t => <ChipX key={t} label={t} onClick={() => setQ(t)} />)}
            </div>
            <div style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, margin: '6px 0 10px' }}>Catégories</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {CATSX.slice(1).map(c => (
                <div key={c} onClick={() => setQ(c)} style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '11px 12px', borderRadius: 13, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer' }}>
                  <div style={{ width: 30, height: 30, borderRadius: 9, background: `${accent}22`, color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon d={I.grid.props.d} size={15} /></div>
                  <span style={{ flex: 1, fontSize: 14, fontWeight: 700 }}>{c}</span>
                  <span style={{ fontSize: 12, color: EYESPAY.textMuted }}>{catCountX(c)}</span>
                </div>
              ))}
            </div>
          </>
        )}
        {qq && (
          <>
            <div style={{ fontSize: 12.5, color: EYESPAY.textSoft, margin: '6px 2px 12px' }}>
              <b style={{ color: '#fff' }}>{results.length}</b> résultat{results.length > 1 ? 's' : ''} en direct
            </div>
            {results.length === 0
              ? <EmptyX q={q} accent={accent} onReset={() => setQ('')} />
              : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {results.map(p => <ProductRowX key={p.id} p={p} accent={accent} q={q} onClick={onPick} />)}
                </div>
              )}
          </>
        )}
      </div>

      {qq && <IOSKeyboard dark={true} />}
    </div>
  );
}

function BoutiqueB({ initialOverlay = false, initialQuery = '', initialPay = false, initialShare = false, initialPaySuccess = false, accent = EYESPAY.greenBright }) {
  const shop = SHOPX;
  const [overlay, setOverlay] = React.useState(initialOverlay);
  const [q, setQ] = React.useState(initialQuery);
  const [follow, setFollow] = React.useState(false);
  const [cat, setCat] = React.useState('Tout');
  const [pay, setPay] = React.useState(initialPay || initialPaySuccess);
  const [share, setShare] = React.useState(initialShare);
  const grid = filterSortX(PRODX, { cat, sort: 'pop' });
  const feat = featuredX;

  return (
    <div className="scr" style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, color: '#fff', fontFamily: 'Inter, sans-serif', overflowY: 'auto' }}>

      {/* big cover */}
      <div style={{ position: 'relative', height: 270 }}>
        <MediaBG hue={shop.hue} showStamp={false} dim={0.18} />
        <div style={{ position: 'absolute', top: 52, left: 14, right: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <GlassBtn d={G.back} />
          <div style={{ display: 'flex', gap: 8 }}><GlassBtn d={G.bookmark} /><GlassBtn d={G.share} onClick={() => setShare(true)} /></div>
        </div>
        <div style={{ position: 'absolute', top: 104, right: 16, display: 'flex', alignItems: 'center', gap: 7, padding: '8px 13px', borderRadius: 999, background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.16)' }}>
          <Icon d={G.star} size={15} stroke={0} style={{ fill: EYESPAY.yellow }} />
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, fontWeight: 700 }}>{shop.rating}</span>
        </div>
      </div>

      {/* identity overlapping */}
      <div style={{ padding: '0 18px 30px', marginTop: -46, position: 'relative', zIndex: 5 }}>
        <div style={{ width: 86, height: 86, borderRadius: 24, background: `linear-gradient(135deg, oklch(0.64 0.17 ${shop.hue}), oklch(0.42 0.18 ${shop.hue + 34}))`, border: `3px solid ${EYESPAY.bgDeep}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 14px 36px rgba(0,0,0,0.55)' }}>
          <Icon d={I.shop.props.d} size={34} />
        </div>
        <div style={{ marginTop: 13, display: 'flex', alignItems: 'center', gap: 7 }}>
          <h1 style={{ margin: 0, fontSize: 27, fontWeight: 800, letterSpacing: -0.8 }}>{shop.name}</h1>
          {shop.verified && <Verified accent={accent} size={19} />}
        </div>
        <div style={{ marginTop: 6, fontSize: 13, color: EYESPAY.textMuted, display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap' }}>
          <span style={{ padding: '3px 9px', borderRadius: 999, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, fontWeight: 700, color: EYESPAY.textSoft }}>{shop.cat}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Icon d={G.loc} size={13} /> {shop.loc}</span>
        </div>

        {/* stat strip (sans le compteur de ventes) */}
        <div style={{ marginTop: 15, display: 'flex', alignItems: 'center', borderRadius: 18, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, padding: '12px 0' }}>
          {[['Note', shop.rating, true], ['Avis', kCount(shop.reviews)], ['Abonnés', kCount(shop.followers)]].map((s, i) => (
            <React.Fragment key={s[0]}>
              {i > 0 && <div style={{ width: 1, height: 28, background: EYESPAY.cardLine }} />}
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: 17, fontWeight: 800, color: s[2] ? EYESPAY.yellow : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3 }}>{s[2] && <Icon d={G.star} size={13} stroke={0} style={{ fill: EYESPAY.yellow }} />}{s[1]}</div>
                <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 2 }}>{s[0]}</div>
              </div>
            </React.Fragment>
          ))}
        </div>

        <div style={{ marginTop: 11, display: 'flex', gap: 8 }}>
          <button onClick={() => setFollow(f => !f)} style={{ flex: 1, border: follow ? `1px solid ${EYESPAY.cardLine}` : 'none', cursor: 'pointer', padding: '13px', borderRadius: 14, fontSize: 14, fontWeight: 800, background: follow ? 'transparent' : accent, color: follow ? '#fff' : '#06231a' }}>{follow ? 'Abonné ✓' : '+ Suivre'}</button>
          <button onClick={() => setPay(true)} style={{ flex: 1, border: `1px solid ${accent}44`, cursor: 'pointer', padding: '13px', borderRadius: 14, fontSize: 14, fontWeight: 800, background: 'rgba(255,255,255,0.06)', color: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}><Icon d={G.bolt} size={16} /> Payer</button>
        </div>

        {/* prominent search pill → overlay */}
        <div onClick={() => setOverlay(true)} style={{ marginTop: 16 }}>
          <SearchFieldX value="" readOnly accent={accent} big glow placeholder="Rechercher dans la boutique…" />
        </div>

        {/* featured best-seller hero */}
        <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 11 }}>
          <span style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>À la une</span>
        </div>
        <div style={{ borderRadius: 22, overflow: 'hidden', background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer', boxShadow: '0 16px 40px rgba(0,0,0,0.4)' }}>
          <div style={{ position: 'relative', height: 190 }}>
            <MediaBG hue={feat.hue} type={feat.type} showStamp={false} />
            <div style={{ position: 'absolute', top: 12, left: 12 }}><TagX tag="best" accent={accent} /></div>
            <div style={{ position: 'absolute', bottom: 12, right: 12 }}><PricePill price={feat.price} accent={accent} big /></div>
          </div>
          <div style={{ padding: '13px 15px 15px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 16, fontWeight: 800, letterSpacing: -0.3 }}>{feat.name}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 4 }}>
                <Stars value={feat.rating} size={12} />
                <span style={{ fontSize: 11.5, color: EYESPAY.textMuted }}>{feat.rating.toFixed(1)} · {feat.reviews} avis</span>
              </div>
            </div>
            <div style={{ width: 42, height: 42, borderRadius: 13, background: accent, color: '#06231a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon d="m9 6 6 6-6 6" size={20} stroke={2.4} /></div>
          </div>
        </div>

        {/* category tiles */}
        <div style={{ marginTop: 24, fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 11 }}>Explorer par catégorie</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {CATSX.slice(1).map((c, i) => (
            <div key={c} onClick={() => setCat(c === cat ? 'Tout' : c)} style={{ position: 'relative', height: 84, borderRadius: 16, overflow: 'hidden', cursor: 'pointer', border: c === cat ? `2px solid ${accent}` : `1px solid ${EYESPAY.cardLine}` }}>
              <MediaBG hue={(shop.hue + i * 40) % 360} showStamp={false} dim={0.2} />
              <div style={{ position: 'absolute', inset: 0, padding: 12, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                <div style={{ fontSize: 15, fontWeight: 800, textShadow: '0 1px 6px rgba(0,0,0,0.6)' }}>{c}</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.8)' }}>{catCountX(c)} articles</div>
              </div>
            </div>
          ))}
        </div>

        {/* all articles grid */}
        <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 11 }}>
          <span style={{ fontSize: 11, color: EYESPAY.textMuted, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.8 }}>{cat === 'Tout' ? 'Tous les articles' : cat} · {grid.length}</span>
          {cat !== 'Tout' && <span onClick={() => setCat('Tout')} style={{ fontSize: 12.5, fontWeight: 700, color: accent, cursor: 'pointer' }}>Tout voir</span>}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          {grid.map(p => <ProductCardX key={p.id} p={p} accent={accent} noSold />)}
        </div>
      </div>

      {overlay && <SearchOverlayB q={q} setQ={setQ} onClose={() => setOverlay(false)} onPick={() => setOverlay(false)} accent={accent} />}
      {pay && <PaySheetB onClose={() => setPay(false)} accent={accent} _initialSuccess={initialPaySuccess} />}
      {share && <ShareSheetB onClose={() => setShare(false)} accent={accent} />}
    </div>
  );
}

Object.assign(window, { BoutiqueB, SearchOverlayB });
