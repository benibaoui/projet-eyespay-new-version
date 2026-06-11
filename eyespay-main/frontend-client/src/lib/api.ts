import axios, { AxiosError } from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL || '/api';

export const api = axios.create({
  baseURL,
  timeout: 8000, // 8 secondes max — évite les blocages quand le backend est down
  headers: { 'Content-Type': 'application/json' },
});

// Injection auto du token JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('eyespay_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export interface ApiError {
  status: number;
  message: string;
  raw?: unknown;
}

api.interceptors.response.use(
  (r) => r,
  (err: AxiosError<{ message?: string | string[] }>) => {
    const status = err.response?.status ?? 0;

    // Pas de réponse du tout → serveur éteint ou réseau coupé
    if (!err.response) {
      const isTimeout = err.code === 'ECONNABORTED';
      const apiErr: ApiError = {
        status: 0,
        message: isTimeout
          ? 'Le serveur met trop de temps à répondre. Vérifie que le backend est démarré.'
          : 'Serveur inaccessible. Lance le backend (npm run start:dev) et PostgreSQL.',
      };
      return Promise.reject(apiErr);
    }

    const raw = err.response.data?.message;
    const message = Array.isArray(raw)
      ? raw.join(' • ')
      : raw || err.message || 'Erreur inconnue';

    return Promise.reject({ status, message, raw: err.response.data } as ApiError);
  },
);
