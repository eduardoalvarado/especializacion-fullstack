<script setup lang="ts">
import { computed } from 'vue'
import { useCarritoStore } from '@/stores/carrito'
import { formatoPrecio, precioFinal } from '@/lib/formato'
import type { Producto } from '@/types'

const ENVIO_GRATIS_DESDE = 199
const COSTO_ENVIO = 15
const IGV = 0.18

interface LineaCarrito {
  producto: Producto
  cantidad: number
  importe: number
}

const carrito = useCarritoStore()

// Una línea por producto, en el orden en que se agregó por primera vez.
const lineas = computed(() => {
  const porId = new Map<number, LineaCarrito>()
  for (const producto of carrito.items) {
    const linea = porId.get(producto.id)
    if (linea) linea.cantidad++
    else porId.set(producto.id, { producto, cantidad: 1, importe: 0 })
  }
  for (const linea of porId.values()) {
    linea.importe = precioFinal(linea.producto.precio, linea.producto.descuento) * linea.cantidad
  }
  return [...porId.values()]
})

const subtotal = computed(() => lineas.value.reduce((suma, l) => suma + l.importe, 0))
const envio = computed(() =>
  lineas.value.length > 0 && subtotal.value < ENVIO_GRATIS_DESDE ? COSTO_ENVIO : 0,
)
const total = computed(() => subtotal.value + envio.value)
const igv = computed(() => total.value - total.value / (1 + IGV))

// Quita una unidad del producto.
function quitar(id: number) {
  const indice = carrito.items.findIndex((p) => p.id === id)
  if (indice !== -1) carrito.items.splice(indice, 1)
}

function cerrar() {
  carrito.abierto = false
}
</script>

<template>
  <template v-if="carrito.abierto">
    <div class="fixed inset-0 z-30 bg-black/30" @click="cerrar"></div>
    <aside class="fixed top-0 right-0 z-40 flex h-full w-96 flex-col gap-3 bg-white p-5 shadow-xl">
      <div class="flex items-center justify-between">
        <h2 class="text-xl font-bold">Tu carrito</h2>
        <button class="text-2xl text-slate-400" aria-label="Cerrar carrito" @click="cerrar">
          ×
        </button>
      </div>
      <p v-if="lineas.length === 0" class="text-slate-500">Todavía no agregaste nada.</p>
      <ul class="flex grow flex-col gap-2 overflow-auto">
        <li v-for="l in lineas" :key="l.producto.id" class="flex items-center gap-2 text-sm">
          <img :src="l.producto.imagen" :alt="l.producto.nombre" class="w-12 rounded" />
          <span class="grow">{{ l.producto.nombre }} × {{ l.cantidad }}</span>
          <span>{{ formatoPrecio(l.importe) }}</span>
          <button class="text-rose-500" @click="quitar(l.producto.id)">Quitar</button>
        </li>
      </ul>
      <div v-if="lineas.length > 0" class="border-t pt-3 text-sm">
        <p>Subtotal: {{ formatoPrecio(subtotal) }}</p>
        <p>Envío: {{ envio ? formatoPrecio(envio) : 'gratis' }}</p>
        <p class="text-lg font-bold">Total: {{ formatoPrecio(total) }}</p>
        <p class="text-xs text-slate-400">IGV incluido ({{ formatoPrecio(igv) }})</p>
      </div>
    </aside>
  </template>
</template>
