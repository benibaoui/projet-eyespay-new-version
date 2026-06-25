// Eyespay — Boutique améliorée · VARIATION A — « Recherche persistante »
// Thèse : trouvabilité avant tout. Une barre de recherche + chips catégories +
// tri restent collés en haut quand on scrolle. Grille claire et scannable.

function SortMenuA({ sort, setSort, accent }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{ position: 'relative' }}>
      <div onClick={() => setOpen(o => !o)} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 11px', borderRadius: 10, cursor: 'pointer', background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}` }}>
        <Icon d={I.filter.props.d} size={14} style={{ color: EYESPAY.textSoft }} />
        <span style={{ fontSize: 12.5, fontWeight: 700, color: '#fff' }}>{sortLabelX(sort)}</span>
        <Icon d="m6 9 6 6 6-6" size={13} style={{ color: EYESPAY.textMuted }} />
      </div>
      {open && (
        <div style={{ position: 'absolute', top: '110%', right: 0, zIndex: 30, minWidth: 168, padding: 6, borderRadius: 14, background: '#0c1a13', border: `1px solid ${EYESPAY.cardLine}`, boxShadow: '0 18px 44px rgba(0,0,0,0.55)' }}>
          {SORTSX.map(s => (
            <div key={s.key} onClick={() => { setSort(s.key); setOpen(false); }} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 11px', borderRadius: 9, cursor: 'pointer', fontSize: 13, fontWeight: 700, color: s.key === sort ? accent : '#fff', background: s.key === sort ? `${accent}1a` : 'transparent' }}>
              {s.label}{s.key === sort && <Icon d={G.check} size={15} stroke={2.6} style={{ color: accent }} />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function BoutiqueA({ initialQuery = '', accent = EYESPAY.greenBright }) {
  const shop = SHOPX;
  const [q, setQ] = React.useState(initialQuery);
  const [cat, setCat] = React.useState('Tout');
  const [sort, setSort] = React.useState('pop');
  const [follow, setFollow] = React.useState(false);
  const results = filterSortX(PRODX, { q, cat, sort });
  const searching = q.trim().length > 0;

  return (
    <div className="scr" style={{ position: 'absolute', inset: 0, background: EYESPAY.bgDeep, color: '#fff', fontFamily: 'Inter, sans-serif', overflowY: 'auto' }}>

      {/* cover banner (légèrement plus haute, identité déplacée en dessous) */}
      <div style={{ position: 'relative', height: 178 }}>
        <MediaBG hue={shop.hue} showStamp={false} dim={0.14} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 55%, rgba(6,12,9,0.55) 100%)' }} />
        <div style={{ position: 'absolute', top: 52, left: 14, right: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <GlassBtn d={G.back} />
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <button
              onClick={() => window.__dcFocus && window.__dcFocus('nav/c')}
              title="Voir le catalogue Eyespay"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 7,
                height: 38, padding: '0 13px', borderRadius: 999,
                background: 'rgba(0,0,0,0.42)', backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.14)', color: '#fff',
                fontSize: 12.5, fontWeight: 700, fontFamily: 'Inter, sans-serif',
                letterSpacing: -0.1, cursor: 'pointer',
              }}>
              <Icon d={I.grid.props.d} size={14} stroke={2.2} />
              Catalogue
              <Icon d={I.arrowUR.props.d} size={12} stroke={2.4} style={{ color: accent, marginLeft: -1 }} />
            </button>
            <GlassBtn d={G.bookmark} />
            <GlassBtn d={G.share} />
          </div>
        </div>
        {/* note pill flottante en haut à droite (côté commerce) */}
        <div style={{ position: 'absolute', top: 104, right: 16, display: 'flex', alignItems: 'center', gap: 6, padding: '6px 11px', borderRadius: 999, background: 'rgba(0,0,0,0.42)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.14)' }}>
          <Icon d={G.star} size={13} stroke={0} style={{ fill: EYESPAY.yellow }} />
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12.5, fontWeight: 700, color: '#fff' }}>{shop.rating}</span>
        </div>
      </div>

      {/* IDENTITÉ — avatar qui chevauche la cover + stats */}
      <div style={{ padding: '0 16px 4px', marginTop: -34, position: 'relative', zIndex: 5 }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 }}>
          {/* photo de profil */}
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <div style={{ width: 76, height: 76, borderRadius: 22, background: `linear-gradient(135deg, oklch(0.66 0.17 ${shop.hue}), oklch(0.42 0.18 ${shop.hue + 34}))`, border: `3px solid ${EYESPAY.bgDeep}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 12px 28px rgba(0,0,0,0.5)' }}>
              <Icon d={I.shop.props.d} size={32} />
            </div>
            {/* micro-pastille verte "en ligne" */}
            <div style={{ position: 'absolute', bottom: 1, right: 1, width: 16, height: 16, borderRadius: '50%', background: accent, border: `3px solid ${EYESPAY.bgDeep}` }} />
          </div>
          {/* bouton Suivre aligné en bas de l'avatar */}
          <button onClick={() => setFollow(f => !f)} style={{ border: follow ? `1px solid ${EYESPAY.cardLine}` : 'none', cursor: 'pointer', padding: '10px 18px', borderRadius: 999, fontSize: 13, fontWeight: 800, background: follow ? 'transparent' : accent, color: follow ? '#fff' : '#06231a', display: 'inline-flex', alignItems: 'center', gap: 6, boxShadow: follow ? 'none' : `0 8px 22px ${accent}44` }}>
            {follow ? <><Icon d={G.check} size={14} stroke={2.8} /> Abonné</> : <><Icon d={G.plus} size={14} stroke={2.6} /> Suivre</>}
          </button>
        </div>

        {/* nom + badge */}
        <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 7 }}>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, letterSpacing: -0.5, color: '#fff' }}>{shop.name}</h1>
          {shop.verified && <Verified accent={accent} size={16} />}
        </div>
        {/* meta */}
        <div style={{ marginTop: 6, fontSize: 12.5, color: EYESPAY.textMuted, display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap' }}>
          <span style={{ padding: '3px 9px', borderRadius: 999, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, fontWeight: 700, color: EYESPAY.textSoft, fontSize: 11 }}>{shop.cat}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Icon d={G.loc} size={12} /> {shop.loc.split(',')[0]}</span>
        </div>

        {/* STATS — Note · Avis · Abonnés */}
        <div style={{ marginTop: 13, display: 'flex', alignItems: 'center', borderRadius: 16, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, padding: '11px 0' }}>
          {[['Note', shop.rating.toFixed(1), true], ['Avis', shop.reviews], ['Abonnés', kCount(shop.followers)]].map((s, i) => (
            <React.Fragment key={s[0]}>
              {i > 0 && <div style={{ width: 1, height: 28, background: EYESPAY.cardLine }} />}
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: 16.5, fontWeight: 800, color: s[2] ? EYESPAY.yellow : '#fff', fontFamily: 'JetBrains Mono, monospace', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 3, letterSpacing: -0.3 }}>
                  {s[2] && <Icon d={G.star} size={13} stroke={0} style={{ fill: EYESPAY.yellow }} />}{s[1]}
                </div>
                <div style={{ fontSize: 10.5, color: EYESPAY.textMuted, fontWeight: 600, marginTop: 3, letterSpacing: 0.3 }}>{s[0]}</div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* STICKY findability block */}
      <div style={{ position: 'sticky', top: 0, zIndex: 20, padding: '12px 14px 12px', marginTop: 14, background: 'rgba(6,12,9,0.92)', backdropFilter: 'blur(20px) saturate(150%)', borderBottom: `1px solid ${EYESPAY.cardLine}` }}>
        <div style={{ display: 'flex', gap: 9 }}>
          <div style={{ flex: 1 }}>
            <SearchFieldX value={q} onChange={setQ} onClear={() => setQ('')} accent={accent} placeholder="Rechercher un article…" />
          </div>
          <div style={{ width: 46, height: 46, borderRadius: 14, flexShrink: 0, background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff', position: 'relative' }}>
            <Icon d={I.filter.props.d} size={20} />
            <span style={{ position: 'absolute', top: 9, right: 9, width: 6, height: 6, borderRadius: '50%', background: accent }} />
          </div>
        </div>
        {/* categories */}
        <div className="hs" style={{ display: 'flex', gap: 7, overflowX: 'auto', marginTop: 11 }}>
          {CATSX.map(c => <ChipX key={c} label={c} count={catCountX(c)} active={c === cat} onClick={() => setCat(c)} />)}
        </div>
      </div>

      {/* result bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px 10px' }}>
        <div style={{ fontSize: 13, color: EYESPAY.textSoft }}>
          {searching
            ? <><b style={{ color: '#fff', fontWeight: 800 }}>{results.length}</b> résultat{results.length > 1 ? 's' : ''} pour « <span style={{ color: accent, fontWeight: 700 }}>{q}</span> »</>
            : <><b style={{ color: '#fff', fontWeight: 800 }}>{results.length}</b> article{results.length > 1 ? 's' : ''}{cat !== 'Tout' ? <> · {cat}</> : ''}</>}
        </div>
        <SortMenuA sort={sort} setSort={setSort} accent={accent} />
      </div>

      {/* grid / empty */}
      {results.length === 0
        ? <EmptyX q={q} accent={accent} onReset={() => { setQ(''); setCat('Tout'); }} />
        : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, padding: '0 16px 30px' }}>
            {results.map(p => <ProductCardX key={p.id} p={p} accent={accent} q={q} />)}
          </div>
        )}

      {/* protection footer */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, padding: '0 16px 30px', fontSize: 11.5, color: EYESPAY.textMuted }}>
        <Icon d={G.shield} size={14} style={{ color: accent }} /> Paiements protégés · séquestre Eyespay
      </div>
    </div>
  );
}

Object.assign(window, { BoutiqueA, SortMenuA });
