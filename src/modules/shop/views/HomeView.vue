<script setup lang="ts">
import { useScroll } from '@/modules/admin/composables/useScroll';
import ButtonPaginations from '@/modules/common/components/ButtonPaginations.vue';
import ProductList from '@/modules/products/components/ProductList.vue';
import SkeletonProductList from '@/modules/products/components/SkeletonProductList.vue';
import { usePaginatedProducts } from '@/modules/products/composables/usePaginatedProducts';

/**
 * Navegación y manejo de parámetros en la URL
 */
// import { useRoute, useRouter } from 'vue-router';

/* const route = useRoute();
const router = useRouter(); */
/* const queryClient = useQueryClient(); */

// const { page, nextPage, prevPage } = usePagination();
const { products, isLoading, isFirstPage, page, nextPage, prevPage, hasProducts, hasMoreProducts } =
  usePaginatedProducts();
const { scrollToTop } = useScroll();

/**
 * Computed que obtiene el valor de `page` desde la URL (query param),
 * si no hay `page`, se usa 1 como valor por defecto.
 */
// Computado reactivo que lee el parámetro de la URL
// const page = computed(() => Number(route.query.page ?? 1));

// console.log({ page });

/**
 * Clave única para el caché de la consulta. Cambia automáticamente
 * cuando cambia el valor de `page`.
 */
// const queryKey = computed(() => ['products', page.value]);

/**
 * Consulta asincrónica de productos basada en la página actual.
 *
 * - `queryKey`: para identificar el resultado en caché.
 * - `queryFn`: función que obtiene los datos.
 * - `placeholderData`: evita el estado "undefined" devolviendo algo temporal (en este caso, array vacío).
 * - `staleTime`: tiempo (ms) durante el cual los datos se consideran frescos (no se vuelve a consultar).
 */
// Consulta productos
/* const { data: products } = useQuery({
  queryKey,
  queryFn: () => getProductsAction(page.value),
  placeholderData: () => [], // Devuelve [] mientras carga por primera vez
  staleTime: 1000 * 60, // 1 minuto de frescura, útil para paginación
}); */

/**
 * Prefetch: cuando se cargan los productos de una página,
 * automáticamente se precarga (en segundo plano) la siguiente página.
 *
 * Esto mejora la experiencia al navegar, ya que la siguiente
 * página ya estará en caché y se mostrará casi instantáneamente.
 */
// Prefetch de la siguiente página cuando se carga la actual
/* watchEffect(() => {
  if (products.value && products.value?.length >= 10) {
    const nextPageNumber = page.value + 1;
    queryClient.prefetchQuery({
      queryKey: ['products', nextPageNumber],
      queryFn: () => getProductsAction(nextPageNumber),
    });
  }
}); */

/**
 * Scroll suave al inicio de la página.
 * Se ejecuta después de cambiar de página para mejorar UX.
 */
// Métodos de navegación
/* const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}; */

/**
 * Avanza a la siguiente página.
 *
 * Se usa `router.replace()` con spread `...route.query` para
 * mantener otros posibles parámetros de búsqueda en la URL,
 * evitando que se borren al navegar.
 *
 * Al usar `replace()` en vez de `push()`, evitamos llenar el historial.
 * El usuario no crea un "nuevo paso" de navegación, sino que actualiza el actual.
 */
// Métodos para cambiar de página
/* const nextPage = () => {
  const nextPageNumber = page.value + 1;
  router.replace({ query: { ...route.query, page: nextPageNumber } });
  scrollToTop();
}; */

/**
 * Retrocede a la página anterior si no estamos ya en la primera.
 */
/* const prevPage = () => {
  if (page.value > 1) {
    const prevPageNumber = page.value - 1;
    router.replace({ query: { ...route.query, page: prevPageNumber } });
    scrollToTop();
  }
}; */

const handleNext = () => {
  nextPage();
  scrollToTop();
};

const handlePrev = () => {
  prevPage();
  scrollToTop();
};

// const hasMoreData = computed(() => productsList.value.length >= 10);
</script>

<template>
  <section class="bg-white">
    <div class="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
      <h2 class="text-2xl font-bold tracking-tight text-gray-900">Todos los productos</h2>

      <!-- Control de estado de carga -->

      <ProductList v-if="!isLoading" :products="products" />
      <SkeletonProductList v-else />
      <ButtonPaginations
        v-if="hasProducts"
        :has-more-data="hasMoreProducts"
        :is-first-page="isFirstPage"
        :page="page"
        @next="handleNext()"
        @prev="handlePrev()"
      />
    </div>
  </section>
</template>
