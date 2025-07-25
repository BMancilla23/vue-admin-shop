import { authGuard } from '@/modules/auth/guards';
import ShopLayout from '@/modules/shop/layouts/ShopLayout.vue';
import type { RouteRecordRaw } from 'vue-router';

export const shopRoutes: RouteRecordRaw = {
  path: '/',
  name: 'shoplayout',
  component: ShopLayout,
  // meta: { requiresAuth: true },
  beforeEnter: authGuard,
  redirect: { name: 'home' },
  children: [
    {
      path: '',
      name: 'home',
      component: () => import('@/modules/shop/views/HomeView.vue'),
    },
  ],
};
