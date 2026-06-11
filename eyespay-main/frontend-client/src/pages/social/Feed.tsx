import {
  BadgeCheck,
  Bell,
  Bookmark,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Share2,
  Star,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import AppShell from '@/components/layout/AppShell';
import BottomNav from '@/components/layout/BottomNav';
import { formatXOF } from '@/lib/format';

const STORIES = [
  { id: '1', name: 'Vous', avatar: '47', active: true },
  { id: '2', name: 'Fatou', avatar: '33', active: true },
  { id: '3', name: 'Kouamé', avatar: '12', active: true },
  { id: '4', name: 'Awa', avatar: '22', active: false },
];

export default function Feed() {
  const navigate = useNavigate();

  return (
    <AppShell>
      <div className="relative flex h-full flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto scrollbar-hide pb-24">
          {/* Sticky header */}
          <div
            className="sticky top-0 z-10 px-5 xs:px-6 pt-4 pb-4 border-b border-emerald-900/40 flex items-center justify-between"
            style={{ backdropFilter: 'blur(12px)', background: 'rgba(4,8,6,0.95)' }}
          >
            <h2 className="text-2xl font-medium text-white tracking-tight">Fil d'actualité</h2>
            <button
              onClick={() => navigate('/notifications')}
              className="w-11 h-11 rounded-full bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-400"
            >
              <Bell className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>

          {/* Stories */}
          <div className="flex gap-3 px-5 xs:px-6 py-4 overflow-x-auto scrollbar-hide">
            {STORIES.map((s) => (
              <div key={s.id} className="flex flex-col items-center gap-2 shrink-0">
                <div
                  className={`w-16 h-16 rounded-full p-0.5 ${
                    s.active
                      ? 'bg-gradient-to-br from-emerald-400 via-green-500 to-teal-600'
                      : 'bg-slate-700'
                  }`}
                >
                  <img
                    src={`https://i.pravatar.cc/100?img=${s.avatar}`}
                    className="w-full h-full rounded-full border-2 border-slate-950"
                    alt={s.name}
                  />
                </div>
                <span className="text-xs font-light text-slate-400">{s.name}</span>
              </div>
            ))}
          </div>

          {/* Post 1 – review */}
          <div className="px-5 xs:px-6 mb-5">
            <div className="rounded-2xl bg-slate-900/40 border border-slate-800/60 overflow-hidden">
              <div className="p-4 flex items-center gap-3">
                <img
                  src="https://i.pravatar.cc/100?img=33"
                  className="w-11 h-11 rounded-full border border-slate-700"
                  alt="Fatou"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <p className="text-base font-medium text-white">Fatou Konaté</p>
                    <BadgeCheck className="w-4 h-4 text-emerald-400" strokeWidth={1.5} />
                  </div>
                  <p className="text-xs font-light text-slate-500">il y a 2h · ⭐ Avis vérifié</p>
                </div>
                <button>
                  <MoreHorizontal className="w-5 h-5 text-slate-400" strokeWidth={1.5} />
                </button>
              </div>
              <div className="px-4 pb-4">
                <div className="flex items-center gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-amber-400 fill-amber-400"
                      strokeWidth={1.5}
                    />
                  ))}
                  <span className="text-xs font-medium text-amber-400 ml-1">5.0</span>
                  <span className="text-xs font-light text-slate-500"> · Boutique Le Marché</span>
                </div>
                <p className="text-sm font-light text-slate-200 leading-relaxed">
                  Livraison rapide et produits frais ! Les tomates étaient parfaites pour mon
                  attiéké du dimanche 😍 Je recommande vraiment cette boutique.
                </p>
              </div>
              <div className="h-44 bg-gradient-to-br from-orange-500 via-rose-500 to-red-600 flex items-center justify-center text-6xl">
                🍅
              </div>
              <div className="p-3 flex items-center justify-between text-slate-400">
                <div className="flex items-center gap-5 text-sm">
                  <button className="flex items-center gap-1.5">
                    <Heart className="w-4 h-4" strokeWidth={1.5} />
                    <span className="text-xs font-light">128</span>
                  </button>
                  <button className="flex items-center gap-1.5">
                    <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                    <span className="text-xs font-light">24</span>
                  </button>
                  <button className="flex items-center gap-1.5">
                    <Share2 className="w-4 h-4" strokeWidth={1.5} />
                    <span className="text-xs font-light">12</span>
                  </button>
                </div>
                <button>
                  <Bookmark className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          </div>

          {/* Promo */}
          <div className="px-5 xs:px-6 mb-5">
            <div className="rounded-2xl bg-gradient-to-br from-emerald-500/20 to-green-500/10 border border-emerald-500/30 p-4 relative overflow-hidden">
              <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/30 text-emerald-200 border border-emerald-400/40 w-fit mb-2 inline-block">
                📢 Publicité
              </span>
              <p className="text-sm font-medium text-white mt-1">Tech Store CI – Soldes</p>
              <p className="text-xs font-light text-slate-300 mt-1 mb-3">
                Jusqu'à -30% sur les smartphones cette semaine !
              </p>
              <button className="px-4 py-1.5 bg-emerald-600 rounded-lg text-xs font-medium text-white">
                Découvrir
              </button>
            </div>
          </div>

          {/* Post 2 – tontine update */}
          <div className="px-5 xs:px-6 mb-5">
            <div className="rounded-2xl bg-slate-900/40 border border-slate-800/60 p-4">
              <div className="flex items-center gap-3 mb-3">
                <img
                  src="https://i.pravatar.cc/100?img=12"
                  className="w-11 h-11 rounded-full border border-slate-700"
                  alt="Kouamé"
                />
                <div className="flex-1">
                  <p className="text-base font-medium text-white">Kouamé Adjoua</p>
                  <p className="text-xs font-light text-slate-500">Hier · Public</p>
                </div>
              </div>
              <p className="text-base font-light text-slate-200 leading-relaxed">
                Notre tontine de famille a atteint 75% de l'objectif 🎉 Merci à tous pour votre
                engagement !
              </p>
              <div className="mt-3 p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center text-xl">
                  👨‍👩‍👧
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">Tontine Famille</p>
                  <p className="text-xs font-light text-slate-500">
                    {formatXOF(300000)} / {formatXOF(400000)} XOF
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <BottomNav />
      </div>
    </AppShell>
  );
}
