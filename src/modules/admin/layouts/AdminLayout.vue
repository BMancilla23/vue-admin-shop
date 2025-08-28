<script setup lang="ts">
import PanelHeader from '@/modules/admin/components/header/PanelHeader.vue';
import PanelSidebar from '@/modules/admin/components/sidebar/PanelSidebar.vue';
import { useSidebar } from '@/modules/admin/composables/useSidebar';
import {
  SIDEBAR_WIDTH_COLLAPSED,
  SIDEBAR_WIDTH_EXPANDED,
} from '@/modules/admin/config/sidebar.constants';
import { computed } from 'vue';
import { RouterView } from 'vue-router';

const { isExpanded, isHovered, isMobile } = useSidebar();

// Solo movemos el contenido en dekstop
const mainMarginLeft = computed(() => {
  if (isMobile.value) return 0;
  return isExpanded.value || isHovered.value ? SIDEBAR_WIDTH_EXPANDED : SIDEBAR_WIDTH_COLLAPSED;
});
</script>

<template>
  <div class="min-h-screen flex">
    <PanelSidebar />

    <!--  :class="[isExpanded || isHovered ? 'lg:ml-[290px]' : 'lg:ml-[90px]']" -->
    <div
      class="flex-1 transition-all duration-300 ease-in-out"
      :style="{
        marginLeft: `${mainMarginLeft}px`,
      }"
    >
      <PanelHeader />
      <div class="p-4 mx-auto md:p-6 max-w-(--breakpoint-2xl)">
        <RouterView />
      </div>
    </div>
  </div>
</template>
