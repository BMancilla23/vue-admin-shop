import { adminGuard, authGuard } from '@/modules/auth/guards';
import type { RouteRecordRaw } from 'vue-router';

export const adminRoutes: RouteRecordRaw = {
  path: '/admin',
  redirect: { name: 'overview' },
  component: () => import('@/modules/admin/layouts/SidebarProvider.vue'),
  beforeEnter: [authGuard, adminGuard],
  children: [
    {
      path: '',
      name: 'adminlayout',
      component: () => import('@/modules/admin/layouts/AdminLayout.vue'),
      children: [
        {
          path: '',
          name: 'admin-overview',
          component: () => import('@/modules/admin/views/DashboardView.vue'),
        },
        {
          path: 'products',
          name: 'admin-products',
          component: () => import('@/modules/admin/views/ProductsView.vue'),
        },
        {
          path: 'products/:id',
          name: 'admin-product',
          component: () => import('@/modules/admin/views/ProductView.vue'),
          props: true,
        },
        {
          path: 'products/create',
          name: 'admin-product-new',
          component: () => import('@/modules/admin/views/ProductCreate.vue'),
        },
      ],
    },
  ],
};
