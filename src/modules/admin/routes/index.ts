import { adminGuard, authGuard } from '@/modules/auth/guards';
import type { RouteRecordRaw } from 'vue-router';

export const adminRoutes: RouteRecordRaw = {
  path: '/admin',
  name: 'adminlayout',
  component: () => import('@/modules/admin/layouts/AdminLayout.vue'),
  beforeEnter: [authGuard, adminGuard],
  children: [],
};
