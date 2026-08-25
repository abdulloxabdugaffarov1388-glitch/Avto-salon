import { createRouter, createWebHistory } from 'vue-router';

import HomeView from '@/views/HomeView.vue' // <-- HomeView ga o'zgartirildi
import Sales from '@/views/Sales.vue'
import Promotions from '@/views/Promotions.vue'
import AboutUs from '@/views/AboutUs.vue'
import Location from '@/views/Location.vue'

const routes = [
  { path: '/', name: 'Home', component: HomeView }, // <-- HomeView ulandi
  { path: '/sales', name: 'Sales', component: Sales },
  { path: '/promotions', name: 'Promotions', component: Promotions },
  { path: '/about', name: 'About', component: AboutUs },
  { path: '/location', name: 'Location', component: Location }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router