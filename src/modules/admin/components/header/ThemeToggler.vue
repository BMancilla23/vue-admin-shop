<template>
  <button
    class="relative flex items-center justify-center transition-colors bg-white border border-gray-200 rounded-full text-gray-600 hover:bg-gray-100 hover:text-gray-900 h-11 w-11"
    @click="toggleTheme"
  >
    <v-icon
      :name="isDark ? 'bi-moon' : 'bi-sun'"
      :class="isDark ? 'text-gray-700' : 'text-yellow-500'"
      class="text-lg"
    />
  </button>
</template>

<script setup lang="ts">
import { ref, watchEffect } from 'vue';

const isDark = ref(false);

const toggleTheme = () => {
  isDark.value = !isDark.value;
  document.documentElement.classList.toggle('dark', isDark.value);
};

// Si quieres inicializar según prefers-color-scheme
watchEffect(() => {
  isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.classList.toggle('dark', isDark.value);
});
</script>
