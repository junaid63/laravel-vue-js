import { createRouter, createWebHistory } from 'vue-router';
import Index from '../pages/Index.vue';
import About from '../pages/About.vue';
import Contact from '../pages/Contact.vue';

const routes = [
    {
        path: '/',
        name: 'home',
        component: Index
    },
    {
        path: '/about',
        name: 'about',
        component: About
    },
    {
        path: '/contact',
        name: 'contact',
        component: Contact
    },
    {
        path: '/services',
        name: 'services',
        component: () => import('../pages/ServicesManager.vue')
    },
    {
        path: '/service/:slug',
        name: 'service.detail',
        component: () => import('../pages/ServiceDetail.vue')
    }
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

export default router;
