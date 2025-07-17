import { tesloApi } from '@/api/tesloApi';
import { getProductImageAction } from '@/modules/products/actions/get-product-image.action';
import type { Product } from '@/modules/products/interfaces/product.interface';

export const getProductsAction = async (page: number = 1, limit: number = 10) => {
  try {
    const { data } = await tesloApi.get<Product[]>(
      `/products?limit=${limit}&offset=${page * limit}`,
    );

    // console.log('Fetched products:', data);

    return data.map((product) => ({
      ...product,
      images: product.images.map(getProductImageAction),
    }));
  } catch (error) {
    console.error(error);
    throw new Error('Failed to fetch products');
  }
};
