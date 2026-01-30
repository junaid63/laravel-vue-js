import './bootstrap';
import { createApp } from 'vue';
import { createHead } from '@unhead/vue/legacy';
import router from './router';
import App from './App.vue';

const app = createApp(App);
const head = createHead();

app.use(router);
app.use(head);

app.mount('#app');
