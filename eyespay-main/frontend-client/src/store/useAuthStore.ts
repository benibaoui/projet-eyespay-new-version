import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Utilisateur } from '@/types';

interface AuthState {
  user: Utilisateur | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (u: Utilisateur, token: string) => void;
  updateUser: (patch: Partial<Utilisateur>) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      setAuth: (user, token) => {
        localStorage.setItem('eyespay_token', token);
        set({ user, token, isAuthenticated: true });
      },
      updateUser: (patch) =>
        set((s) => ({ user: s.user ? { ...s.user, ...patch } : null })),
      logout: () => {
        localStorage.removeItem('eyespay_token');
        set({ user: null, token: null, isAuthenticated: false });
      },
    }),
    {
      name: 'eyespay-auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        user: s.user,
        token: s.token,
        isAuthenticated: s.isAuthenticated,
      }),
    },
  ),
);
