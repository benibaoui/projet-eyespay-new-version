// Eyespay — Boutique améliorée · DATASET + ATOMES PARTAGÉS
// Données démo enrichies pour la page boutique (Marché Akwaba) et les petits
// composants réutilisés par les 3 variations. Chargé APRÈS shared.jsx + avis-core.jsx
// (utilise EYESPAY, Icon, I, G, MediaBG, PricePill, Stars, Verified, kCount, fmt).

// ── Boutique démo ─────────────────────────────────────────────
const SHOPX = {
  key: 'akwaba', name: 'Marché Akwaba', cat: 'Mode & wax', hue: 28,
  rating: 4.8, reviews: 214, followers: 3200, sales: 1895,
  loc: 'Treichville, Abidjan', verified: true,
  blurb: 'Artisanat & mode en wax fait main. Pièces uniques, livraison Abidjan, paiement Eyespay protégé.',
};

const CATSX = ['Tout', 'Sacs', 'Vêtements', 'Accessoires', 'Chaussures', 'Enfant'];

// [nom, catégorie, prix, note×10, vendus, type, tag]
const PRODX_RAW = [
  ['Sac à main en wax', 'Sacs', 12500, 50, 480, 'photo', 'best'],
  ['Robe longue en pagne', 'Vêtements', 24000, 49, 210, 'photo', ''],
  ['Pochette perlée', 'Sacs', 6500, 48, 340, 'photo', ''],
  ['Foulard wax', 'Accessoires', 4500, 47, 620, 'video', ''],
  ['Sandales en cuir', 'Chaussures', 15000, 49, 150, 'photo', ''],
  ['Ensemble enfant', 'Enfant', 9000, 50, 95, 'photo', ''],
  ['Ensemble 2 pièces', 'Vêtements', 28000, 48, 120, 'photo', 'promo'],
  ["Boucles d'oreilles wax", 'Accessoires', 3500, 46, 410, 'photo', ''],
  ['Sac bandoulière', 'Sacs', 17500, 47, 88, 'photo', 'new'],
  ['Chemise homme wax', 'Vêtements', 13500, 47, 130, 'photo', ''],
  ['Babouches brodées', 'Chaussures', 11000, 48, 175, 'photo', ''],
  ['Bonnet bébé wax', 'Enfant', 2500, 49, 260, 'photo', 'new'],
];

const PRODX = PRODX_RAW.map((p, i) => ({
  id: 'ak-' + i, name: p[0], cat: p[1], price: p[2],
  rating: p[3] / 10, sold: p[4], type: p[5], tag: p[6],
  hue: (SHOPX.hue + i * 17) % 360,
  reviews: Math.round(p[4] * 0.35),
}));

const catCountX = c => c === 'Tout' ? PRODX.length : PRODX.filter(p => p.cat === c).length;
const featuredX = PRODX.find(p => p.tag === 'best') || PRODX[0];

const SORTSX = [
  { key: 'pop', label: 'Populaires' },
  { key: 'rating', label: 'Mieux notés' },
  { key: 'priceA', label: 'Prix ↑' },
  { key: 'priceD', label: 'Prix ↓' },
  { key: 'new', label: 'Nouveautés' },
];
const sortLabelX = k => (SORTSX.find(s => s.key === k) || SORTSX[0]).label;

const POPULARX = ['Sac wax', 'Robe pagne', 'Sandales cuir', 'Foulard', 'Bébé'];

