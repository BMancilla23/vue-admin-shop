<script setup lang="ts"></script>

<template>
  <RouterLink :to="{ name: 'adminlayout' }" class="flex items-center gap-2 py-4 lg:hidden">
    <v-icon name="bi-shop" class="w-8 h-8" />
    <span class="text-xl font-semibold">Admin Shop</span>
  </RouterLink>
</template>
