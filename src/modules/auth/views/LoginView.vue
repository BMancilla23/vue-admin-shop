<template>
  <form class="space-y-6" @submit.prevent="onLogin">
    <div>
      <label for="email" class="block text-sm/6 font-medium text-gray-900">Email address</label>
      <div class="mt-2">
        <input
          ref="emailInputRef"
          v-model="myForm.email"
          type="email"
          name="email"
          id="email"
          autocomplete="email"
          class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
        />
      </div>
    </div>

    <div>
      <div class="flex items-center justify-between">
        <label for="password" class="block text-sm/6 font-medium text-gray-900">Password</label>
        <div class="text-sm">
          <a href="#" class="font-semibold text-indigo-600 hover:text-indigo-500"
            >Forgot password?</a
          >
        </div>
      </div>
      <div class="mt-2">
        <input
          ref="passwordInputRef"
          v-model="myForm.password"
          type="password"
          name="password"
          id="password"
          autocomplete="current-password"
          class="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
        />
      </div>

      <div class="mt-2 flex items-center">
        <input
          v-model="myForm.rememberMe"
          id="remember-me"
          name="remember-me"
          type="checkbox"
          class="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"
        />
        <label for="remember-me" class="ml-2 block text-sm/6 text-gray-900"> Remember me </label>
      </div>
    </div>

    <div>
      <button
        type="submit"
        class="flex w-full justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      >
        Sign in
      </button>
    </div>
  </form>

  <p class="mt-10 text-center text-sm text-gray-500">
    ¿No tienes cuenta?
    <RouterLink
      :to="{ name: 'register' }"
      class="font-semibold text-indigo-600 hover:text-indigo-500"
    >
      Crear cuenta
    </RouterLink>
  </p>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/modules/auth/stores/useAuthStore';
import { reactive, ref, watchEffect } from 'vue';
import { useRouter } from 'vue-router';
// import { useRouter } from 'vue-router';
import { toast } from 'vue-sonner';

const router = useRouter();

const emailInputRef = ref<HTMLInputElement | null>(null);

const passwordInputRef = ref<HTMLInputElement | null>(null);

const myForm = reactive({
  email: '',
  password: '',
  rememberMe: false,
});

const onLogin = async () => {
  // console.log('Login attempt with:', myForm);

  if (myForm.email === '') {
    return emailInputRef.value?.focus();
  }

  if (myForm.password === '') {
    return passwordInputRef.value?.focus();
  }

  if (myForm.rememberMe) {
    localStorage.setItem('email', myForm.email);
  } else {
    localStorage.removeItem('email');
  }

  const authStore = useAuthStore();

  const success = await authStore.login(myForm.email, myForm.password);

  // console.log({ success });

  if (success) {
    router.replace({ name: 'home' });
    return;
  }

  /*   if (!success) { */
  toast.error(
    'Credenciales incorrectas. Por favor, inténtalo de nuevo.' /* , {
      position: 'top-center',
    } */,
  );
  /*   } */
};

watchEffect(() => {
  const emailFromStorage = localStorage.getItem('email');
  if (emailFromStorage) {
    myForm.email = emailFromStorage;
    myForm.rememberMe = true;
  }
});
</script>
