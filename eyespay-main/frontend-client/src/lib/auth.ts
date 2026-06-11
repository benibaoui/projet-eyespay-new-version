import { api } from './api';
import type {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
} from '@/types';

export const authApi = {
  register: (payload: RegisterPayload) =>
    api.post<AuthResponse>('/auth/register', payload).then((r) => r.data),

  login: (payload: LoginPayload) =>
    api.post<AuthResponse>('/auth/login', payload).then((r) => r.data),
};
