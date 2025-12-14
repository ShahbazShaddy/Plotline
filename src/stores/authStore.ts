import { create } from 'zustand';
import type { AuthUser, SubscriptionTier } from '../types';

interface AuthState {
  user: AuthUser | null;
  subscription: SubscriptionTier | null;
  loading: boolean;
  login: (user: AuthUser) => void;
  logout: () => void;
  setLoading: (loading: boolean) => void;
  setSubscription: (subscription: SubscriptionTier) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  subscription: null,
  loading: true,
  login: (user) => set({ user, loading: false }),
  logout: () => set({ user: null, subscription: null, loading: false }),
  setLoading: (loading) => set({ loading }),
  setSubscription: (subscription) => set({ subscription }),
}));
