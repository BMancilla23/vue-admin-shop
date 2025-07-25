<script setup lang="ts">
import { useAuthStore } from '@/modules/auth/stores/useAuthStore';
import { VueQueryDevtools } from '@tanstack/vue-query-devtools';
import { RouterView } from 'vue-router';
import { Toaster } from 'vue-sonner';

const authStore = useAuthStore();

/* const router = useRouter();
const route = useRoute() */
/*
// Aquí es donde controlamos el flujo de navegación y validación de autenticación
authStore.$subscribe(
  (_, state) => {
    console.log('Auth status changed:', state.authStatus);

    // Si el estado es "Checking", llamamos al backend para validar el token
    if (state.authStatus === AuthStatus.Checking) {
      authStore.checkAuthStatus();
      return;
    }

    // Si el usuario ya está logueado y navega a /auth (login/register), lo sacamos
    if (route.path.includes('/auth') && state.authStatus === AuthStatus.Authenticated) {
      router.replace({ name: 'home' });
    }
  },
  {
    immediate: true, // ejecuta el callback inmediatamente al montar
  },
); */
</script>

<template>
  <FullScreenLoader v-if="authStore.isChecking" />
  <RouterView v-else />
  <Toaster position="top-right" theme="light" richColors />
  <VueQueryDevtools />
</template>
