import { BadgeCheck, Camera, CheckCircle2, Star, Video, X } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AppShell from '@/components/layout/AppShell';
import Button from '@/components/ui/Button';
import { formatXOF } from '@/lib/format';

const TAGS = ['Livraison rapide', 'Bonne qualité', 'Bon accueil', 'Prix corrects', 'Propre'];

const LABELS: Record<number, string> = {
  1: 'Mauvais',
  2: 'Moyen',
  3: 'Bien',
  4: 'Très bien',
  5: 'Excellent',
};

export default function LeaveReview() {
  const navigate = useNavigate();
  const [rating, setRating] = useState(4);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState("Livraison rapide et tomates parfaites pour mon attiéké 😋");
  const [selectedTags, setSelectedTags] = useState<string[]>(['Livraison rapide', 'Bonne qualité']);
  const [shareOnFeed, setShareOnFeed] = useState(true);

  const display = hovered || rating;

  function toggleTag(tag: string) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  }

  return (
    <AppShell>
      <div className="flex min-h-full flex-col px-5 pt-3 overflow-y-auto scrollbar-hide pb-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate(-1)}
            className="w-9 h-9 rounded-full bg-slate-900/60 border border-slate-800 flex items-center justify-center text-slate-400"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
          <h2 className="text-base font-medium text-white">Laisser un avis</h2>
          <button className="text-xs text-slate-500 font-light">Plus tard</button>
        </div>

        {/* Shop info */}
        <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800/60 flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-rose-500 flex items-center justify-center text-2xl">
            🍽️
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-white">Le Marché Yopougon</p>
            <p className="text-xs font-light text-slate-500">
              Achat le 15 mai · {formatXOF(7500)} XOF
            </p>
          </div>
          <BadgeCheck className="w-5 h-5 text-emerald-400" strokeWidth={1.5} />
        </div>

        {/* Rating stars */}
        <p className="text-center text-sm font-medium text-white mb-1">
          Comment était votre expérience ?
        </p>
        <p className="text-center text-xs font-light text-slate-500 mb-4">
          Votre avis aide la communauté
        </p>
        <div className="flex justify-center gap-2 mb-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <button
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(0)}
              onClick={() => setRating(i)}
            >
              <Star
                className={`w-9 h-9 transition ${
                  i <= display
                    ? 'text-amber-400 fill-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]'
                    : 'text-slate-700'
                }`}
                strokeWidth={1}
              />
            </button>
          ))}
        </div>
        <p className="text-center text-xs font-medium text-amber-400 mb-6">
          {LABELS[display] ?? ''} · {display} / 5
        </p>

        {/* Tags */}
        <p className="text-xs font-light text-slate-500 mb-2">Qu'avez-vous aimé ?</p>
        <div className="flex flex-wrap gap-2 mb-5">
          {TAGS.map((tag) => {
            const active = selectedTags.includes(tag);
            return (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className={`text-[11px] px-2.5 py-1 rounded-full border transition ${
                  active
                    ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                    : 'bg-slate-900/60 text-slate-400 border-slate-800'
                }`}
              >
                {active ? '✓ ' : ''}{tag}
              </button>
            );
          })}
        </div>

        {/* Comment */}
        <p className="text-xs font-light text-slate-500 mb-2">Votre commentaire</p>
        <textarea
          rows={4}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Partagez votre expérience..."
          className="w-full bg-slate-900/60 border border-slate-800 rounded-2xl py-3 px-4 text-sm text-white placeholder-slate-500 mb-4 resize-none focus:outline-none focus:border-emerald-500/50"
        />

        {/* Media */}
        <p className="text-xs font-light text-slate-500 mb-2">Ajouter des photos/vidéos</p>
        <div className="flex gap-2 mb-5">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 flex items-center justify-center text-2xl relative">
            🍅
            <button className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-500 text-white flex items-center justify-center text-[10px]">
              ×
            </button>
          </div>
          <button className="w-16 h-16 rounded-xl bg-slate-900/60 border border-dashed border-slate-700 flex flex-col items-center justify-center gap-0.5">
            <Camera className="w-4 h-4 text-slate-500" strokeWidth={1.5} />
            <span className="text-[9px] font-light text-slate-500">Photo</span>
          </button>
          <button className="w-16 h-16 rounded-xl bg-slate-900/60 border border-dashed border-slate-700 flex flex-col items-center justify-center gap-0.5">
            <Video className="w-4 h-4 text-slate-500" strokeWidth={1.5} />
            <span className="text-[9px] font-light text-slate-500">Vidéo</span>
          </button>
        </div>

        {/* Share toggle */}
        <label className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/40 border border-slate-800/60 mb-4 cursor-pointer">
          <button
            onClick={() => setShareOnFeed((v) => !v)}
            className={`w-9 h-5 rounded-full relative shrink-0 transition ${
              shareOnFeed ? 'bg-emerald-500' : 'bg-slate-700'
            }`}
          >
            <span
              className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${
                shareOnFeed ? 'right-0.5' : 'left-0.5'
              }`}
            />
          </button>
          <span className="text-xs font-light text-slate-300">Partager sur le fil EyesPay</span>
        </label>

        <Button
          onClick={() => {
            // Les données à soumettre au backend :
            // { note: rating, commentaire: comment, tags: selectedTags,
            //   shareOnFeed, photo: ..., video: ... }
            navigate('/home');
          }}
        >
          <span className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} />
            Publier l'avis
          </span>
        </Button>
      </div>
    </AppShell>
  );
}
