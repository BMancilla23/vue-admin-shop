<script setup lang="ts">
import { provideSidebar } from '@/modules/admin/composables/useSidebar';
import { RouterView } from 'vue-router';

provideSidebar(); // Contexto para  el layout admin
</script>

<template>
  <RouterView />
</template>
