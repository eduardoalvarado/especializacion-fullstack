<script setup lang="ts">
import { nextTick, ref, shallowRef } from 'vue'
import { useCatalogoStore } from '@/stores/catalogo'
import type { Producto } from '@/types'
import ListaLab from '@/components/ListaLab.vue'

// Banco de pruebas: pinta N filas y mide cuánto tarda el navegador en mostrarlas.
const catalogo = useCatalogoStore()
const filas = shallowRef<Producto[]>([])
const historial = ref<string[]>([])

async function pintar(cantidad: number) {
  filas.value = []
  await nextTick()
  const inicio = performance.now()
  filas.value = catalogo.productos.slice(0, cantidad)
  await nextTick()
  const vue = Math.round(performance.now() - inicio)
  requestAnimationFrame(() => {
    const ms = Math.round(performance.now() - inicio)
    historial.value.unshift(
      `${cantidad.toLocaleString('es-PE')} filas → Vue ${vue} ms · en pantalla ${ms} ms`,
    )
  })
}
</script>

<template>
  <h1 class="mb-2 text-2xl font-bold">Laboratorio de render</h1>
  <p class="mb-4 text-sm text-slate-500">
    Pinta muchas filas del mismo componente y anota cuánto tarda.
  </p>
  <div class="mb-4 flex flex-wrap gap-2">
    <button
      v-for="n in [1000, 5000, 10000]"
      :key="n"
      class="rounded-full bg-violet-600 px-4 py-1.5 text-sm text-white hover:bg-violet-700"
      @click="pintar(n)"
    >
      Pintar {{ n.toLocaleString('es-PE') }}
    </button>
    <button class="rounded-full bg-slate-200 px-4 py-1.5 text-sm" @click="filas = []">
      Limpiar
    </button>
  </div>
  <ol class="mb-4 font-mono text-sm">
    <li v-for="(h, i) in historial" :key="i">{{ h }}</li>
  </ol>
  <ListaLab :filas="filas" />
</template>
