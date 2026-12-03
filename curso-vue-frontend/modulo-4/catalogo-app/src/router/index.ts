import { createRouter, createWebHistory } from 'vue-router'
import InicioView from '@/views/InicioView.vue'
import CatalogoView from '@/views/CatalogoView.vue'
import ProductoView from '@/views/ProductoView.vue'

const EstadisticasView = () => import('@/views/EstadisticasView.vue')
const LaboratorioView = () => import('@/views/LaboratorioView.vue')

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'inicio', component: InicioView },
    { path: '/catalogo', name: 'catalogo', component: CatalogoView },
    { path: '/producto/:id', name: 'producto', component: ProductoView, props: true },
    { path: '/estadisticas', name: 'estadisticas', component: EstadisticasView },
    { path: '/laboratorio', name: 'laboratorio', component: LaboratorioView },
  ],
  scrollBehavior: () => ({ top: 0 }),
})
