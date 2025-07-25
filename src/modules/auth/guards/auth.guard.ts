import { useAuthStore } from '@/modules/auth/stores/useAuthStore';
import type { NavigationGuardNext, RouteLocationNormalized } from 'vue-router';

export const authGuard = async (
  to: RouteLocationNormalized,
  from: RouteLocationNormalized,
  next: NavigationGuardNext,
) => {
  const authStore = useAuthStore();

  if (authStore.isChecking) {
    await authStore.checkAuthStatus();
  }

  // const isAuthenticated = authStore.authStatus === AuthStatus.Authenticated;

  /* if (to.meta.requiresAuth && authStore.isUnauthenticated) {
    return { name: 'login' };
  }

  return true; */

  if (authStore.isUnauthenticated) next({ name: 'login' });
  else next();
};
