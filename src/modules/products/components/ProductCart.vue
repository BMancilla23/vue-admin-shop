<script setup lang="ts">
import type { Product } from '@/modules/products/interfaces/product.interface';
import { RouterLink } from 'vue-router';

defineProps<{ product: Product }>();
</script>

<template>
  <div class="group relative">
    <img
      :src="product.images[0]"
      :alt="product.title"
      class="aspect-square w-full rounded-md bg-gray-200 object-cover group-hover:opacity-75 lg:aspect-auto lg:h-80"
    />
    <div class="mt-4 flex justify-between">
      <div>
        <h3 class="text-sm text-gray-700">
          <RouterLink :to="`/product/${product.slug}`">
            <span aria-hidden="true" class="">
              {{ product.title }}
            </span>
          </RouterLink>
        </h3>
        <p class="mt-1 text-sm text-gray-500 capitalize">{{ product.gender }}</p>
      </div>
      <p class="text-sm font-medium text-gray-900">$35</p>
    </div>
  </div>
</template>
