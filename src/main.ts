import './assets/main.css';

import { createPinia } from 'pinia';
import { createApp } from 'vue';
import 'vue-sonner/style.css';

import { VueQueryPlugin } from '@tanstack/vue-query';
import { addIcons, OhVueIcon } from 'oh-vue-icons';
import { FaAngleLeft, FaAngleRight } from 'oh-vue-icons/icons/fa';
import { HiChevronLeft, HiChevronRight } from 'oh-vue-icons/icons/hi';
import { Toaster } from 'vue-sonner';
import App from './App.vue';
import router from './router';

addIcons(FaAngleLeft, FaAngleRight, HiChevronLeft, HiChevronRight);

const app = createApp(App);

app.component('v-icon', OhVueIcon);
app.component('AppToaster', Toaster);

app.use(createPinia());
app.use(router);
app.use(VueQueryPlugin);

app.mount('#app');
