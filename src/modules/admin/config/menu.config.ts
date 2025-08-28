import { icon } from '@/modules/admin/helpers/icon.helper';

type MenuItem = {
  name: string;
  path: string;
  icon?: ReturnType<typeof icon>;
  subItems?: MenuItem[];
};

type MenuGroup = {
  title: string;
  items: MenuItem[];
};

// Array tipado correctamente
export const menuGroups: MenuGroup[] = [
  {
    title: 'Menu',
    items: [
      {
        name: 'Overview',
        icon: icon('bi-grid'),
        path: '/admin',
      },
      {
        name: 'Products',
        icon: icon('bi-box'),
        path: '/admin/products',
        /*  subItems: [
          {
            path: '/admin/products/list',
            name: 'List',
          },
          {
            path: '/admin/products/create',
            name: 'create',
          },
        ], */
      },
    ],
  },
];
