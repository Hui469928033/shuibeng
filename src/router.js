import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('./views/HomeView.vue') },
  { path: '/about', name: 'about', component: () => import('./views/AboutView.vue') },
  { path: '/products', name: 'products', component: () => import('./views/ProductsView.vue') },
  { path: '/products/:id', name: 'product', component: () => import('./views/ProductDetailView.vue') },
  { path: '/honors', name: 'honors', component: () => import('./views/HonorsView.vue') },
  { path: '/news', name: 'news', component: () => import('./views/NewsView.vue') },
  { path: '/news/:id', name: 'newsDetail', component: () => import('./views/NewsDetailView.vue') },
  { path: '/jobs', name: 'jobs', component: () => import('./views/JobsView.vue') },
  { path: '/contact', name: 'contact', component: () => import('./views/ContactView.vue') },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' }
  }
})
