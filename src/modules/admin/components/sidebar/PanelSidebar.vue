<script setup lang="ts">
import BrandLogo from '@/modules/admin/components/BrandLogo.vue';
import CollapseTransition from '@/modules/admin/components/sidebar/CollapseTransition.vue';
import { useSidebar } from '@/modules/admin/composables/useSidebar';
import { menuGroups } from '@/modules/admin/config/menu.config';
import {
  SIDEBAR_WIDTH_COLLAPSED,
  SIDEBAR_WIDTH_EXPANDED,
} from '@/modules/admin/config/sidebar.constants';
import { computed } from 'vue';
import { RouterLink, useRoute } from 'vue-router';

const { isExpanded, isMobileOpen, isMobile, isHovered, openSubmenu } = useSidebar();

const route = useRoute();

const isActive = (path: string) => route.path === path;

const toggleSubmenu = (key: string) => {
  openSubmenu.value = openSubmenu.value === key ? null : key;
};

const isSubmenuOpen = (key: string, paths: string[] = []) =>
  openSubmenu.value === key || paths.some(isActive);

/* const sidebarClasses = computed(() => [
  'fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200 ',
  {
    // 'lg:w-[290px]': isExpanded || isMobileOpen || isHovered,
    // 'lg:w-[90px]': !isExpanded && !isHovered,
    // 'translate-x-0 w-[290px]': isMobileOpen,
    // '-translate-x-full': !isMobileOpen,
    // 'lg:translate-x-0': true,

    'lg:w-[290px]': isExpanded || isHovered,
    'lg:w-[90px]': !isExpanded && !isHovered,

    // Slide para móvil
    'translate-x-0 w-[290px]': isAnySidebarVisible.value,
    '-translate-x-full': !isAnySidebarVisible.value,
  },
]); */

/* const sidebarStyles = computed(() => ({
  width: `${isExpanded || isHovered ? SIDEBAR_WIDTH_EXPANDED : SIDEBAR_WIDTH_COLLAPSED}px`,
  transform: isAnySidebarVisible.value ? 'translateX(0)' : `translateX(-100%)`,
})) */

// With solo depende de dekstop
const sidebarWidth = computed(() =>
  /*  isExpanded.value || isHovered.value ? SIDEBAR_WIDTH_EXPANDED : SIDEBAR_WIDTH_COLLAPSED, */

  isMobile.value
    ? SIDEBAR_WIDTH_EXPANDED // En movil siempre ancho completo
    : isExpanded.value || isHovered.value
      ? SIDEBAR_WIDTH_EXPANDED
      : SIDEBAR_WIDTH_COLLAPSED,
);

/* const sidebarStyles = computed(() => ({
  width: `${isAnySidebarVisible.value ? SIDEBAR_WIDTH_EXPANDED : SIDEBAR_WIDTH_COLLAPSED}px`,
  transform: isAnySidebarVisible.value ? 'translateX(0)' : 'translateX(-100%)',
})); */

// translate solo depende de móvil
const sidebarTransform = computed(
  () =>
    /*  isMobile.value ? (isMobileOpen.value ? 'translateX(0)' : 'translateX(-100%)') : 'translateX(0)', */

    isMobile.value ? (isMobileOpen.value ? 'translateX(0)' : 'translateX(-100%)') : 'translateX(0)', // Desktop nunca se mueve
);

const sidebarStyles = computed(() => ({
  width: `${sidebarWidth.value}px`,
  transform: sidebarTransform.value,
}));
</script>

