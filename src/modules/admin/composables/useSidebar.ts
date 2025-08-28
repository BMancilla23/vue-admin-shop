import { SIDEBAR_BREAKPOINT } from '@/modules/admin/config/sidebar.constants';
import { inject, onMounted, onUnmounted, provide, ref, type Ref } from 'vue';

export interface UseSidebarContext {
  isExpanded: Ref<boolean>;
  isMobile: Ref<boolean>;
  isMobileOpen: Ref<boolean>;
  isHovered: Ref<boolean>;
  activeItem: Ref<string | null>;
  openSubmenu: Ref<string | null>;
  /*   isAnySidebarVisible: Ref<boolean>; */
  toggleSidebar: () => void;
  toggleMobileSidebar: () => void;
  setHovered: (value: boolean) => void;
  setActiveItem: (item: string | null) => void;
  toggleSubmenu: (item: string) => void;
}

// Simbolo para el contexto del sidebar
export const SidebarSymbol = Symbol('SidebarContext');

export const createSidebar = (): UseSidebarContext => {
  const isExpanded = ref(true); // Desktop expand/collapse
  const isMobile = ref(false); // Si la pantall es móvil
  const isMobileOpen = ref(false); // Estado del sidebar en móvil
  const isHovered = ref(false);
  const activeItem = ref<string | null>(null);
  const openSubmenu = ref<string | null>(null);

  // let reziseTimeout: number;

  // Uso de debounce para manejar el resize del sidebar
  // Evita múltiples llamadas rápidas al cambiar el tamaño de la ventana
  // Esto mejora el rendimiento y evita problemas de reactividad
  const handleResize = () => {
    /* clearTimeout(reziseTimeout);
    reziseTimeout = window.setTimeout(() => {
      isMobile.value = window.innerWidth < 768; // Ajusta el ancho según tus necesidades
      if (!isMobile.value) {
        isMobileOpen.value = false; // Cierra el sidebar móvil si no es móvil
      }
    }, 100); // Espera 100ms para evitar múltiples llamadas rápidas */

    isMobile.value = window.innerWidth < SIDEBAR_BREAKPOINT;
    if (!isMobile.value) {
      isMobileOpen.value = false; // Cerrar sidebar móvil si paso a desktop
    }
  };

  onMounted(() => {
    handleResize(); // Verifica el tamaño al montar
    window.addEventListener('resize', handleResize, {
      passive: true, // Mejora el rendimiento al escuchar eventos de resize
    }); // Escucha cambios de tamaño
  });

  // Limpia el listener al destruir el componente
  onUnmounted(() => {
    window.removeEventListener('resize', handleResize);
  });

  const toggleSidebar = () => {
    if (isMobile.value) {
      isMobileOpen.value = !isMobileOpen.value; // Cambia el estado del sidebar móvil
    } else {
      isExpanded.value = !isExpanded.value; // Cambia el estado del sidebar en pantallas grandes
    }
  };

  const toggleMobileSidebar = () => {
    isMobileOpen.value = !isMobileOpen.value; // Cambia el estado del sidebar móvil
  };

  const setHovered = (value: boolean) => {
    isHovered.value = value;
  };

  const setActiveItem = (item: string | null) => {
    activeItem.value = item;
  };

  const toggleSubmenu = (item: string) => {
    openSubmenu.value = openSubmenu.value === item ? null : item;
  };

  /*   const isAnySidebarVisible = computed(() => {
    return (!isMobile.value && isExpanded.value) || (isMobile.value && isMobileOpen.value);
  }); */

  return {
    isExpanded,
    isMobile,
    isMobileOpen,
    isHovered,
    activeItem,
    openSubmenu,
    /*     isAnySidebarVisible, */
    toggleSidebar,
    toggleMobileSidebar,
    setHovered,
    setActiveItem,
    toggleSubmenu,
  };
};

// Composable para setup global, usar en layout
export const provideSidebar = () => {
  const sidebarContext = createSidebar();
  provide(SidebarSymbol, sidebarContext);
  return sidebarContext;
};

// Composable para cualquier hijo que necesite acceder al contexto del sidebar
export const useSidebar = (): UseSidebarContext => {
  const sidebarContext = inject<UseSidebarContext>(SidebarSymbol);
  if (!sidebarContext) {
    throw new Error('useSidebar must be used within a provideSidebar context');
  }
  return sidebarContext;
};
