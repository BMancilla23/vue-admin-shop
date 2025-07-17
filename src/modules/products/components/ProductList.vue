<script setup lang="ts">
import ProductCart from '@/modules/products/components/ProductCart.vue';
import type { Product } from '@/modules/products/interfaces/product.interface';

interface Props {
  products: Product[];
}

defineProps<Props>();
</script>

<template>
  <section class="bg-white">
    <div class="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
      <h2 class="text-2xl font-bold tracking-tight text-gray-900">Todos los productos</h2>

      <div
        v-if="products && products.length"
        class="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8"
      >
        <ProductCart v-for="product in products" :key="product.id" :product="product" />
      </div>

      <div v-else class="text-center py-10 text-gray-500">Productos no encontrados</div>
    </div>
  </section>
</template>