<template>
  <aside
    dark:bg-gray-900
    text-gray-900
    transition-all
    duration-300
    ease-in-out
    border-r
    bord
    class="fixed top-0 left-0 z-50 mt-16 lg:mt-0 h-screen flex flex-col bg-white text-gray-900 transition-all duration-300 ease-in-out border-r border-gray-200 px-5"
    :style="sidebarStyles"
    @mouseenter="!isExpanded && (isHovered = true)"
    @mouseleave="isHovered = false"
  >
    <!-- Logo -->
    <div class="hidden lg:flex items-center gap-2 mb-6">
      <!-- <RouterLink :to="{ name: 'adminlayout' }" class="">
        <div
          class="hidden lg:flex items-center gap-2 py-4"
          v-if="isExpanded || isHovered || isMobileOpen"
        >
          <v-icon name="bi-shop" class="w-8 h-8" />
          <span class="text-xl font-semibold">Admin Shop</span>
        </div>

        <div v-else class="hidden lg:flex items-center jusfify-center py-4">
          <v-icon name="bi-shop" class="w-8 h-8" />
        </div>
      </RouterLink> -->
      <BrandLogo :collapsed="!isExpanded && !isHovered && !isMobileOpen && !isMobile" showText />
    </div>

    <!-- Menu -->

    <div class="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
      <nav class="mb-6">
        <div class="flex flex-col gap-4">
          <div
            v-for="(group, groupIndex) in menuGroups"
            :key="groupIndex"
            class="flex flex-col gap-2"
          >
            <h2
              :class="[
                'text-xs mb-4 uppercase flex leading-[20px] text-gray-400',
                !isExpanded && !isHovered ? 'lg:justify-center' : 'justify-start',
              ]"
            >
              <template v-if="isExpanded || isHovered || isMobileOpen">
                {{ group.title }}
              </template>
              <v-icon v-else name="bi-three-dots" class="w-4 h-4" />
            </h2>

            <ul class="flex flex-col gap-4">
              <li v-for="(item, index) in group.items" :key="item.name">
                <!-- Button with submenu -->
                <button
                  v-if="item.subItems"
                  :class="[
                    'menu-item group w-full',
                    {
                      'menu-item-active': isSubmenuOpen(
                        `${groupIndex}-${index}`,
                        item.subItems.map((s) => s.path),
                      ),
                    },
                    !isExpanded && !isHovered ? 'lg:justify-center' : 'lg:justify-start',
                  ]"
                  @click="toggleSubmenu(`${groupIndex}-${index}`)"
                >
                  <!--   <RouterLink class="menu-item" :to="item.path"> -->
                  <component :is="item.icon?.component" :name="item.icon?.name" class="w-5 h-5" />
                  <span v-if="isExpanded || isHovered || isMobileOpen" class="text-sm">{{
                    item.name
                  }}</span>

                  <v-icon
                    v-if="isExpanded || isHovered || isMobileOpen"
                    :class="[
                      'ml-auto w-5 h-5 transition-transform duration-200',
                      {
                        'rotate-180 text-brand-500': isSubmenuOpen(`${groupIndex}-${index}`),
                      },
                    ]"
                    name="bi-chevron-down"
                  ></v-icon>
                  <!--   </RouterLink> -->
                </button>

                <!-- Single link -->
                <RouterLink
                  v-else
                  :to="item.path"
                  :class="[
                    'menu-item group',
                    {
                      'menu-item-active': isActive(item.path),
                    },
                    !isExpanded && !isHovered ? 'lg:justify-center' : 'lg:justify-start',
                  ]"
                >
                  <component :is="item.icon?.component" :name="item.icon?.name" class="w-5 h-5" />
                  <span v-if="isExpanded || isHovered || isMobileOpen" class="menu-item-text">
                    {{ item.name }}
                  </span>
                </RouterLink>

                <!-- SubMenu -->
                <CollapseTransition>
                  <div
                    v-show="
                      isSubmenuOpen(
                        `${groupIndex}-${index}`,
                        item.subItems?.map((s) => s.path),
                      ) &&
                      (isExpanded || isHovered || isMobileOpen)
                    "
                  >
                    <ul v-if="item.subItems" class="mt-2 space-y-1 ml-9">
                      <li v-for="subItem in item.subItems" :key="subItem.name">
                        <RouterLink
                          :to="subItem.path"
                          :class="[
                            'menu-dropdown-item',
                            {
                              'menu-dropdown-item-active': isActive(subItem.path),
                            },
                          ]"
                          >{{ subItem.name }}</RouterLink
                        >
                      </li>
                    </ul>
                  </div>
                </CollapseTransition>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  </aside>
</template>

<style scoped>
@reference '@/assets/main.css';

.menu-item {
  @apply relative flex items-center w-full gap-3 px-3 py-2 font-medium rounded-lg text-gray-700 hover:bg-gray-100;
}

.menu-item-active {
  @apply bg-brand-50 text-brand-500;
}

.menu-item-inactive {
  @apply text-gray-700 hover:bg-gray-100 group-hover:text-gray-700;
}

.dropdown-item {
  @apply relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium;
}

.menu-dropdown-item {
  @apply relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-gray-700 text-sm font-medium hover:bg-gray-100;
}

.menu-dropdown-item-active {
  @apply bg-brand-50 text-brand-500;
}

.menu-dropdown-item-inactive {
  @apply text-gray-700 hover:bg-gray-100;
}
</style>
