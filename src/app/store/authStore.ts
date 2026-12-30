import { create } from 'zustand';
import { authService, type GoogleLoginInput } from '@/services/auth.service';
import { tokenStorage } from '@/lib/token-storage';
import { setAuthHeader } from '@/api/client';
import { queryClient } from '@/app/query-client';
import { qk } from '@/constants/query-keys';
import type { User, UserRole } from '@/types/user';

type AuthStatus = 'idle' | 'bootstrapping' | 'ready';

interface AuthState {
  status: AuthStatus;
  user: User | null;
  role: UserRole | null;
  login: (identifier: string, password: string) => Promise<void>;
  loginWithGoogle: (input: GoogleLoginInput) => Promise<void>;
  logout: () => Promise<void>;
  bootstrap: () => Promise<void>;
  setUser: (user: User | null) => void;
}

/** Per-account data without a user id in its key must not carry over to the next login. */
function clearUserQueries() {
  queryClient.removeQueries({ queryKey: qk.profileScope });
  queryClient.removeQueries({ queryKey: qk.mentorVerification });
  queryClient.removeQueries({ queryKey: ['google-calendar'] });
}

export const useAuthStore = create<AuthState>((set) => ({
  status: 'bootstrapping',
  user: null,
  role: null,

  setUser: (user) => {
    set({ user, role: user?.role ?? null });
  },

  bootstrap: async () => {
    set({ status: 'bootstrapping' });
    const access = tokenStorage.getAccessToken();
    if (!access) {
      set({ status: 'ready', user: null, role: null });
      return;
    }
    setAuthHeader(access);
    try {
      const { user } = await authService.me();
      set({ user, role: user.role, status: 'ready' });
    } catch {
      clearUserQueries();
      tokenStorage.clear();
      setAuthHeader(null);
      set({ user: null, role: null, status: 'ready' });
    }
  },

  login: async (login_identifier, password) => {
    const { tokens, user } = await authService.login({ login_identifier, password });
    if (!tokens?.access_token) throw new Error('Doğrulanmamış hesap veya eksik oturum.');
    clearUserQueries();
    tokenStorage.setTokens(tokens.access_token, tokens.refresh_token ?? '');
    setAuthHeader(tokens.access_token);
    set({ user, role: user.role, status: 'ready' });
  },

  loginWithGoogle: async (input) => {
    const { tokens, user } = await authService.loginWithGoogle(input);
    if (!tokens?.access_token) throw new Error('Missing session');
    clearUserQueries();
    tokenStorage.setTokens(tokens.access_token, tokens.refresh_token ?? '');
    setAuthHeader(tokens.access_token);
    set({ user, role: user.role, status: 'ready' });
  },

  logout: async () => {
    await authService.logout();
    clearUserQueries();
    set({ user: null, role: null, status: 'ready' });
  },
}));

if (typeof window !== 'undefined') {
  window.addEventListener('mentora:auth-expired', () => {
    void useAuthStore.getState().logout();
    if (!window.location.pathname.startsWith('/login')) {
      window.location.assign('/login');
    }
  });
}

export function roleHomePath(role: UserRole | null): string {
  switch (role) {
    case 'parent':
      return '/parent/dashboard';
    case 'student':
      return '/student/dashboard';
    case 'mentor':
      return '/mentor/dashboard';
    case 'admin':
      return '/admin';
    default:
      return '/login';
  }
}
