import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: () => import('../pages/Home.vue') },

  { path: '/portfolio', name: 'portfolio', component: () => import('../pages/Portfolio.vue') },
  { path: '/portfolio/brand/:id', name: 'subsidiary-detail', component: () => import('../pages/SubsidiaryDetail.vue') },
  { path: '/portfolio/:slug', name: 'portfolio-detail', component: () => import('../pages/Portfolio.vue') },

  { path: '/investors', name: 'investors', component: () => import('../pages/Investors.vue') },
  { path: '/investors/:section', name: 'investors-detail', component: () => import('../pages/Investors.vue') },

  { path: '/careers', name: 'careers', component: () => import('../pages/Careers.vue') },
  { path: '/careers/:section', name: 'careers-detail', component: () => import('../pages/Careers.vue') },

  { path: '/news', name: 'news', component: () => import('../pages/News.vue') },
  { path: '/press', name: 'press', component: () => import('../pages/News.vue') },

  { path: '/about', name: 'about', component: () => import('../pages/About.vue') },
  { path: '/mission', name: 'mission', component: () => import('../pages/About.vue') },
  { path: '/leadership', name: 'leadership', component: () => import('../pages/About.vue') },

  { path: '/contact', name: 'contact', component: () => import('../pages/Contact.vue') },

  { path: '/privacy', name: 'privacy', component: () => import('../pages/Legal.vue') },
  { path: '/terms', name: 'terms', component: () => import('../pages/Legal.vue') },
  { path: '/cookies', name: 'cookies', component: () => import('../pages/Legal.vue') },
  { path: '/accessibility', name: 'accessibility', component: () => import('../pages/Legal.vue') },

  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../pages/NotFound.vue') },
];

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) return { el: to.hash, behavior: 'smooth' };
    return { top: 0, behavior: 'smooth' };
  },
});
