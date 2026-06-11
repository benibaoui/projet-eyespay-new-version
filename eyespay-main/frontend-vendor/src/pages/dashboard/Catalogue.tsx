import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import BottomNav from '../../components/BottomNav';

const lime = '#a3e635';
const ink = '#06231a';

// ── Types ────────────────────────────────────────────────────────
type Tab = 'boutique' | 'catalogue' | 'ajouter' | 'modifier';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  sales: number;
  hue: number;
  badge: 'Bestseller' | '-10%' | 'Rupture' | null;
  visible: boolean;
}

interface ShopInfo {
  name: string;
  slug: string;
  category: string;
  address: string;
  phone: string;
  description: string;
  rating: number;
  reviewCount: number;
  open: boolean;
}

// ── Mock data ─────────────────────────────────────────────────────
const MOCK_PRODUCTS: Product[] = [
  { id: 1, name: 'Pagne wax 6 yards',  price: 15000, stock: 12, sales: 42, hue: 145, badge: 'Bestseller', visible: true },
  { id: 2, name: 'Boubou femme brodé', price: 32000, stock: 4,  sales: 28, hue: 30,  badge: null,         visible: true },
  { id: 3, name: 'Boubou homme L',     price: 28000, stock: 7,  sales: 18, hue: 80,  badge: null,         visible: true },
  { id: 4, name: 'Foulard satin',      price:  8500, stock: 2,  sales: 19, hue: 200, badge: '-10%',       visible: true },
  { id: 5, name: 'Sandales cuir',      price: 18000, stock: 0,  sales: 11, hue: 270, badge: 'Rupture',    visible: false },
  { id: 6, name: 'Collier perles',     price: 12500, stock: 15, sales:  9, hue: 340, badge: null,         visible: true },
];

const MOCK_SHOP: ShopInfo = {
  name: 'Maison Diallo',
  slug: 'maison-diallo',
  category: 'Mode & Accessoires',
  address: 'Cocody, Riviera 2 — Abidjan',
  phone: '+225 07 84 12 03 45',
  description: 'Vêtements traditionnels et accessoires faits main.',
  rating: 4.8,
  reviewCount: 128,
  open: true,
};

function fmt(n: number) {
  return n.toLocaleString('fr-FR');
}

// ── Skeleton ──────────────────────────────────────────────────────
function Skel({ w, h, radius = 8 }: { w: string | number; h: number; radius?: number }) {
  return <div style={{ width: w, height: h, borderRadius: radius, background: 'rgba(255,255,255,0.06)', animation: 'shimmer 1.4s ease-in-out infinite' }} />;
}

// ── Gradient produit ─────────────────────────────────────────────
function ProductGradient({ hue, h = 112 }: { hue: number; h?: number }) {
  return (
    <div style={{
      width: '100%', height: h,
      background: `linear-gradient(135deg, oklch(0.52 0.16 ${hue}), oklch(0.28 0.20 ${hue + 40}))`,
      position: 'relative',
    }}>
      <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.05) 0 3px, transparent 3px 12px)' }} />
    </div>
  );
}

// ── Toggle switch ─────────────────────────────────────────────────
function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return (
    <div
      onClick={() => onChange(!on)}
      style={{
        width: 36, height: 20, borderRadius: 999, position: 'relative', cursor: 'pointer',
        background: on ? lime : 'rgba(255,255,255,0.15)',
        transition: 'background 0.2s',
        flexShrink: 0,
      }}
    >
      <div style={{
        position: 'absolute', top: 2,
        left: on ? 18 : 2, width: 16, height: 16, borderRadius: '50%',
        background: '#fff', transition: 'left 0.2s',
        boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
      }} />
    </div>
  );
}

// ── Field input ──────────────────────────────────────────────────
function Field({ label, value, onChange, multiline }: { label: string; value: string; onChange: (v: string) => void; multiline?: boolean }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6 }}>{label}</div>
      {multiline ? (
        <textarea
          value={value}
          onChange={e => onChange(e.target.value)}
          rows={3}
          style={{
            width: '100%', padding: '11px 14px', borderRadius: 14,
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
            color: '#fff', fontSize: 13, fontWeight: 600,
            outline: 'none', resize: 'none', fontFamily: 'Inter, sans-serif',
            boxSizing: 'border-box',
          }}
        />
      ) : (
        <input
          value={value}
          onChange={e => onChange(e.target.value)}
          style={{
            width: '100%', padding: '11px 14px', borderRadius: 14,
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.10)',
            color: '#fff', fontSize: 13, fontWeight: 600,
            outline: 'none', fontFamily: 'Inter, sans-serif',
            boxSizing: 'border-box',
          }}
        />
      )}
    </div>
  );
}

