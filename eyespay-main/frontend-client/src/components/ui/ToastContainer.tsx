import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { useToastStore, type Toast, type ToastType } from '@/store/useToast';

const CONFIG: Record<ToastType, { icon: React.ElementType; bar: string; iconColor: string; bg: string; border: string }> = {
  success: { icon: CheckCircle2, bar: 'bg-emerald-500', iconColor: 'text-emerald-400', bg: 'bg-slate-900',  border: 'border-emerald-500/30' },
  error:   { icon: XCircle,      bar: 'bg-rose-500',    iconColor: 'text-rose-400',    bg: 'bg-slate-900',  border: 'border-rose-500/30'    },
  warning: { icon: AlertTriangle,bar: 'bg-amber-500',   iconColor: 'text-amber-400',   bg: 'bg-slate-900',  border: 'border-amber-500/30'   },
  info:    { icon: Info,         bar: 'bg-emerald-500', iconColor: 'text-emerald-400', bg: 'bg-slate-900',  border: 'border-emerald-500/30' },
};

export default function ToastContainer() {
  const toasts = useToastStore((s) => s.toasts);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[9998] flex flex-col items-center gap-2 pt-safe px-4 pointer-events-none"
      style={{ paddingTop: 'max(12px, env(safe-area-inset-top))' }}
    >
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>
  );
}

function ToastItem({ toast }: { toast: Toast }) {
  const remove  = useToastStore((s) => s.remove);
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();
  const cfg = CONFIG[toast.type];
  const Icon = cfg.icon;

  useEffect(() => {
    // Slide in
    requestAnimationFrame(() => setVisible(true));
    // Slide out un peu avant la suppression du store
    const dur = (toast.duration ?? 3500) - 400;
    timerRef.current = setTimeout(() => setVisible(false), dur > 0 ? dur : 2600);
    return () => clearTimeout(timerRef.current);
  }, [toast.duration]);

  return (
    <div
      className={`
        pointer-events-auto w-full max-w-sm
        flex items-center gap-3 px-4 py-3.5
        rounded-2xl border shadow-2xl shadow-black/40
        ${cfg.bg} ${cfg.border}
        transition-all duration-300 ease-out
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-3'}
      `}
    >
      {/* Barre colorée gauche */}
      <div className={`absolute left-0 top-3 bottom-3 w-1 rounded-full ${cfg.bar}`} />

      <Icon className={`w-5 h-5 shrink-0 ml-2 ${cfg.iconColor}`} strokeWidth={1.5} />

      <p className="flex-1 text-sm font-normal text-white leading-snug">{toast.message}</p>

      <button
        onClick={() => { setVisible(false); setTimeout(() => remove(toast.id), 300); }}
        className="shrink-0 text-slate-500 hover:text-slate-300 transition-colors"
      >
        <X className="w-4 h-4" strokeWidth={1.5} />
      </button>
    </div>
  );
}
