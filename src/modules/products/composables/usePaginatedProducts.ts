import { usePagination } from '@/modules/common/composables/usePagination';
import { useProducts } from '@/modules/products/composables/useProducts';

export const usePaginatedProducts = () => {
  const { page, isFirstPage, nextPage, prevPage, goToPage } = usePagination();
  const { _products, products, hasProducts, hasMoreProducts, isLoading, isFetching } =
    useProducts(page);

  return {
    // Data
    _products,
    products,
    hasProducts,
    hasMoreProducts,
    isLoading,
    isFetching,
    page,
    isFirstPage,
    // Actions
    nextPage,
    prevPage,
    goToPage,
  };
};
