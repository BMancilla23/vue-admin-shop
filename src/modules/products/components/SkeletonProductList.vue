<template>
  <div class="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
    <div v-for="n in 8" :key="n" class="animate-pulse">
      <div class="aspect-square w-full bg-gray-200 rounded-md" />
      <div class="h-4 bg-gray-300 mt-4 w-3/4 rounded" />
      <div class="h-4 bg-gray-300 mt-2 w-1/2 rounded" />
    </div>
  </div>
</template>
