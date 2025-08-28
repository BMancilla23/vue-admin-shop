<template>
  <div class="relative" ref="dropdownRef">
    <button class="flex items-center text-gray-700" @click.prevent="toggleDropdown">
      <span class="mr-3 overflow-hidden rounded-full h-11 w-11">
        <img src="https://images.pexels.com/photos/3785424/pexels-photo-3785424.jpeg" alt="User" />
      </span>

      <span class="block mr-1 font-medium text-theme-sm">{{ username }}</span>

      <v-icon
        name="hi-chevron-down"
        class="transition-transform duration-200 size-6"
        :class="{ 'rotate-180': dropdownOpen }"
      />
    </button>

    <!-- Dropdown Start -->
    <div
      v-if="dropdownOpen"
      class="absolute right-0 mt-[17px] flex w-[260px] flex-col rounded-2xl border border-gray-200 bg-white p-3 shadow-theme-lg"
    >
      <div>
        <span class="block font-medium text-gray-700 text-theme-sm">
          {{ username }}
        </span>
        <span class="mt-0.5 block text-theme-xs text-gray-500"> randomuser@pimjo.com </span>
      </div>

      <ul class="flex flex-col gap-1 pt-4 pb-3 border-b border-gray-200">
        <li v-for="item in menuItems" :key="item.href">
          <router-link
            :to="item.href"
            class="flex items-center gap-3 px-3 py-2 font-medium text-gray-700 rounded-lg group text-theme-sm hover:bg-gray-100 hover:text-gray-700"
          >
            <component
              :is="item?.icon.component"
              :name="item.icon.name"
              class="text-gray-500 group-hover:text-gray-700 size-6"
            />

            {{ item.text }}
          </router-link>
        </li>
      </ul>

      <router-link
        to="/signin"
        @click="signOut"
        class="flex items-center gap-3 px-3 py-2 mt-3 font-medium text-gray-700 rounded-lg group text-theme-sm hover:bg-gray-100 hover:text-gray-700"
      >
        <v-icon name="ri-logout-box-line" class="size-6 text-gray-500 group-hover:text-gray-700">
          mdi-logout
        </v-icon>
        Sign out
      </router-link>
    </div>
    <!-- Dropdown End -->
  </div>
</template>

<script setup lang="ts">
import { icon } from '@/modules/admin/helpers/icon.helper';
import { onMounted, onUnmounted, ref } from 'vue';
import { RouterLink } from 'vue-router';

const dropdownOpen = ref(false);
const dropdownRef = ref<HTMLDivElement | null>(null);
withDefaults(defineProps<{ username?: string }>(), {
  username: 'Musharof Chowdhury',
});

interface MenuItem {
  href: string;
  icon: ReturnType<typeof icon>;
  text: string;
}

const menuItems: MenuItem[] = [
  { href: '/profile', icon: icon('fa-regular-user-circle'), text: 'Edit profile' },
  { href: '/chat', icon: icon('io-settings-outline'), text: 'Account settings' },
  { href: '/profile', icon: icon('md-contactsupport-outlined'), text: 'Support' },
];

const toggleDropdown = () => {
  dropdownOpen.value = !dropdownOpen.value;
};

const closeDropdown = () => {
  dropdownOpen.value = false;
};

const signOut = () => {
  console.log('Signing out...');
  closeDropdown();
};

const handleClickOutside = (event: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    closeDropdown();
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});
</script>
