interface StepDotsProps {
  total: number;
  current: number; // 0-based
  className?: string;
}

/**
 * Indicateur de progression d'inscription (barres horizontales).
 * Aligné sur le style des maquettes (inscription 1/3, 2/3, 3/3).
 */
export default function StepDots({ total, current, className = '' }: StepDotsProps) {
  return (
    <div className={`flex gap-1.5 ${className}`}>
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={`h-1 flex-1 rounded-full transition-colors ${
            i <= current ? 'bg-brand-500' : 'bg-slate-800'
          }`}
        />
      ))}
    </div>
  );
}
