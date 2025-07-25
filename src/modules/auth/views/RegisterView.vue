<template>
  <form class="space-y-6" @submit.prevent="onRegister">
    <div>
      <label for="name" class="block text-sm font-medium text-gray-900">Nombre completo</label>
      <div class="mt-2">
        <input
          v-model="myForm.name"
          ref="nameInputRef"
          type="text"
          name="name"
          id="name"
          class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 outline-gray-300 placeholder:text-gray-400 focus:outline-indigo-600 sm:text-sm"
        />
      </div>
    </div>

    <div>
      <label for="email" class="block text-sm font-medium text-gray-900">Correo electrónico</label>
      <div class="mt-2">
        <input
          type="email"
          ref="emailInputRef"
          name="email"
          id="email"
          v-model="myForm.email"
          class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 outline-gray-300 placeholder:text-gray-400 focus:outline-indigo-600 sm:text-sm"
        />
      </div>
    </div>

    <div>
      <label for="password" class="block text-sm font-medium text-gray-900">Contraseña</label>
      <div class="mt-2">
        <input
          v-model="myForm.password"
          type="password"
          name="password"
          ref="passwordInputRef"
          id="password"
          class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 outline-gray-300 placeholder:text-gray-400 focus:outline-indigo-600 sm:text-sm"
        />
      </div>
    </div>

    <div>
      <button
        type="submit"
        class="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus:outline-indigo-600"
      >
        Crear cuenta
      </button>
    </div>
  </form>

  <p class="mt-10 text-center text-sm text-gray-500">
    ¿Ya tienes cuenta?
    <RouterLink :to="{ name: 'login' }" class="font-semibold text-indigo-600 hover:text-indigo-500">
      Inicia sesión
    </RouterLink>
  </p>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/modules/auth/stores/useAuthStore';
import { reactive, ref } from 'vue';
import { RouterLink, useRouter } from 'vue-router';
import { toast } from 'vue-sonner';

const myForm = reactive({
  name: '',
  email: '',
  password: '',
});

const nameInputRef = ref<HTMLInputElement | null>(null);
const emailInputRef = ref<HTMLInputElement | null>(null);
const passwordInputRef = ref<HTMLInputElement | null>(null);

const router = useRouter();

const onRegister = async () => {
  if (myForm.name === '') {
    nameInputRef.value?.focus();
    return;
  }

  if (myForm.email === '' || !myForm.email.includes('@')) {
    emailInputRef.value?.focus();
    return;
  }

  if (myForm.password === '') {
    passwordInputRef.value?.focus();
    return;
  }

  const authStore = useAuthStore();

  const { success, message } = await authStore.register({
    fullName: myForm.name,
    email: myForm.email,
    password: myForm.password,
  });

  if (success) {
    toast.success(message || 'Cuenta creada exitosamente');
    router.replace({ name: 'home' });
    return;
  }

  if (!success) {
    toast.error(message || 'Error al crear la cuenta. Inténtalo de nuevo.');
  }
};
</script>
