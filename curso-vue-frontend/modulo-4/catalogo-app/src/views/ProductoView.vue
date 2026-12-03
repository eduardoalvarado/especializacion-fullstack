<script setup lang="ts">
import { computed } from 'vue'
import { useCatalogoStore } from '@/stores/catalogo'
import { useCarritoStore } from '@/stores/carrito'
import { formatoPrecio, precioFinal } from '@/lib/formato'

const props = defineProps<{ id: string }>()
const catalogo = useCatalogoStore()
const carrito = useCarritoStore()
const producto = computed(() => catalogo.porId(Number(props.id)))
</script>

<template>
  <p v-if="!producto" class="text-slate-500">No encontramos ese producto.</p>
  <div v-else class="grid gap-8 md:grid-cols-2">
    <img :src="producto.imagen" :alt="producto.nombre" class="w-full rounded-2xl bg-white" />
    <div class="flex flex-col gap-4">
      <RouterLink to="/catalogo" class="text-sm text-violet-700">← Volver al catálogo</RouterLink>
      <h1 class="text-3xl font-bold">{{ producto.nombre }}</h1>
      <p class="text-2xl font-bold text-violet-700">
        {{ formatoPrecio(precioFinal(producto.precio, producto.descuento)) }}
        <span v-if="producto.descuento" class="text-base text-slate-400 line-through">
          {{ formatoPrecio(producto.precio) }}
        </span>
      </p>
      <p class="text-sm text-slate-500">
        {{ producto.stock > 0 ? `${producto.stock} en stock` : 'Agotado' }}
      </p>
      <button
        class="w-fit rounded-full bg-violet-600 px-5 py-2 font-medium text-white hover:bg-violet-700 disabled:opacity-40"
        :disabled="producto.stock === 0"
        @click="carrito.items.push(producto)"
      >
        Agregar al carrito
      </button>

      <!-- TODO(s4): «Resúmeme las reseñas» con el asistente. -->

      <dl class="grid grid-cols-2 gap-x-4 gap-y-1 rounded-xl bg-white p-4 text-sm shadow-sm">
        <dt class="text-slate-500">Marca</dt>
        <dd>{{ producto.especificaciones.marca }}</dd>
        <dt class="text-slate-500">Modelo</dt>
        <dd>{{ producto.especificaciones.modelo }}</dd>
        <dt class="text-slate-500">Garantía</dt>
        <dd>{{ producto.especificaciones.garantiaMeses }} meses</dd>
        <dt class="text-slate-500">Peso</dt>
        <dd>{{ producto.especificaciones.pesoKg }} kg</dd>
        <dt class="text-slate-500">Medidas</dt>
        <dd>
          {{ producto.especificaciones.dimensiones.alto }} ×
          {{ producto.especificaciones.dimensiones.ancho }} ×
          {{ producto.especificaciones.dimensiones.fondo }} cm
        </dd>
        <dt class="text-slate-500">Colores</dt>
        <dd>{{ producto.especificaciones.colores.join(', ') }}</dd>
      </dl>

      <section>
        <h2 class="mb-2 font-bold">Reseñas ({{ producto.calificacion }} ★)</h2>
        <ul class="flex flex-col gap-2">
          <li
            v-for="(r, i) in producto.resenas"
            :key="i"
            class="rounded-lg bg-white p-3 text-sm shadow-sm"
          >
            <p class="font-medium">
              {{ r.autor }} · <span class="text-amber-500">{{ '★'.repeat(r.estrellas) }}</span>
            </p>
            <p class="text-slate-600">{{ r.texto }}</p>
            <p class="text-xs text-slate-400">{{ r.fecha }}</p>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>
