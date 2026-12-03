import { defineStore } from 'pinia'
import { ref, shallowRef } from 'vue'
import { generarProductos } from '@/datos/generar'
import { medir } from '@/medicion/metricas'
import type { Producto } from '@/types'

export const useCatalogoStore = defineStore('catalogo', () => {
  const cantidad = ref(10_000)
  const productos = shallowRef<Producto[]>([])
  const favoritos = ref(new Set<number>())

  function cargar(nueva = cantidad.value) {
    cantidad.value = nueva
    medir('carga', () => {
      productos.value = generarProductos(nueva)
    })
  }

  function porId(id: number) {
    return productos.value.find((p) => p.id === id)
  }

  function alternarFavorito(id: number) {
    if (favoritos.value.has(id)) favoritos.value.delete(id)
    else favoritos.value.add(id)
  }

  return { cantidad, productos, favoritos, cargar, porId, alternarFavorito }
})
