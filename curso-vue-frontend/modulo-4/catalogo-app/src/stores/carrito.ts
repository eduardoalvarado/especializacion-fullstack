import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Producto } from '@/types'

export const useCarritoStore = defineStore('carrito', () => {
  const items = ref<Producto[]>([])
  const abierto = ref(false)
  return { items, abierto }
})
