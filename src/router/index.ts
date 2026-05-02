import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import Products from '../views/Products.vue'
import ProductForm from '../views/ProductForm.vue'
import Categories from '../views/Categories.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path: '/', component: Dashboard},
    {path: '/products', component: Products},
    {path: '/products/new', component: ProductForm},
    {path: '/products/:id', component: ProductForm},
    {path: '/categories', component: Categories}
  ],
})

export default router
