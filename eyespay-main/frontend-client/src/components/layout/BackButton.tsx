import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface BackButtonProps {
  to?: string;
  onClick?: () => void;
}

export default function BackButton({ to, onClick }: BackButtonProps) {
  const navigate = useNavigate();
  const handle = () => {
    if (onClick) return onClick();
    if (to) return navigate(to);
    navigate(-1);
  };
  return (
    <button
      onClick={handle}
      aria-label="Retour"
      className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-800 bg-slate-900/60 text-slate-400 transition hover:text-slate-200"
    >
      <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
    </button>
  );
}
