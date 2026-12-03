<script setup lang="ts">
import { computed } from 'vue'
import { formatoPrecio, precioFinal } from '@/lib/formato'
import { useCarritoStore } from '@/stores/carrito'
import type { Producto } from '@/types'
import EtiquetaStock from '@/components/EtiquetaStock.vue'

const props = defineProps<{ producto: Producto; favorito: boolean }>()
defineEmits<{ favorito: [] }>()

const carrito = useCarritoStore()
const final = computed(() => precioFinal(props.producto.precio, props.producto.descuento))
const estrellas = computed(() => '★'.repeat(Math.round(props.producto.calificacion)).padEnd(5, '☆'))
</script>

<template>
  <article class="flex flex-col rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
    <RouterLink :to="`/producto/${producto.id}`" class="relative">
      <img :src="producto.imagen" :alt="producto.nombre" class="aspect-4/3 w-full rounded-lg" />
      <span
        v-if="producto.descuento"
        class="absolute top-2 left-2 rounded-full bg-rose-600 px-2 py-0.5 text-xs font-bold text-white"
      >
        -{{ producto.descuento }} %
      </span>
    </RouterLink>
    <h3 class="mt-2 line-clamp-2 text-sm font-medium">{{ producto.nombre }}</h3>
    <EtiquetaStock :stock="producto.stock" />
    <p class="text-xs text-amber-500">
      {{ estrellas }} <span class="text-slate-400">{{ producto.calificacion }}</span>
    </p>
    <div class="mt-auto flex items-end justify-between pt-2">
      <div>
        <p class="font-bold text-violet-700">{{ formatoPrecio(final) }}</p>
        <p v-if="producto.descuento" class="text-xs text-slate-400 line-through">
          {{ formatoPrecio(producto.precio) }}
        </p>
      </div>
      <div class="flex gap-1">
        <button
          class="rounded-full px-2 py-1 text-lg"
          :class="favorito ? 'text-rose-600' : 'text-slate-300 hover:text-rose-400'"
          :aria-label="favorito ? 'Quitar de favoritos' : 'Agregar a favoritos'"
          @click="$emit('favorito')"
        >
          ♥
        </button>
        <button
          class="rounded-full bg-violet-100 px-3 py-1 text-sm text-violet-700 hover:bg-violet-200"
          @click="carrito.items.push(producto)"
        >
          Agregar
        </button>
      </div>
    </div>
  </article>
</template>