// ── Aperçu boutique (public view) ────────────────────────────────
function BoutiqueApercu({ shop, products, onEdit }: { shop: ShopInfo; products: Product[]; onEdit: () => void }) {
  const [activeTab, setActiveTab] = useState<'produits' | 'apropos' | 'avis'>('produits');
  const visibleProducts = products.filter(p => p.visible);

  return (
    <div style={{ animation: 'fade-in 0.3s ease' }}>
      {/* Cover */}
      <div style={{
        position: 'relative', height: 130, overflow: 'hidden',
        background: 'linear-gradient(135deg, #0e3a25, #1f5b3b, #04140d)',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.04) 0 3px, transparent 3px 16px)' }} />
        {/* Topo */}
        <svg viewBox="0 0 402 130" width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.18 }}>
          <path d="M0,65 Q80,40 160,65 Q240,90 320,65 Q360,52 402,65" fill="none" stroke={lime} strokeWidth="1.2" />
          <path d="M0,85 Q80,60 160,85 Q240,110 320,85 Q360,72 402,85" fill="none" stroke={lime} strokeWidth="0.8" />
        </svg>
        {/* Glow blob */}
        <div style={{ position: 'absolute', top: -30, right: -20, width: 150, height: 150, borderRadius: '50%', background: `radial-gradient(circle, ${lime}44 0%, transparent 70%)`, filter: 'blur(8px)' }} />

        <div style={{
          position: 'absolute', bottom: 10, right: 12,
          display: 'inline-flex', alignItems: 'center', gap: 5,
          padding: '4px 10px', borderRadius: 999,
          background: 'rgba(4,8,6,0.75)', backdropFilter: 'blur(8px)', border: `1px solid ${lime}33`,
          fontSize: 9, fontWeight: 700, color: lime,
        }}>👁 Aperçu client</div>

        <button
          onClick={onEdit}
          style={{
            position: 'absolute', bottom: 10, left: 12,
            display: 'inline-flex', alignItems: 'center', gap: 5,
            padding: '4px 10px', borderRadius: 999, cursor: 'pointer',
            background: 'rgba(4,8,6,0.75)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.14)',
            fontSize: 9, fontWeight: 700, color: '#fff',
          }}
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4Z"/></svg>
          Modifier
        </button>
      </div>

      <div style={{ padding: '0 20px 100px', marginTop: -30 }}>
        {/* Avatar logo */}
        <div style={{
          width: 64, height: 64, borderRadius: 18,
          background: `linear-gradient(135deg, ${lime}, #86efac)`,
          border: '4px solid #040806', color: ink,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 20, fontWeight: 800,
          boxShadow: `0 8px 24px ${lime}44`,
        }}>MD</div>

        {/* Info */}
        <div style={{ marginTop: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <h1 style={{ fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: -0.5 }}>{shop.name}</h1>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 12 2 2 4-4M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" /></svg>
          </div>
          <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{shop.category} · {shop.address}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill={lime} stroke="none"><path d="M12 3l2.6 6 6.4.5-4.9 4.2 1.5 6.3L12 16.8 6.4 20l1.5-6.3L3 9.5 9.4 9z" /></svg>
              <span style={{ fontSize: 11, fontWeight: 700, color: '#fff' }}>{shop.rating}</span>
              <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.35)' }}>({shop.reviewCount})</span>
            </div>
            <span style={{ color: 'rgba(255,255,255,0.2)' }}>·</span>
            <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', fontWeight: 600 }}>eyespay.me/{shop.slug}</span>
          </div>
          {/* Statut badge */}
          <div style={{ marginTop: 10, display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 10px 4px 6px', borderRadius: 999, background: shop.open ? `${lime}1a` : 'rgba(251,113,133,0.15)', border: `1px solid ${shop.open ? `${lime}44` : 'rgba(251,113,133,0.3)'}` }}>
            <span style={{ width: 7, height: 7, borderRadius: 999, background: shop.open ? lime : '#fb7185', boxShadow: shop.open ? `0 0 6px ${lime}` : '0 0 6px #fb7185', display: 'inline-block' }} />
            <span style={{ fontSize: 10, fontWeight: 800, color: shop.open ? lime : '#fb7185', letterSpacing: 0.4 }}>{shop.open ? 'Boutique ouverte' : 'Fermée'}</span>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 20, borderBottom: '1px solid rgba(255,255,255,0.07)', marginTop: 18, marginLeft: -20, marginRight: -20, paddingLeft: 20 }}>
          {([['produits', `Produits ${visibleProducts.length}`], ['apropos', 'À propos'], ['avis', 'Avis']] as const).map(([id, label]) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              style={{
                paddingBottom: 10, fontSize: 12, fontWeight: activeTab === id ? 800 : 500,
                color: activeTab === id ? lime : 'rgba(255,255,255,0.4)',
                background: 'none', border: 'none',
                borderBottom: activeTab === id ? `2px solid ${lime}` : '2px solid transparent',
                cursor: 'pointer', whiteSpace: 'nowrap',
              }}
            >{label}</button>
          ))}
        </div>

        {/* Tab content */}
        {activeTab === 'produits' && (
          <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {visibleProducts.map(p => (
              <div key={p.id} style={{ borderRadius: 18, overflow: 'hidden', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div style={{ position: 'relative' }}>
                  <ProductGradient hue={p.hue} />
                  {p.badge && p.badge !== 'Rupture' && (
                    <span style={{ position: 'absolute', top: 8, left: 8, padding: '3px 8px', borderRadius: 999, background: p.badge === '-10%' ? '#facc15' : lime, color: ink, fontSize: 9, fontWeight: 800 }}>{p.badge}</span>
                  )}
                </div>
                <div style={{ padding: '10px 12px' }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
                  <div style={{ marginTop: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 12, fontWeight: 800, color: lime, fontFamily: 'JetBrains Mono, monospace' }}>{fmt(p.price)}</span>
                    <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', fontWeight: 700 }}>{fmt(p.stock)} en stock</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'apropos' && (
          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-8 8-13a8 8 0 1 0-16 0c0 5 8 13 8 13z"/></svg>, label: 'Adresse', val: shop.address },
              { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 5.13 12 19.79 19.79 0 0 1 2.06 3.18 2 2 0 0 1 4.05 1h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8 9a16 16 0 0 0 7 7l1.36-1.36a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>, label: 'Téléphone', val: shop.phone },
              { icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8l1.6-4h14.8L21 8M3 8h18v3a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0V8z"/></svg>, label: 'Catégorie', val: shop.category },
            ].map(({ icon, label, val }) => (
              <div key={label} style={{ padding: '12px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 10, background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</div>
                <div>
                  <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6 }}>{label}</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#fff', marginTop: 2 }}>{val}</div>
                </div>
              </div>
            ))}
            <div style={{ padding: '12px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 6 }}>Description</div>
              <p style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>{shop.description}</p>
            </div>
          </div>
        )}

        {activeTab === 'avis' && (
          <div style={{ marginTop: 16 }}>
            {/* Score global */}
            <div style={{ padding: 16, borderRadius: 20, background: 'rgba(245,208,74,0.08)', border: '1px solid rgba(245,208,74,0.2)', display: 'flex', alignItems: 'center', gap: 16, marginBottom: 14 }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 40, fontWeight: 800, color: '#fff', fontFamily: 'JetBrains Mono, monospace', lineHeight: 1 }}>{shop.rating}</div>
                <div style={{ fontSize: 16, color: '#facc15', marginTop: 2 }}>★★★★★</div>
                <div style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', fontWeight: 700, marginTop: 4 }}>{shop.reviewCount} avis</div>
              </div>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 5 }}>
                {[5,4,3,2,1].map(star => (
                  <div key={star} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 9, fontWeight: 800, color: 'rgba(255,255,255,0.45)', width: 8 }}>{star}</span>
                    <div style={{ flex: 1, height: 4, borderRadius: 999, background: 'rgba(255,255,255,0.06)' }}>
                      <div style={{ height: '100%', borderRadius: 999, background: '#facc15', width: `${[85, 8, 4, 2, 1][5 - star]}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {[
              { name: 'Fatou S.', rating: 5, text: 'Qualité impeccable, livraison rapide. Je recommande !', date: '8 juin' },
              { name: 'Adjoua K.', rating: 5, text: 'Super boutique, vendeuse très professionnelle.', date: '6 juin' },
            ].map((r, i) => (
              <div key={i} style={{ padding: '12px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', marginBottom: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ fontWeight: 800, color: '#fff', fontSize: 13 }}>{r.name}</div>
                  <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)', fontWeight: 700 }}>{r.date}</span>
                </div>
                <div style={{ color: '#facc15', fontSize: 12, marginTop: 2 }}>{'★'.repeat(r.rating)}</div>
                <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)', fontWeight: 600, marginTop: 6, lineHeight: 1.5 }}>{r.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Catalogue ────────────────────────────────────────────────────
function CatalogueView({ products, onToggleVisible, onAdd }: { products: Product[]; onToggleVisible: (id: number) => void; onAdd: () => void }) {
  const [filter, setFilter] = useState<'tous' | 'actifs' | 'rupture' | 'promo'>('tous');
  const [search, setSearch] = useState('');

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    if (filter === 'actifs') return matchSearch && p.visible && p.stock > 0;
    if (filter === 'rupture') return matchSearch && p.stock === 0;
    if (filter === 'promo') return matchSearch && p.badge === '-10%';
    return matchSearch;
  });

  return (
    <div style={{ padding: '0 20px 110px', animation: 'fade-in 0.3s ease' }}>
      {/* Search */}
      <div style={{ marginBottom: 12 }}>
        <div style={{ padding: '10px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', gap: 10, color: 'rgba(255,255,255,0.35)' }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Chercher un produit"
            style={{ flex: 1, background: 'none', border: 'none', outline: 'none', color: '#fff', fontSize: 13, fontWeight: 600, fontFamily: 'Inter, sans-serif' }}
          />
          {search && <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', fontSize: 16, lineHeight: 1 }}>×</button>}
        </div>
        {/* Chips */}
        <div style={{ marginTop: 10, display: 'flex', gap: 6, overflowX: 'auto' }}>
          {(['tous', 'actifs', 'rupture', 'promo'] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              flexShrink: 0, padding: '6px 12px', borderRadius: 999, cursor: 'pointer',
              background: filter === f ? lime : 'rgba(255,255,255,0.04)',
              border: filter === f ? 'none' : '1px solid rgba(255,255,255,0.08)',
              color: filter === f ? ink : 'rgba(255,255,255,0.7)',
              fontSize: 11, fontWeight: 800, textTransform: 'capitalize',
            }}>{f === 'tous' ? `Tous (${products.length})` : f}</button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {filtered.map(p => (
          <div key={p.id} style={{ borderRadius: 18, overflow: 'hidden', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', opacity: p.visible ? 1 : 0.5, transition: 'opacity 0.2s' }}>
            <div style={{ position: 'relative' }}>
              <ProductGradient hue={p.hue} />
              {p.badge && (
                <span style={{
                  position: 'absolute', top: 8, left: 8, padding: '3px 8px', borderRadius: 999,
                  background: p.badge === 'Rupture' ? '#fb7185' : p.badge === '-10%' ? '#facc15' : lime,
                  color: p.badge === 'Rupture' ? '#fff' : ink,
                  fontSize: 9, fontWeight: 800,
                }}>{p.badge}</span>
              )}
              {/* Toggle visible */}
              <div style={{ position: 'absolute', top: 8, right: 8 }}>
                <Toggle on={p.visible} onChange={() => onToggleVisible(p.id)} />
              </div>
            </div>
            <div style={{ padding: '10px 12px' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</div>
              <div style={{ marginTop: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, fontWeight: 800, color: lime, fontFamily: 'JetBrains Mono, monospace' }}>{fmt(p.price)}</span>
                <span style={{ fontSize: 9, color: p.stock === 0 ? '#fb7185' : 'rgba(255,255,255,0.4)', fontWeight: 700 }}>
                  {p.stock === 0 ? 'Rupture' : `${p.stock} en stock`}
                </span>
              </div>
              <div style={{ marginTop: 5, fontSize: 9, color: 'rgba(255,255,255,0.35)', fontWeight: 700 }}>{p.sales} ventes · 7j</div>
            </div>
          </div>
        ))}

        {/* Ajouter tile */}
        <button
          onClick={onAdd}
          style={{
            minHeight: 200, borderRadius: 18,
            border: `1.5px dashed ${lime}55`, background: `${lime}06`,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8,
            cursor: 'pointer',
          }}
        >
          <div style={{ width: 42, height: 42, borderRadius: 14, background: `${lime}22`, color: lime, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
          </div>
          <div style={{ fontSize: 11, color: '#fff', fontWeight: 800 }}>Ajouter un produit</div>
        </button>
      </div>
    </div>
  );
}

// ── Modifier boutique ────────────────────────────────────────────
function ModifierBoutique({ shop, onSave }: { shop: ShopInfo; onSave: (s: ShopInfo) => void }) {
  const [form, setForm] = useState({ ...shop });
  const [saved, setSaved] = useState(false);

  function handleSave() {
    onSave(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', animation: 'fade-in 0.3s ease' }}>
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px 20px' }}>
        {/* Cover placeholder */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>Photo de couverture</div>
          <div style={{
            height: 120, borderRadius: 18,
            background: 'linear-gradient(135deg, #0e3a25, #1f5b3b)',
            border: `1.5px dashed ${lime}33`,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, cursor: 'pointer',
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth="1.5" strokeLinecap="round"><path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2zM8.5 10.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5L5 21"/></svg>
            <span style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: 0.5 }}>Ajouter une couverture</span>
          </div>
        </div>

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
          <div style={{ position: 'relative' }}>
            <div style={{ width: 64, height: 64, borderRadius: 16, background: `linear-gradient(135deg, ${lime}, #86efac)`, color: ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 800, border: '3px solid #040806', boxShadow: `0 8px 20px ${lime}44` }}>MD</div>
            <div style={{ position: 'absolute', bottom: -4, right: -4, width: 24, height: 24, borderRadius: '50%', background: '#fff', color: ink, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #040806', cursor: 'pointer' }}>
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
            </div>
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>Logo boutique</div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>JPG ou PNG · max 5 Mo</div>
          </div>
        </div>

        <Field label="Nom de la boutique" value={form.name} onChange={v => setForm(f => ({ ...f, name: v }))} />
        <Field label="Catégorie" value={form.category} onChange={v => setForm(f => ({ ...f, category: v }))} />
        <Field label="Description" value={form.description} onChange={v => setForm(f => ({ ...f, description: v }))} multiline />
        <Field label="Adresse" value={form.address} onChange={v => setForm(f => ({ ...f, address: v }))} />
        <Field label="Téléphone" value={form.phone} onChange={v => setForm(f => ({ ...f, phone: v }))} />

        {/* Statut open/close */}
        <div style={{ padding: '12px 14px', borderRadius: 14, background: form.open ? `${lime}0d` : 'rgba(251,113,133,0.08)', border: `1px solid ${form.open ? `${lime}33` : 'rgba(251,113,133,0.25)'}`, display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: form.open ? `${lime}22` : 'rgba(251,113,133,0.15)', color: form.open ? lime : '#fb7185', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ width: 8, height: 8, borderRadius: 999, background: 'currentColor', boxShadow: form.open ? `0 0 8px ${lime}` : '0 0 8px #fb7185', display: 'inline-block' }} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: '#fff' }}>{form.open ? 'Boutique ouverte' : 'Boutique fermée'}</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', fontWeight: 600 }}>Les clients peuvent {form.open ? '' : 'ne pas '}passer commande</div>
          </div>
          <Toggle on={form.open} onChange={v => setForm(f => ({ ...f, open: v }))} />
        </div>
      </div>

      {/* Bottom CTA */}
      <div style={{ padding: '16px 20px', paddingBottom: 'calc(16px + env(safe-area-inset-bottom))', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        <button
          onClick={handleSave}
          style={{
            width: '100%', padding: '15px 0', borderRadius: 18,
            background: saved ? `${lime}22` : `linear-gradient(135deg, ${lime}, #86efac)`,
            color: saved ? lime : ink, fontWeight: 800, fontSize: 15,
            border: saved ? `1px solid ${lime}55` : 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            transition: 'all 0.2s',
          }}
        >
          {saved ? (
            <><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg> Enregistré !</>
          ) : (
            <>Enregistrer les modifications</>
          )}
        </button>
      </div>
    </div>
  );
}

// ── Ajouter produit ──────────────────────────────────────────────
function AjouterProduit({ onBack }: { onBack: () => void }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Mode · Tissus');
  const [visible, setVisible] = useState(true);
  const [variants] = useState(['Bleu', 'Vert', 'Rouge', 'Jaune']);
  const [publishing, setPublishing] = useState(false);
  const [done, setDone] = useState(false);

  const canPublish = name.trim() && price.trim() && stock.trim();

  function handlePublish() {
    if (!canPublish) return;
    setPublishing(true);
    setTimeout(() => {
      setDone(true);
      setTimeout(onBack, 1200);
    }, 900);
  }

  const VARCOLOR: Record<string, string> = { Bleu: '#60a5fa', Vert: '#4ade80', Rouge: '#fb7185', Jaune: '#facc15' };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', animation: 'fade-in 0.3s ease' }}>
      <div style={{ flex: 1, overflowY: 'auto', padding: '0 20px 10px' }}>
        {/* Photo slot */}
        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>Photos · 0 / 5</div>
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }}>
            {[0,1,2,3,4].map(i => (
              <div key={i} style={{ flexShrink: 0, width: 110, height: 110, borderRadius: 14, border: `1.5px dashed ${lime}44`, background: `${lime}06`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, cursor: 'pointer' }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={lime} strokeWidth="1.5" strokeLinecap="round"><path d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2zM8.5 10.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM21 15l-5-5L5 21"/></svg>
                {i === 0 && <span style={{ fontSize: 8, fontWeight: 800, color: lime, textTransform: 'uppercase', letterSpacing: 0.4 }}>Principale</span>}
              </div>
            ))}
          </div>
        </div>

        <Field label="Nom du produit" value={name} onChange={setName} />
        <Field label="Catégorie" value={category} onChange={setCategory} />

        {/* Prix + stock */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 10, marginBottom: 14 }}>
          <div>
            <div style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6 }}>Prix (XOF)</div>
            <input
              type="number"
              value={price}
              onChange={e => setPrice(e.target.value)}
              placeholder="0"
              style={{ width: '100%', padding: '12px 14px', borderRadius: 14, background: price ? `${lime}10` : 'rgba(255,255,255,0.04)', border: `1px solid ${price ? `${lime}33` : 'rgba(255,255,255,0.07)'}`, color: '#fff', fontSize: 16, fontWeight: 700, fontFamily: 'JetBrains Mono, monospace', outline: 'none', boxSizing: 'border-box' }}
            />
          </div>
          <div>
            <div style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6 }}>Stock</div>
            <input
              type="number"
              value={stock}
              onChange={e => setStock(e.target.value)}
              placeholder="0"
              style={{ width: '100%', padding: '12px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: '#fff', fontSize: 16, fontWeight: 700, fontFamily: 'JetBrains Mono, monospace', outline: 'none', boxSizing: 'border-box' }}
            />
          </div>
        </div>

        <Field label="Description" value={description} onChange={setDescription} multiline />

        {/* Variantes */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ fontSize: 10, fontWeight: 800, color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 8 }}>Variantes</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {variants.map(v => (
              <div key={v} style={{ padding: '6px 12px', borderRadius: 999, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: '#fff', fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 5 }}>
                <span style={{ width: 9, height: 9, borderRadius: 999, background: VARCOLOR[v], display: 'inline-block' }} />
                {v}
              </div>
            ))}
          </div>
        </div>

        {/* Visibilité */}
        <div style={{ padding: '12px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: `${lime}1a`, color: lime, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#fff' }}>Visible dans la boutique</div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>Les clients peuvent voir et acheter</div>
          </div>
          <Toggle on={visible} onChange={setVisible} />
        </div>
      </div>

      {/* Bottom */}
      <div style={{ padding: '14px 20px', paddingBottom: 'calc(14px + env(safe-area-inset-bottom))', borderTop: '1px solid rgba(255,255,255,0.07)', display: 'flex', gap: 10 }}>
        <button onClick={onBack} style={{ flex: 1, padding: '14px 0', borderRadius: 16, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)', color: 'rgba(255,255,255,0.7)', fontWeight: 700, fontSize: 13, cursor: 'pointer' }}>
          Brouillon
        </button>
        <button
          onClick={handlePublish}
          disabled={!canPublish || publishing}
          style={{
            flex: 2, padding: '14px 0', borderRadius: 16, cursor: canPublish ? 'pointer' : 'not-allowed',
            background: done ? `${lime}22` : canPublish ? `linear-gradient(135deg, ${lime}, #86efac)` : 'rgba(255,255,255,0.06)',
            border: done ? `1px solid ${lime}55` : 'none',
            color: done ? lime : canPublish ? ink : 'rgba(255,255,255,0.3)',
            fontWeight: 800, fontSize: 14,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            transition: 'all 0.2s',
          }}
        >
          {done ? (
            <><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 13 5 5L20 7" /></svg> Publié !</>
          ) : publishing ? (
            <><div style={{ width: 14, height: 14, borderRadius: '50%', border: `2px solid ${ink}44`, borderTopColor: ink, animation: 'spin 0.7s linear infinite' }} /> Publication…</>
          ) : <>Publier le produit</>}
        </button>
      </div>
    </div>
  );
}

// ── Page principale ───────────────────────────────────────────────
export default function Catalogue() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('boutique');
  const [products, setProducts] = useState<Product[]>([]);
  const [shop, setShop] = useState<ShopInfo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setProducts(MOCK_PRODUCTS);
      setShop(MOCK_SHOP);
      setLoading(false);
    }, 350);
    return () => clearTimeout(t);
  }, []);

  function toggleVisible(id: number) {
    setProducts(ps => ps.map(p => p.id === id ? { ...p, visible: !p.visible } : p));
  }

  const activeCount = products.filter(p => p.visible && p.stock > 0).length;

  return (
    <div style={{ position: 'fixed', inset: 0, background: '#040806', display: 'flex', flexDirection: 'column' }}>
      <style>{`
        @keyframes shimmer { 0%,100%{opacity:0.5} 50%{opacity:1} }
        @keyframes fade-in { from{opacity:0;transform:translateY(6px)} to{opacity:1;transform:translateY(0)} }
        @keyframes spin    { to{transform:rotate(360deg)} }
        input:focus, textarea:focus { border-color: ${lime}55 !important; }
        input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.25) !important; }
        input[type=number]::-webkit-inner-spin-button { display: none; }
      `}</style>

      {/* Header */}
      <div style={{ padding: '10px 20px 0', display: 'flex', alignItems: 'center', gap: 14, flexShrink: 0 }}>
        <button onClick={() => navigate('/dashboard')} style={{ width: 38, height: 38, borderRadius: 12, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
        </button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 17, fontWeight: 800, color: '#fff' }}>{tab === 'boutique' ? 'Ma boutique' : tab === 'catalogue' ? 'Catalogue' : tab === 'ajouter' ? 'Ajouter un produit' : 'Modifier la boutique'}</div>
          {!loading && tab === 'catalogue' && <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', fontWeight: 700, marginTop: 1 }}>{products.length} produits · {activeCount} actifs</div>}
        </div>
        {tab === 'catalogue' && (
          <button onClick={() => setTab('ajouter')} style={{ width: 38, height: 38, borderRadius: 12, background: `${lime}1a`, border: `1px solid ${lime}55`, color: lime, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
          </button>
        )}
      </div>

      {/* Tabs bar */}
      <div style={{ display: 'flex', padding: '10px 20px 0', gap: 4, flexShrink: 0 }}>
        {([
          ['boutique', 'Aperçu'],
          ['catalogue', 'Catalogue'],
          ['modifier', 'Modifier'],
        ] as const).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            style={{
              flex: 1, padding: '9px 4px', borderRadius: 12, cursor: 'pointer',
              background: tab === id ? `${lime}18` : 'rgba(255,255,255,0.04)',
              border: `1px solid ${tab === id ? `${lime}44` : 'rgba(255,255,255,0.07)'}`,
              color: tab === id ? lime : 'rgba(255,255,255,0.55)',
              fontSize: 12, fontWeight: 800,
              transition: 'all 0.2s',
            }}
          >{label}</button>
        ))}
      </div>

      {/* Content */}
      <div style={{ flex: 1, overflowY: 'auto', marginTop: 12 }}>
        {loading ? (
          <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Skel w="100%" h={130} radius={18} />
            <Skel w="60%" h={24} radius={6} />
            <Skel w="40%" h={18} radius={6} />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 8 }}>
              {[0,1,2,3].map(i => <Skel key={i} w="100%" h={170} radius={18} />)}
            </div>
          </div>
        ) : (
          <>
            {tab === 'boutique' && shop && <BoutiqueApercu shop={shop} products={products} onEdit={() => setTab('modifier')} />}
            {tab === 'catalogue' && <CatalogueView products={products} onToggleVisible={toggleVisible} onAdd={() => setTab('ajouter')} />}
            {tab === 'modifier' && shop && <ModifierBoutique shop={shop} onSave={s => { setShop(s); setTab('boutique'); }} />}
            {tab === 'ajouter' && <AjouterProduit onBack={() => setTab('catalogue')} />}
          </>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
