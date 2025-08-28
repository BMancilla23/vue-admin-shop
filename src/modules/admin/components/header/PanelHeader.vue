<script setup lang="ts">
import BrandLogo from '@/modules/admin/components/BrandLogo.vue';
import NotificationMenu from '@/modules/admin/components/header/NotificationMenu.vue';
import SearchBar from '@/modules/admin/components/header/SearchBar.vue';
import ThemeToggler from '@/modules/admin/components/header/ThemeToggler.vue';
import UserMenu from '@/modules/admin/components/header/UserMenu.vue';
import { useSidebar } from '@/modules/admin/composables/useSidebar';
import { useAuthStore } from '@/modules/auth/stores/useAuthStore';
import { ref } from 'vue';

const { toggleSidebar, toggleMobileSidebar, isMobileOpen } = useSidebar();
const authStore = useAuthStore();

// Estado del menú rápido (tres puntos)
const showQuickMenu = ref(false);
const toggleQuickMenu = () => (showQuickMenu.value = !showQuickMenu.value);

// Maneja toggle del sidebar según tamaño de pantalla
const toggleSidebarResponsive = () => {
  const isDesktop = window.matchMedia('(min-width: 1024px)').matches;

  if (isDesktop) {
    toggleSidebar();
  } else {
    toggleMobileSidebar();
  }
};
</script>

<template>
  <header class="sticky top-0 flex w-full bg-white border-gray-200 z-50 lg:border-b">
    <div class="flex flex-col items-center justify-between grow lg:flex-row">
      <!-- Botón hamburguesa + logo -->
      <div
        class="flex items-center justify-between w-full gap-2 px-3 py-0 border-b border-gray-200 sm:gap-4 lg:justify-normal lg:border-b-0 lg:px-6 lg:py-4"
      >
        <button
          @click="toggleSidebarResponsive"
          class="flex items-center justify-center w-10 h-10 text-gray-400 border-gray-200 rounded-lg z-50"
        >
          <v-icon v-if="isMobileOpen" name="io-close-outline" class="size-8"></v-icon>
          <v-icon v-else name="fa-bars" class="size-6"></v-icon>
        </button>

        <!-- Search -->
        <SearchBar />

        <!-- Logo -->
        <BrandLogo showText mobileOnly />

        <!-- Botón tres puntos (solo móvil) -->
        <button
          @click="toggleQuickMenu"
          class="flex items-center justify-center size-3 text-gray-700 rounded-lg z-50 hover:bg-gray-100 lg:hidden"
        >
          <v-icon name="fa-ellipsis-h" />
        </button>
      </div>

      <!-- Menú rápido en móvil -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div
          v-if="showQuickMenu"
          class="flex w-full items-center justify-between gap-4 px-5 py-4 shadow-theme-md lg:hidden"
        >
          <div class="flex items-center gap-2 2xsm:gap-3">
            <ThemeToggler />
            <NotificationMenu />
          </div>
          <UserMenu :username="authStore.username" />
        </div>
      </Transition>

      <!-- Menú fijo en escritorio -->
      <div class="hidden w-full items-center justify-end gap-4 px-6 lg:flex lg:shadow-none">
        <div class="flex items-center gap-2 2xsm:gap-3">
          <ThemeToggler />
          <NotificationMenu />
        </div>
        <UserMenu :username="authStore.username" />
      </div>
    </div>
  </header>
</template>
