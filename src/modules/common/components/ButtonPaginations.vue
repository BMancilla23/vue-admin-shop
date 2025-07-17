<script setup lang="ts">
interface Props {
  page?: number;
  isFirstPage?: boolean;
  hasMoreData?: boolean;
}

const emit = defineEmits<{
  (e: 'prev'): void;
  (e: 'next'): void;
}>();

withDefaults(defineProps<Props>(), {
  page: 1,
});
</script>

<template>
  <div class="flex w-full items-center justify-center mb-4">
    <!-- Previous Button -->
    <button
      :disabled="isFirstPage"
      @click="emit('prev')"
      class="flex items-center justify-center px-4 h-10 text-base font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400"
    >
      <v-icon name="fa-angle-left" />
      Anterior
    </button>

    <!-- Next Button -->
    <button
      :disabled="!hasMoreData"
      @click="emit('next')"
      class="flex items-center justify-center px-4 h-10 ms-3 text-base font-medium text-gray-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400"
    >
      Siguiente
      <v-icon name="fa-angle-right" />
    </button>
  </div>
</template>
