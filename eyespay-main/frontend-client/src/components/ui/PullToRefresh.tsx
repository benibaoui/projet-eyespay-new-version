import { useRef, useState, useCallback, type ReactNode } from 'react';
import { RefreshCw } from 'lucide-react';

interface Props {
  onRefresh: () => Promise<void>;
  children: ReactNode;
  className?: string;
}

const THRESHOLD = 72;   // pixels à tirer pour déclencher
const MAX_PULL  = 100;  // pull max affiché

export default function PullToRefresh({ onRefresh, children, className = '' }: Props) {
  const [pullY, setPullY]       = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const startY   = useRef<number | null>(null);
  const pulling  = useRef(false);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const el = e.currentTarget as HTMLElement;
    if (el.scrollTop > 0) return;          // ne déclenche que tout en haut
    startY.current = e.touches[0].clientY;
    pulling.current = true;
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!pulling.current || startY.current === null || refreshing) return;
    const delta = e.touches[0].clientY - startY.current;
    if (delta < 0) { pulling.current = false; return; }
    e.preventDefault();                    // empêche le scroll natif pendant le pull
    setPullY(Math.min(delta * 0.5, MAX_PULL));
  }, [refreshing]);

  const handleTouchEnd = useCallback(async () => {
    if (!pulling.current) return;
    pulling.current = false;

    if (pullY >= THRESHOLD) {
      setRefreshing(true);
      setPullY(THRESHOLD);                 // maintient l'indicateur visible
      try { await onRefresh(); } finally {
        setRefreshing(false);
        setPullY(0);
      }
    } else {
      setPullY(0);
    }
    startY.current = null;
  }, [pullY, onRefresh]);

  const progress  = Math.min(pullY / THRESHOLD, 1);
  const isReady   = progress >= 1;

  return (
    <div
      className={`relative overflow-y-auto scrollbar-hide ${className}`}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Indicateur pull-to-refresh */}
      <div
        className="absolute left-0 right-0 flex justify-center pointer-events-none z-10 transition-all duration-150"
        style={{ top: pullY - 48, opacity: progress }}
      >
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center border transition-colors duration-200 ${
            isReady || refreshing
              ? 'bg-emerald-500/20 border-emerald-500/40'
              : 'bg-slate-800 border-slate-700'
          }`}
        >
          <RefreshCw
            className={`w-5 h-5 transition-colors duration-200 ${isReady || refreshing ? 'text-emerald-400' : 'text-slate-400'}`}
            strokeWidth={1.5}
            style={{
              transform: `rotate(${refreshing ? 0 : progress * 360}deg)`,
              animation: refreshing ? 'spin 0.8s linear infinite' : 'none',
            }}
          />
        </div>
      </div>

      {/* Contenu décalé pendant le pull */}
      <div
        style={{
          transform: `translateY(${pullY}px)`,
          transition: pulling.current ? 'none' : 'transform 0.3s cubic-bezier(0.34,1.2,0.64,1)',
        }}
      >
        {children}
      </div>
    </div>
  );
}
