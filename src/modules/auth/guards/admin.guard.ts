import { useAuthStore } from '@/modules/auth/stores/useAuthStore';
import type { NavigationGuardNext, RouteLocationNormalized } from 'vue-router';

export const adminGuard = async (
  to: RouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext,
) => {
  const authStore = useAuthStore();

  if (authStore.isChecking) await authStore.checkAuthStatus();

  if (!authStore.isAdmin) {
    return next({ name: 'home' });
  }

  next();
};
