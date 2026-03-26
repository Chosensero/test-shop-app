import api from './api';
import { User } from '@/types';

export const authService = {
  async login(payload: Record<string, string>): Promise<User> {
    const { data } = await api.post<User>('/auth/login', payload);
    return data;
  },

  async getCurrentUser(): Promise<User> {
    const { data } = await api.get<User>('/auth/me');
    return data;
  },
};
