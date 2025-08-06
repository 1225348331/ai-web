import { createApp } from 'vue';
import 'normalize.css';
import '@/styles/index.scss';
import 'animate.css'
import 'plyr/dist/plyr.css'
import '@arcgis/core/assets/esri/themes/dark/main.css'

import App from './App.vue';
import router from './router';
import { createPinia } from 'pinia';

createApp(App).use(createPinia()).use(router).mount('#app');
