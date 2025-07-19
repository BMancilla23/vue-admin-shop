<script setup lang="ts">
import { RouterView } from 'vue-router';
import { VueQueryDevtools } from '@tanstack/vue-query-devtools';
import { Toaster } from 'vue-sonner';
</script>

<template>
  <RouterView />
  <Toaster position="top-right" theme="light" richColors />
  <VueQueryDevtools />
</template>
