import type { User } from '@/modules/auth/interfaces/user.interface';

export interface Product {
  id: string;
  title: string;
  slug: string;
  sizes: string[];
  gender: string;
  tags: string[];
  user: User;
  images: string[];
}
