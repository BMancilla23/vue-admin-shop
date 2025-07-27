<script setup lang="ts">
import ProductCart from '@/modules/products/components/ProductCart.vue';
import type { Product } from '@/modules/products/interfaces/product.interface';

interface Props {
  products: Product[];
}

defineProps<Props>();
</script>

<template>
  <!-- v-if="products && products.length" -->
  <div class="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
    <ProductCart v-for="product in products" :key="product.id" :product="product" />
  </div>

  <!-- <div v-else class="text-center py-10 text-gray-500">Productos no encontrados</div> -->
</template>
