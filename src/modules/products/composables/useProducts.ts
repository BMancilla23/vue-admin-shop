import { getProductsAction } from '@/modules/products/actions';
import { useQuery, useQueryClient } from '@tanstack/vue-query';
import type { ComputedRef, Ref } from 'vue';
import { computed, watchEffect } from 'vue';

export const useProducts = (page: Ref<number> | ComputedRef<number>) => {
  const queryClient = useQueryClient();

  const queryKey = computed(() => ['products', page.value]);

  const {
    data: _products,
    isLoading,
    isFetching,
  } = useQuery({
    queryKey,
    queryFn: async () => {
      console.log('Fetching products for page:', page.value);
      const res = await getProductsAction(page.value);
      console.log('Fetched products:', res);
      return res;
    },
    placeholderData: () => [],
    staleTime: 1000 * 60, // 1 min
  });

  // Prefetch de la siguiente página
  watchEffect(() => {
    console.log('Products reactive:', _products.value);
    if (_products.value && _products.value.length >= 10) {
      const nextPageNumber = page.value + 1;
      queryClient.prefetchQuery({
        queryKey: ['products', nextPageNumber],
        queryFn: () => getProductsAction(nextPageNumber),
      });
    }
  });

  /*
   *Este es el `computed` que encapsula el fallback a []
   */

  const products = computed(() => _products?.value ?? []);

  const hasProducts = computed(() => products.value.length > 0);

  const hasMoreProducts = computed(() => products.value.length >= 10);

  return {
    _products, // Raw (puede ser undefined)
    products, // Safe para usar templates
    isLoading,
    isFetching,
    hasProducts,
    hasMoreProducts,
  };
};
