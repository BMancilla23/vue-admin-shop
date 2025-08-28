<script setup lang="ts">
import { formatCurrency } from '@/helpers/formatCurrency';
import { useScroll } from '@/modules/admin/composables/useScroll';
import ButtonPaginations from '@/modules/common/components/ButtonPaginations.vue';
import UiButton from '@/modules/common/components/ui/UiButton.vue';
import { usePaginatedProducts } from '@/modules/products/composables/usePaginatedProducts';
import { RouterLink } from 'vue-router';
/* import { getProductsAction } from '@/modules/products/actions';
import { useQuery, useQueryClient } from '@tanstack/vue-query';
import { computed, watchEffect } from 'vue';

const queryClient = useQueryClient(); */

// const { page, nextPage, prevPage } = usePagination();
const { products, hasProducts, hasMoreProducts, isFirstPage, page, nextPage, prevPage } =
  usePaginatedProducts();
const { scrollToTop } = useScroll();

// console.log(formatCurrency(40));

// const page = computed(() => Number(route.query.page ?? 1));

// console.log({ page });

/* const queryKey = computed(() => ['products', page.value]);

const { data: products } = useQuery({
  queryKey,
  queryFn: () => getProductsAction(page.value),
  placeholderData: () => [], // Devuelve [] mientras carga por primera vez
  staleTime: 1000 * 60, // 1 minuto de frescura, útil para paginación
}); */

// Prefetch next page
/* watchEffect(() => {
  if (products.value && products.value?.length >= 10) {
    const nextPageNumber = page.value + 1;
    queryClient.prefetchQuery({
      queryKey: ['products', nextPageNumber],
      queryFn: () => getProductsAction(nextPageNumber),
    });
  }
}); */

// Handlers for UI
/* const nextPage = () => {
  const nextPageNumber = page.value + 1;
  router.replace({ query: { ...route.query, page: nextPageNumber } });
};

const prevPage = () => {
  if (page.value > 1) {
    const prevPageNumber = page.value - 1;
    router.replace({ query: { ...route.query, page: prevPageNumber } });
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
</script>

<template>
  <div class="bg-white py-2">
    <h1 class="text-3xl">Productos</h1>

    <!-- Botón Agregar -->
    <div class="flex w-full justify-end">
      <RouterLink :to="{ name: 'admin-product-new' }">
        <UiButton>
          <template #icon-left>
            <v-icon name="fa-plus" class="mr-2" />
          </template>
          Agregar producto
        </UiButton>
      </RouterLink>
    </div>
  </div>

  <!-- Table List  -->

  <div class="relative overflow-x-auto shadow-md sm:rounded-lg">
    <table class="w-full text-sm text-left rtl:text-right text-gray-500">
      <thead class="text-xs text-gray-700 uppercase bg-gray-50">
        <tr>
          <th scope="col" class="px-6 py-3">Imagen</th>
          <th scope="col" class="px-6 py-3">Titulo</th>
          <th scope="col" class="px-6 py-3">Precio</th>
          <th scope="col" class="px-6 py-3">Tallas</th>
          <th scope="col" class="px-6 py-3">Action</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(product, index) in products"
          :key="product.id"
          class="group cursor-pointer odd:bg-white even:bg-gray-50 border-b border-gray-200 hover:bg-gray-100 transition-colors"
          :class="{
            'bg-gray-100': index % 2 === 0,
          }"
        >
          <RouterLink :to="{ name: 'admin-product', params: { id: product.id } }" class="contents">
            <th scope="row" class="px-6 py-4 font-medium w-[100px] text-gray-900 whitespace-nowrap">
              <img :src="product.images[0]" :alt="product.title" />
            </th>
            <td class="px-6 py-4 align-middle">{{ product.title }}</td>
            <td class="px-6 py-4 align-middle">{{ formatCurrency(product.price) }}</td>
            <td class="px-6 py-4 align-middle">{{ product.sizes.join(',') }}</td>
            <td class="px-6 py-4 align-middle">
              <a href="#" class="font-medium text-blue-600 hover:underline">Edit</a>
            </td>
          </RouterLink>
        </tr>
        <!--   <tr class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 border-b border-gray-200">
          <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
            Microsoft Surface Pro
          </th>
          <td class="px-6 py-4">White</td>
          <td class="px-6 py-4">Laptop PC</td>
          <td class="px-6 py-4">$1999</td>
          <td class="px-6 py-4">
            <a href="#" class="font-medium text-blue-600 hover:underline">Edit</a>
          </td>
        </tr>
        <tr class="odd:bg-white even:bg-gray-50 border-b border-gray-200">
          <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
            Magic Mouse 2
          </th>
          <td class="px-6 py-4">Black</td>
          <td class="px-6 py-4">Accessories</td>
          <td class="px-6 py-4">$99</td>
          <td class="px-6 py-4">
            <a href="#" class="font-medium text-blue-600 hover:underline">Edit</a>
          </td>
        </tr>
        <tr class="odd:bg-white even:bg-gray-50 border-gray-200">
          <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
            Google Pixel Phone
          </th>
          <td class="px-6 py-4">Gray</td>
          <td class="px-6 py-4">Phone</td>
          <td class="px-6 py-4">$799</td>
          <td class="px-6 py-4">
            <a href="#" class="font-medium text-blue-600 hover:underline">Edit</a>
          </td>
        </tr>
        <tr>
          <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap">
            Apple Watch 5
          </th>
          <td class="px-6 py-4">Red</td>
          <td class="px-6 py-4">Wearables</td>
          <td class="px-6 py-4">$999</td>
          <td class="px-6 py-4">
            <a href="#" class="font-medium text-blue-600 hover:underline">Edit</a>
          </td>
        </tr> -->
      </tbody>
    </table>
  </div>

  <div class="my-6">
    <ButtonPaginations
      v-if="hasProducts"
      :has-more-data="hasMoreProducts"
      :is-first-page="isFirstPage"
      :page="page"
      @next="handleNext()"
      @prev="handlePrev()"
    />
  </div>
</template>

<style></style>
