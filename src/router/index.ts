import { adminRoutes } from '@/modules/admin/routes';
import { authRoutes } from '@/modules/auth/routes';
import { shopRoutes } from '@/modules/shop/routes';
import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [shopRoutes, authRoutes, adminRoutes],
});

/* router.beforeEach(async (to: RouteLocationNormalized) => {
  const guards = [useAuthGuard, useGuestGuard];

  for (const guard of guards) {
    const result = await guard(to);
    if (result !== true) return result;
  }

  return true;
}); */

export default router;
