<script setup lang="ts" vapor>
import { computed } from 'vue'
import { formatoPrecio } from '@/lib/formato'
import type { Producto } from '@/types'

const props = defineProps<{ producto: Producto }>()
const etiqueta = computed(() => (props.producto.stock > 0 ? 'Disponible' : 'Agotado'))
</script>

<template>
  <li class="flex justify-between border-b border-slate-100 py-1 text-sm">
    <span>{{ producto.id }} · {{ producto.nombre }}</span>
    <span>{{ formatoPrecio(producto.precio) }} · {{ etiqueta }}</span>
  </li>
</template>
