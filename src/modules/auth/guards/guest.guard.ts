import { useAuthStore } from '@/modules/auth/stores/useAuthStore';
import type { NavigationGuardNext, RouteLocationNormalized } from 'vue-router';

export const guestGuard = async (
  to: RouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext,
) => {
  const authStore = useAuthStore();

  if (authStore.isChecking) {
    await authStore.checkAuthStatus();
  }

  if (authStore.isAuthenticated) next({ name: 'home' });
  else next();
};
