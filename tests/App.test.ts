import App from '@/App.vue';
import { AuthStatus } from '@/modules/auth/interfaces';
import { useAuthStore } from '@/modules/auth/stores/useAuthStore';
import FullScreenLoader from '@/modules/common/components/FullScreenLoader.vue';
import { createTestingPinia } from '@pinia/testing';
import { flushPromises, mount, VueWrapper } from '@vue/test-utils';
import { createMemoryHistory, createRouter, type Router } from 'vue-router';

const router = createRouter({
  history: createMemoryHistory(),
  routes: [
    {
      path: '/',
      component: { template: '<div>FakeHome</div>' },
      name: 'home',
    },
  ], // No necesita rutas para este test
});

interface WrapperOptions {
  authStatus?: AuthStatus;
  checkAuthStatus?: () => Promise<boolean>;
}

export const createWrapper = async ({
  authStatus = AuthStatus.Checking,
  checkAuthStatus = vi.fn(),
}: WrapperOptions = {}): Promise<{
  wrapper: VueWrapper;
  store: ReturnType<typeof useAuthStore>;
  router: Router;
}> => {
  const pinia = createTestingPinia({
    stubActions: true,
    createSpy: vi.fn,
    initialState: {
      auth: {
        authStatus,
      },
    },
  });

  const store = useAuthStore(pinia);
  store.checkAuthStatus = checkAuthStatus;

  const wrapper = mount(App, {
    global: {
      plugins: [pinia, router],
      components: {
        FullScreenLoader, // Si no se importa, no se puede usar en el template
      },
      stubs: {
        Toaster: { template: '<div>Toaster</div>' },
        VueQueryDevtools: { template: '<div>Devtools</div>' },
      },
    },
  });

  await router.isReady(); // ✅ ahora sí espera que esté listo
  await flushPromises(); // ✅ por si hay alguna reactividad o fetch pendiente

  return { wrapper, store, router };
};

describe('App.vue', async () => {
  test('muestra loader y llama a checkAuthStatus cuando isChecking es true', async () => {
    const checkAuthStatus = vi.fn().mockResolvedValue(true);

    const { wrapper, store } = await createWrapper({
      authStatus: AuthStatus.Checking,
      checkAuthStatus,
    });

    // Validamos que el componente FullScreenLoader se renderiza
    expect(store.checkAuthStatus).toHaveBeenCalled();

    /*  console.log(wrapper.html()); */

    expect(wrapper.findComponent(FullScreenLoader).exists()).toBe(true);
  });

  test('renderiza RouterView cuando isChecking es false', async () => {
    const { wrapper } = await createWrapper({
      authStatus: AuthStatus.Authenticated,
    });

    // Validamos que aparece el componente RouterView
    expect(wrapper.findComponent({ name: 'RouterView' }).exists()).toBe(true);
  });
});
