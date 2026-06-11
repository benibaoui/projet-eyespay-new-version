import { ArrowLeft, BadgeCheck, Clock, Heart, Plus, Share2, ShoppingCart, Star, Truck } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppShell from '@/components/layout/AppShell';
import { formatXOF } from '@/lib/format';

const PRODUCTS = [
  { id: '1', name: 'Tomates fraîches', emoji: '🍅', gradient: 'from-amber-400 to-orange-600', price: 1200, unit: '1 kg' },
  { id: '2', name: 'Salade verte', emoji: '🥬', gradient: 'from-emerald-400 to-teal-600', price: 800, unit: 'Lot de 3' },
  { id: '3', name: 'Bananes mûres', emoji: '🍌', gradient: 'from-yellow-400 to-amber-600', price: 2500, unit: '1 régime' },
  { id: '4', name: 'Piments rouges', emoji: '🌶️', gradient: 'from-orange-400 to-red-600', price: 600, unit: '500 g' },
];

export default function ShopDetail() {
  const navigate = useNavigate();
  const [cart, setCart] = useState<Record<string, number>>({});
  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
  const totalAmount = PRODUCTS.reduce((sum, p) => sum + (cart[p.id] ?? 0) * p.price, 0);

  function addToCart(id: string) {
    setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  }

  return (
    <AppShell>
      <div className="relative flex min-h-full flex-col overflow-y-auto scrollbar-hide">
        {/* Cover */}
        <div className="relative h-40 bg-gradient-to-br from-orange-500 via-rose-500 to-pink-600 shrink-0">
          <div className="absolute top-0 left-0 right-0 p-4 pt-12 flex justify-between">
            <button
              onClick={() => navigate(-1)}
              className="w-9 h-9 rounded-full bg-black/30 backdrop-blur flex items-center justify-center text-white"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <div className="flex gap-2">
              <button className="w-9 h-9 rounded-full bg-black/30 backdrop-blur flex items-center justify-center text-white">
                <Share2 className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button className="w-9 h-9 rounded-full bg-black/30 backdrop-blur flex items-center justify-center text-white">
                <Heart className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Shop info */}
        <div className="px-5 -mt-8 relative">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-4 mb-4">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-rose-500 flex items-center justify-center text-3xl border-4 border-slate-900 -mt-10 shrink-0">
                🍽️
              </div>
              <div className="flex-1 min-w-0 pt-1">
                <div className="flex items-center gap-1.5">
                  <h2 className="text-base font-medium text-white truncate">Le Marché Yopougon</h2>
                  <BadgeCheck className="w-4 h-4 text-emerald-400 shrink-0" strokeWidth={1.5} />
                </div>
                <p className="text-xs font-light text-slate-500">Alimentation · 1.2 km</p>
              </div>
            </div>
            <div className="flex items-center gap-4 text-xs font-light text-slate-400">
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 text-amber-400 fill-amber-400" strokeWidth={1.5} />
                <span className="text-amber-400 font-normal">4.8</span>
                <span>(248)</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-emerald-400" strokeWidth={1.5} />
                <span className="text-emerald-400">Ouvert</span>
              </div>
              <div className="flex items-center gap-1">
                <Truck className="w-3 h-3" strokeWidth={1.5} />
                <span>Livraison</span>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-5 border-b border-slate-800 mb-4 px-1">
            <button className="pb-2 text-xs font-medium text-emerald-400 border-b-2 border-emerald-400 relative top-px">
              Produits
            </button>
            <button className="pb-2 text-xs font-light text-slate-400">Avis</button>
            <button className="pb-2 text-xs font-light text-slate-400">Infos</button>
          </div>

          {/* Products grid */}
          <div className="grid grid-cols-2 gap-3 pb-24">
            {PRODUCTS.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl bg-slate-900/40 border border-slate-800/60 overflow-hidden"
              >
                <div
                  className={`h-24 bg-gradient-to-br ${p.gradient} flex items-center justify-center text-4xl`}
                >
                  {p.emoji}
                </div>
                <div className="p-2.5">
                  <p className="text-xs font-medium text-white truncate">{p.name}</p>
                  <p className="text-[10px] font-light text-slate-500 mb-1.5">{p.unit}</p>
                  <div className="flex justify-between items-center">
                    <p className="text-sm font-medium text-emerald-400">
                      {formatXOF(p.price)}{' '}
                      <span className="text-[10px] font-light text-slate-500">XOF</span>
                    </p>
                    <button
                      onClick={() => addToCart(p.id)}
                      className="w-6 h-6 rounded-full bg-emerald-600 flex items-center justify-center text-white"
                    >
                      <Plus className="w-3 h-3" strokeWidth={2} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating cart */}
        {totalItems > 0 && (
          <div className="absolute bottom-4 left-4 right-4 p-3 rounded-2xl bg-brand-gradient shadow-2xl shadow-emerald-500/30 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
              <ShoppingCart className="w-4 h-4 text-white" strokeWidth={1.5} />
            </div>
            <div className="flex-1">
              <p className="text-xs font-light text-white/80">{totalItems} article{totalItems > 1 ? 's' : ''}</p>
              <p className="text-sm font-medium text-white">{formatXOF(totalAmount)} XOF</p>
            </div>
            <button
              onClick={() => navigate('/payment-confirm')}
              className="px-4 py-2 bg-white text-emerald-800 rounded-xl text-xs font-medium"
            >
              Voir le panier
            </button>
          </div>
        )}
      </div>
    </AppShell>
  );
}
