import { BadgeCheck, MapPin, Search, Star } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppShell from '@/components/layout/AppShell';
import BottomNav from '@/components/layout/BottomNav';

const CATEGORIES = ['Tout', '🍽️ Alimentation', '👗 Mode', '📱 Tech', '💄 Beauté'] as const;

const SHOPS = [
  {
    id: '1',
    name: 'Le Marché Yopougon',
    emoji: '🍽️',
    gradient: 'from-orange-500 to-rose-500',
    rating: 4.8,
    distance: '1.2 km',
    category: 'Alimentation',
    desc: 'Produits frais, légumes locaux et plats préparés',
    verified: true,
  },
  {
    id: '2',
    name: 'TechStore CI',
    emoji: '📱',
    gradient: 'from-blue-500 to-cyan-500',
    rating: 4.6,
    distance: '2.8 km',
    category: 'Tech',
    desc: 'Smartphones, accessoires et réparation',
    verified: true,
  },
  {
    id: '3',
    name: 'Bella Cosmetics',
    emoji: '💄',
    gradient: 'from-pink-500 to-fuchsia-500',
    rating: 4.4,
    distance: '3.5 km',
    category: 'Beauté',
    desc: 'Cosmétiques naturels et soins du visage',
    verified: false,
  },
];

export default function ShopList() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('Tout');

  return (
    <AppShell>
      <div className="relative flex h-full flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto scrollbar-hide pb-24">
          {/* Header */}
          <div className="px-5 xs:px-6 pt-4 pb-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-medium text-white tracking-tight">Boutiques</h2>
              <button className="w-11 h-11 rounded-full bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-400">
                <MapPin className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>
            <div className="relative">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500"
                strokeWidth={1.5}
              />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher une boutique..."
                className="input-base pl-11"
              />
            </div>
          </div>

          {/* Categories */}
          <div className="px-5 xs:px-6 flex gap-2 overflow-x-auto scrollbar-hide pb-4">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`text-xs px-3 py-1.5 rounded-full border whitespace-nowrap transition ${
                  cat === c
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-slate-900/60 text-slate-400 border-slate-800'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Featured */}
          <div className="px-5 xs:px-6 mb-5">
            <div className="relative rounded-2xl overflow-hidden h-36 bg-gradient-to-br from-emerald-600 via-green-600 to-teal-600">
              <div className="absolute inset-0 p-4 flex flex-col justify-between text-white">
                <span className="text-xs px-3 py-1 rounded-full bg-white/20 border border-white/30 w-fit">
                  Boutique du mois
                </span>
                <div>
                  <p className="text-base font-medium">Akwaba Market</p>
                  <p className="text-xs font-light opacity-80">-15% sur tout le rayon ❤️</p>
                </div>
              </div>
            </div>
          </div>

          {/* List */}
          <div className="px-5 xs:px-6">
            <p className="text-base font-medium text-white mb-3">Près de vous</p>
            <div className="space-y-3">
              {SHOPS.filter(
                (s) =>
                  (cat === 'Tout' || s.category === cat.replace(/^[^\s]+ /, '')) &&
                  s.name.toLowerCase().includes(query.toLowerCase()),
              ).map((shop) => (
                <button
                  key={shop.id}
                  onClick={() => navigate(`/shops/${shop.id}`)}
                  className="flex gap-3 p-4 rounded-2xl bg-slate-900/30 border border-slate-800/60 w-full text-left"
                >
                  <div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-br ${shop.gradient} flex items-center justify-center text-2xl shrink-0`}
                  >
                    {shop.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-1">
                      <p className="text-base font-medium text-white truncate">{shop.name}</p>
                      {shop.verified && (
                        <BadgeCheck className="w-4 h-4 text-emerald-400 shrink-0" strokeWidth={1.5} />
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-light text-slate-500">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" strokeWidth={1.5} />
                      <span className="text-amber-400 font-normal">{shop.rating}</span>
                      <span>·</span>
                      <span>{shop.distance}</span>
                      <span>·</span>
                      <span>{shop.category}</span>
                    </div>
                    <p className="text-sm font-light text-slate-400 mt-1.5 line-clamp-1">
                      {shop.desc}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
        <BottomNav />
      </div>
    </AppShell>
  );
}
