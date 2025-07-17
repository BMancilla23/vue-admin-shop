import './assets/main.css';

import { createApp } from 'vue';
import { createPinia } from 'pinia';

import App from './App.vue';
import router from './router';
import { VueQueryPlugin } from '@tanstack/vue-query';
import { addIcons, OhVueIcon } from 'oh-vue-icons';
import { FaAngleLeft, FaAngleRight } from 'oh-vue-icons/icons/fa';
import { HiChevronLeft, HiChevronRight } from 'oh-vue-icons/icons/hi';

addIcons(FaAngleLeft, FaAngleRight, HiChevronLeft, HiChevronRight);

const app = createApp(App);

app.component('v-icon', OhVueIcon);

app.use(createPinia());
app.use(router);
app.use(VueQueryPlugin);

app.mount('#app');
