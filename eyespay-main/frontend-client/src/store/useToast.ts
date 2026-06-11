import { create } from 'zustand';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

interface ToastStore {
  toasts: Toast[];
  add: (toast: Omit<Toast, 'id'>) => void;
  remove: (id: string) => void;
}

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  add: (toast) => {
    const id = Math.random().toString(36).slice(2);
    set((s) => ({ toasts: [...s.toasts, { ...toast, id }] }));
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
    }, toast.duration ?? 3500);
  },
  remove: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

/* Hook utilitaire — usage : const toast = useToast() */
export function useToast() {
  const add = useToastStore((s) => s.add);
  return {
    success: (message: string, duration?: number) => add({ type: 'success', message, duration }),
    error:   (message: string, duration?: number) => add({ type: 'error',   message, duration }),
    info:    (message: string, duration?: number) => add({ type: 'info',    message, duration }),
    warning: (message: string, duration?: number) => add({ type: 'warning', message, duration }),
  };
}
