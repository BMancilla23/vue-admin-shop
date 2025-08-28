import type { User } from '@/modules/auth/interfaces/user.interface';

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  slug: string;
  stock: number;
  sizes: string[];
  gender: string;
  tags: string[];
  user: User;
  images: string[];
}