function filterSortX(list, { q = '', cat = 'Tout', sort = 'pop', maxPrice = Infinity, minRating = 0 } = {}) {
  let r = list;
  if (cat && cat !== 'Tout') r = r.filter(p => p.cat === cat);
  if (maxPrice < Infinity) r = r.filter(p => p.price <= maxPrice);
  if (minRating > 0) r = r.filter(p => p.rating >= minRating);
  const qq = q.trim().toLowerCase();
  if (qq) r = r.filter(p => (p.name + ' ' + p.cat).toLowerCase().includes(qq));
  const by = {
    pop: (a, b) => b.sold - a.sold,
    priceA: (a, b) => a.price - b.price,
    priceD: (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating,
    new: (a, b) => (b.tag === 'new') - (a.tag === 'new') || b.sold - a.sold,
  }[sort] || (() => 0);
  return [...r].sort(by);
}

// ── Surlignage du terme recherché ─────────────────────────────
function HiliteX({ text, q, accent }) {
  const qq = (q || '').trim();
  if (!qq) return text;
  const idx = text.toLowerCase().indexOf(qq.toLowerCase());
  if (idx < 0) return text;
  return (
    <>{text.slice(0, idx)}
      <span style={{ color: accent, fontWeight: 800 }}>{text.slice(idx, idx + qq.length)}</span>
      {text.slice(idx + qq.length)}</>
  );
}

// ── Petit tag sur visuel (promo / nouveau / best-seller) ──────
function TagX({ tag, accent }) {
  if (!tag) return null;
  const map = {
    best: { txt: 'Best-seller', bg: accent, fg: '#06231a', d: G.flame },
    promo: { txt: '-15%', bg: EYESPAY.rose, fg: '#2a0810', d: null },
    new: { txt: 'Nouveau', bg: '#fff', fg: '#06231a', d: null },
  }[tag];
  if (!map) return null;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 9px', borderRadius: 999,
      fontSize: 10.5, fontWeight: 800, background: map.bg, color: map.fg, boxShadow: '0 3px 10px rgba(0,0,0,0.3)' }}>
      {map.d && <Icon d={map.d} size={11} stroke={0} style={{ fill: map.fg }} />}{map.txt}
    </span>
  );
}

// ── Champ de recherche ────────────────────────────────────────
function SearchFieldX({ value, onChange, onFocus, onClear, placeholder, accent, autoFocus, big, readOnly, glow }) {
  const ref = React.useRef(null);
  React.useEffect(() => { if (autoFocus && ref.current) ref.current.focus(); }, [autoFocus]);
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10, padding: big ? '0 16px' : '0 14px',
      height: big ? 52 : 46, borderRadius: big ? 16 : 14,
      background: glow ? 'rgba(255,255,255,0.07)' : EYESPAY.cardFill,
      border: `1px solid ${glow ? accent + '66' : EYESPAY.cardLine}`,
      boxShadow: glow ? `0 0 0 4px ${accent}14, 0 10px 30px rgba(0,0,0,0.3)` : 'none',
    }}>
      <Icon d={I.search.props.d} size={big ? 21 : 19} stroke={2} style={{ color: glow ? accent : EYESPAY.textMuted }} />
      <input ref={ref} value={value} readOnly={readOnly}
        onChange={e => onChange && onChange(e.target.value)} onFocus={onFocus}
        placeholder={placeholder}
        style={{ flex: 1, minWidth: 0, background: 'transparent', border: 'none', outline: 'none',
          color: '#fff', fontSize: big ? 16 : 15, fontWeight: 500, fontFamily: 'Inter, sans-serif' }} />
      {value
        ? <div onClick={onClear} style={{ cursor: 'pointer', color: EYESPAY.textMuted, display: 'flex', width: 24, height: 24, alignItems: 'center', justifyContent: 'center', borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }}><Icon d={G.x} size={15} stroke={2.2} /></div>
        : <kbd style={{ fontSize: 10, fontFamily: 'JetBrains Mono, monospace', color: EYESPAY.textDim, border: `1px solid ${EYESPAY.cardLine}`, borderRadius: 6, padding: '2px 6px' }}>↵</kbd>}
    </div>
  );
}

// ── Chip filtre / catégorie ───────────────────────────────────
function ChipX({ label, active, onClick, count }) {
  return (
    <span onClick={onClick} style={{ flexShrink: 0, display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '8px 14px', borderRadius: 999, fontSize: 13, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap',
      background: active ? '#fff' : EYESPAY.cardFill, color: active ? '#06231a' : EYESPAY.textSoft,
      border: active ? '1px solid #fff' : `1px solid ${EYESPAY.cardLine}`, transition: 'all .15s' }}>
      {label}{count != null && <span style={{ fontSize: 11, fontWeight: 800, opacity: active ? 0.55 : 0.5 }}>{count}</span>}
    </span>
  );
}

