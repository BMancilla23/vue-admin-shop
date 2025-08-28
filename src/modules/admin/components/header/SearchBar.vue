<template>
  <div class="hidden lg:block">
    <form>
      <div class="relative">
        <!-- Icono de búsqueda -->
        <button class="absolute -translate-y-1/2 left-4 top-1/2">
          <v-icon name="bi-search" class="text-gray-500 size-6" />
        </button>

        <!-- Input de búsqueda -->
        <input
          type="text"
          placeholder="Search or type command..."
          class="h-11 w-full rounded-lg border border-gray-200 bg-transparent py-2.5 pl-12 pr-14 text-sm text-gray-800 shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 xl:w-[430px]"
        />

        <!-- Botón de atajo de teclado -->
        <button
          class="absolute right-2.5 top-1/2 inline-flex -translate-y-1/2 items-center gap-0.5 rounded-lg border border-gray-200 bg-gray-50 px-[7px] py-[4.5px] text-xs -tracking-[0.2px] text-gray-500"
        >
          <span> ⌘ </span>
          <span> K </span>
        </button>
      </div>
    </form>
  </div>
</template>
