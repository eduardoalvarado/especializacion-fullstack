<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
import { useCarritoStore } from '@/stores/carrito'
import CarritoLateral from '@/components/CarritoLateral.vue'
import BotonAsistente from '@/components/BotonAsistente.vue'
import PanelClase from '@/components/PanelClase.vue'

const carrito = useCarritoStore()
const tienda = import.meta.env.VITE_TIENDA
const ambiente = import.meta.env.VITE_AMBIENTE
const enlaces = [
  { to: '/', texto: 'Inicio' },
  { to: '/catalogo', texto: 'Catálogo' },
  { to: '/estadisticas', texto: 'Estadísticas' },
  { to: '/laboratorio', texto: 'Laboratorio' },
]
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
    <nav class="mx-auto flex max-w-6xl items-center gap-6 px-4 py-3">
      <RouterLink to="/" class="text-xl font-bold text-violet-700">{{ tienda }}</RouterLink>
      <span class="rounded bg-amber-100 px-2 py-0.5 text-xs text-amber-800">{{ ambiente }}</span>
      <RouterLink
        v-for="e in enlaces"
        :key="e.to"
        :to="e.to"
        class="text-sm text-slate-600 hover:text-violet-700"
        active-class="font-semibold text-violet-700"
      >
        {{ e.texto }}
      </RouterLink>
      <button
        class="ml-auto rounded-full bg-violet-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-violet-700"
        @click="carrito.abierto = true"
      >
        🛒 {{ carrito.items.length }}
      </button>
    </nav>
  </header>

  <main class="mx-auto max-w-6xl px-4 py-6">
    <RouterView />
  </main>

  <CarritoLateral />
  <BotonAsistente />
  <PanelClase />
</template>
