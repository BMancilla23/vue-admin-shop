import { checkAuthAction, loginAction, registerAction } from '@/modules/auth/actions';
import { AuthStatus, UserRole, type User } from '@/modules/auth/interfaces';
import { useLocalStorage } from '@vueuse/core';
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

export const useAuthStore = defineStore('auth', () => {
  const authStatus = ref<AuthStatus>(AuthStatus.Checking);
  const user = ref<User | undefined>(undefined);
  // const token = ref<string | null>(null);
  // const token = ref<string | null>(localStorage.getItem('authToken') || null);
  const token = useLocalStorage<string | null>('authToken', null);

  // Getters
  const isAuthenticated = computed(() => authStatus.value === AuthStatus.Authenticated);
  const isUnauthenticated = computed(() => authStatus.value === AuthStatus.Unauthenticated);
  const isChecking = computed(() => authStatus.value === AuthStatus.Checking);

  const username = computed(() => user.value?.fullName);

  const isAdmin = computed(() => user.value?.role === UserRole.Admin);

  // Actions
  const login = async (email: string, password: string) => {
    try {
      const loginResp = await loginAction({ email, password });

      if (!loginResp.success) {
        logout();
        return false;
      }

      user.value = loginResp.user;
      token.value = loginResp.token;
      authStatus.value = AuthStatus.Authenticated;

      return true;
    } catch (error) {
      console.error('Login action failed:', error);
      return logout();
    }
  };

  const register = async (formData: { fullName: string; email: string; password: string }) => {
    try {
      const registerResp = await registerAction(formData);

      if (!registerResp.success) {
        logout();
        return {
          success: false,
          message: registerResp.message,
        };
      }
      // Save token to local storage
      user.value = registerResp.user;
      token.value = registerResp.token;
      authStatus.value = AuthStatus.Authenticated;

      return {
        success: true,
        message: 'Registration successful',
      };
    } catch (error) {
      console.error('Register action failed:', error);
      return {
        success: false,
        message: 'An unexpected error occurred during registration. Please try again later.',
      };
    }
  };

  const logout = () => {
    // Limpia toda la sesión del usuario
    user.value = undefined;
    token.value = null;
    authStatus.value = AuthStatus.Unauthenticated;
    return false;
  };

  const checkAuthStatus = async () => {
    try {
      // Simular carga de 2 segundos
      // await new Promise((resolve) => setTimeout(resolve, 2000));

      const checkAuthResp = await checkAuthAction();

      if (!checkAuthResp.success) {
        logout(); // Token inválido, sesión expirada, etc
        return false;
      }

      // Si  esta OK, actualiza sesión desde backend
      user.value = checkAuthResp.user;
      token.value = checkAuthResp.token;
      authStatus.value = AuthStatus.Authenticated;

      return true;
    } catch (error) {
      console.error('Check auth status failed:', error);

      logout(); // Limpia sesión si hay error
      return {
        success: false,
        message: 'An unexpected error occurred while checking authentication status',
      };
    }
  };
  // Expone todo lo que el store necesita ofrecer al exterior
  return {
    token,
    authStatus,
    login,
    isAuthenticated,
    isChecking,
    username,
    register,
    checkAuthStatus,
    isUnauthenticated,
    isAdmin,
    logout,
  };
});
