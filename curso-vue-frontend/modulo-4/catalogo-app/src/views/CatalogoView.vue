<script setup lang="ts">
import { computed, onBeforeUpdate, onUpdated, reactive } from 'vue'
import { useWindowVirtualizer } from '@tanstack/vue-virtual'
import { useCatalogoStore } from '@/stores/catalogo'
import { filtrarProductos } from '@/lib/filtrar'
import { medir, tiempos } from '@/medicion/metricas'
import type { Criterios } from '@/types'
import TarjetaProducto from '@/components/TarjetaProducto.vue'

const catalogo = useCatalogoStore()
const criterios = reactive<Criterios>({
  texto: '',
  categoria: 'todas',
  precioMax: 5000,
  orden: 'relevancia',
})

const resultados = computed(() =>
  medir('filtro', () => filtrarProductos(catalogo.productos, criterios)),
)

const virtual = useWindowVirtualizer(
  computed(() => ({ count: Math.ceil(resultados.value.length / 4), estimateSize: () => 320 })),
)

// Cuánto tarda en volver a pintarse la lista (se ve en el panel de clase).
let inicioRender = 0
onBeforeUpdate(() => (inicioRender = performance.now()))
onUpdated(() => (tiempos.render = Math.round(performance.now() - inicioRender)))
</script>

<template>
  <div class="mb-6 flex flex-wrap items-end gap-3 rounded-xl bg-white p-4 shadow-sm">
    <label class="flex grow flex-col gap-1 text-sm">
      Buscar
      <input
        v-model="criterios.texto"
        type="search"
        placeholder="Laptop, Andina, NO-1203…"
        class="rounded-lg border border-slate-300 px-3 py-2"
      />
    </label>
    <label class="flex flex-col gap-1 text-sm">
      Categoría
      <select v-model="criterios.categoria" class="rounded-lg border border-slate-300 px-3 py-2">
        <option value="todas">Todas</option>
        <option value="audio">Audio</option>
        <option value="computo">Cómputo</option>
        <option value="celulares">Celulares</option>
        <option value="hogar">Hogar</option>
        <option value="cocina">Cocina</option>
        <option value="juegos">Juegos</option>
        <option value="deportes">Deportes</option>
        <option value="oficina">Oficina</option>
      </select>
    </label>
    <label class="flex flex-col gap-1 text-sm">
      Hasta S/ {{ criterios.precioMax }}
      <input v-model.number="criterios.precioMax" type="range" min="50" max="5000" step="50" />
    </label>
    <label class="flex flex-col gap-1 text-sm">
      Ordenar
      <select v-model="criterios.orden" class="rounded-lg border border-slate-300 px-3 py-2">
        <option value="relevancia">Relevancia</option>
        <option value="precio-asc">Menor precio</option>
        <option value="precio-desc">Mayor precio</option>
        <option value="calificacion">Mejor calificados</option>
      </select>
    </label>
  </div>

  <p class="mb-3 text-sm text-slate-500">
    {{ resultados.length.toLocaleString('es-PE') }} productos
  </p>

  <div class="relative" :style="{ height: `${virtual.getTotalSize()}px` }">
    <div
      v-for="fila in virtual.getVirtualItems()"
      :key="fila.index"
      :ref="(el) => virtual.measureElement(el as Element)"
      :data-index="fila.index"
      class="absolute inset-x-0 grid grid-cols-4 gap-4 pb-4"
      :style="{ transform: `translateY(${fila.start}px)` }"
    >
      <TarjetaProducto
        v-for="p in resultados.slice(fila.index * 4, fila.index * 4 + 4)"
        :key="p.id"
        v-memo="[catalogo.favoritos.has(p.id)]"
        :producto="p"
        :favorito="catalogo.favoritos.has(p.id)"
        @favorito="catalogo.alternarFavorito(p.id)"
      />
    </div>
  </div>
</template>
