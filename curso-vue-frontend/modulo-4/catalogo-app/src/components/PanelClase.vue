<script setup lang="ts">
import { ref } from 'vue'
import { useCatalogoStore } from '@/stores/catalogo'
import { tiempos, vitales } from '@/medicion/metricas'

// Panel solo para la clase: muestra las métricas en vivo y permite cambiar el tamaño del catálogo.
const catalogo = useCatalogoStore()
const abierto = ref(true)

const UMBRALES = { LCP: [2500, 4000], INP: [200, 500], CLS: [0.1, 0.25] } as const

function color(nombre: keyof typeof UMBRALES, valor: number | null) {
  if (valor === null) return 'text-slate-400'
  const [bueno, malo] = UMBRALES[nombre]
  return valor <= bueno ? 'text-emerald-600' : valor <= malo ? 'text-amber-600' : 'text-rose-600'
}

function mostrar(nombre: keyof typeof UMBRALES, valor: number | null) {
  if (valor === null) return '—'
  return nombre === 'CLS' ? valor.toFixed(3) : `${Math.round(valor)} ms`
}
</script>

<template>
  <div
    class="fixed bottom-6 left-6 z-20 w-60 rounded-xl bg-white/95 text-xs shadow-lg ring-1 ring-slate-200"
  >
    <button
      class="flex w-full items-center justify-between px-3 py-2 font-semibold"
      @click="abierto = !abierto"
    >
      📊 Panel de clase <span>{{ abierto ? '▾' : '▸' }}</span>
    </button>
    <div v-if="abierto" class="flex flex-col gap-2 px-3 pb-3">
      <dl class="grid grid-cols-2 gap-x-2">
        <template v-for="(valor, nombre) in vitales" :key="nombre">
          <dt>{{ nombre }}</dt>
          <dd class="text-right font-mono font-semibold" :class="color(nombre, valor)">
            {{ mostrar(nombre, valor) }}
          </dd>
        </template>
      </dl>
      <dl class="grid grid-cols-2 gap-x-2 border-t pt-2">
        <template v-for="(ms, nombre) in tiempos" :key="nombre">
          <dt>{{ nombre }}</dt>
          <dd class="text-right font-mono">{{ ms }} ms</dd>
        </template>
      </dl>
      <label class="flex items-center justify-between border-t pt-2">
        Productos
        <select
          :value="catalogo.cantidad"
          class="rounded border border-slate-300 px-1"
          @change="catalogo.cargar(Number(($event.target as HTMLSelectElement).value))"
        >
          <option :value="1000">1 000</option>
          <option :value="10000">10 000</option>
          <option :value="50000">50 000</option>
        </select>
      </label>
    </div>
  </div>
</template>
