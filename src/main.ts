import './assets/main.css';

import { createPinia } from 'pinia';
import { createApp } from 'vue';
import 'vue-sonner/style.css';

import { VueQueryPlugin } from '@tanstack/vue-query';

import { Toaster } from 'vue-sonner';
import App from './App.vue';
import router from './router';
import { registerIcons } from '@/plugins/icons';
import { OhVueIcon } from 'oh-vue-icons';
import './config/yup-locale';

const app = createApp(App);

app.component('v-icon', OhVueIcon);
app.component('AppToaster', Toaster);

app.use(createPinia());
app.use(router);
app.use(VueQueryPlugin);

registerIcons();

app.mount('#app');
