<script setup lang="ts">
defineProps<{
  collapsed?: boolean;
  mobileOnly?: boolean;
  showText?: boolean;
}>();
</script>

<template>
  <RouterLink
    :to="{ name: 'adminlayout' }"
    :class="['flex items-center gap-2 py-4 transition-all', mobileOnly ? 'lg:hidden' : 'lg:flex']"
  >
    <v-icon name="bi-shop" class="w-8 h-8" />
    <span v-if="showText && !collapsed" class="text-xl font-semibold">Admin Shop</span>
  </RouterLink>
</template>