// ── Carte produit (grille) ────────────────────────────────────
function ProductCardX({ p, accent, q = '', onClick, compact, noSold }) {
  return (
    <div onClick={onClick} style={{ borderRadius: 18, overflow: 'hidden', background: EYESPAY.cardFill,
      border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer' }}>
      <div style={{ position: 'relative', aspectRatio: compact ? '4 / 3' : '1 / 1' }}>
        <MediaBG hue={p.hue} type={p.type} showStamp={false} />
        <div style={{ position: 'absolute', top: 8, left: 8 }}><PricePill price={p.price} accent={accent} /></div>
        {p.tag && <div style={{ position: 'absolute', bottom: 8, left: 8 }}><TagX tag={p.tag} accent={accent} /></div>}
        {p.type === 'video' && (
          <div style={{ position: 'absolute', top: 8, right: 8, width: 26, height: 26, borderRadius: '50%', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon d={G.play} size={13} stroke={0} style={{ fill: '#fff', marginLeft: 1 }} />
          </div>
        )}
      </div>
      <div style={{ padding: '9px 11px 11px' }}>
        <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.25, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}><HiliteX text={p.name} q={q} accent={accent} /></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 5 }}>
          <Icon d={G.star} size={12} stroke={0} style={{ fill: EYESPAY.yellow }} />
          <span style={{ fontSize: 11.5, fontWeight: 700, color: '#fff' }}>{p.rating.toFixed(1)}</span>
          {!noSold && <span style={{ fontSize: 11, color: EYESPAY.textMuted }}>· {kCount(p.sold)} vendus</span>}
          {noSold && <span style={{ fontSize: 11, color: EYESPAY.textMuted }}>· {p.cat}</span>}
        </div>
      </div>
    </div>
  );
}

// ── Ligne produit (liste de résultats) ────────────────────────
function ProductRowX({ p, accent, q = '', onClick, action = 'price' }) {
  return (
    <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 8, borderRadius: 14,
      background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, cursor: 'pointer' }}>
      <div style={{ position: 'relative', width: 56, height: 56, borderRadius: 12, overflow: 'hidden', flexShrink: 0 }}>
        <MediaBG hue={p.hue} type={p.type} showStamp={false} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}><HiliteX text={p.name} q={q} accent={accent} /></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 3, fontSize: 11.5, color: EYESPAY.textMuted }}>
          <Icon d={G.star} size={11} stroke={0} style={{ fill: EYESPAY.yellow }} />
          <span style={{ color: '#fff', fontWeight: 700 }}>{p.rating.toFixed(1)}</span> · {p.cat} · {kCount(p.sold)} vendus
        </div>
      </div>
      {action === 'price'
        ? <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 14, fontWeight: 700, color: accent, flexShrink: 0 }}>{fmt(p.price)}</span>
        : <div style={{ width: 32, height: 32, borderRadius: 10, background: 'rgba(255,255,255,0.06)', color: EYESPAY.textMuted, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Icon d="m9 6 6 6-6 6" size={16} stroke={2.2} /></div>}
    </div>
  );
}

// ── État vide (aucun résultat) ────────────────────────────────
function EmptyX({ q, onReset, accent }) {
  return (
    <div style={{ padding: '38px 24px', textAlign: 'center' }}>
      <div style={{ width: 56, height: 56, borderRadius: 18, margin: '0 auto 14px', background: EYESPAY.cardFill, border: `1px solid ${EYESPAY.cardLine}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: EYESPAY.textMuted }}>
        <Icon d={I.search.props.d} size={24} />
      </div>
      <div style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>Aucun article pour « {q} »</div>
      <div style={{ fontSize: 12.5, color: EYESPAY.textMuted, marginTop: 4 }}>Essaie un autre mot-clé ou parcours les catégories.</div>
      <button onClick={onReset} style={{ marginTop: 16, border: 'none', cursor: 'pointer', padding: '10px 18px', borderRadius: 12, fontSize: 13, fontWeight: 800, background: accent, color: '#06231a' }}>Tout afficher</button>
    </div>
  );
}

Object.assign(window, {
  SHOPX, CATSX, PRODX, catCountX, featuredX, SORTSX, sortLabelX, POPULARX, filterSortX,
  HiliteX, TagX, SearchFieldX, ChipX, ProductCardX, ProductRowX, EmptyX,
});
