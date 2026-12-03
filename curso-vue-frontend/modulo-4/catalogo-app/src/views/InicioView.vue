<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useCatalogoStore } from '@/stores/catalogo'
import TarjetaProducto from '@/components/TarjetaProducto.vue'
import FranjaPromo from '@/components/FranjaPromo.vue'

const catalogo = useCatalogoStore()
const destacados = computed(() => catalogo.productos.filter((p) => p.descuento >= 30).slice(0, 8))

// La promoción «llega del servidor» un rato después de pintar la página.
const promo = ref(false)
onMounted(() => setTimeout(() => (promo.value = true), 1500))
</script>

<template>
  <section class="relative overflow-hidden rounded-2xl">
    <img
      src="/banner.webp"
      alt="Ofertas de temporada"
      width="1200"
      height="450"
      fetchpriority="high"
      class="w-full"
    />
    <div class="absolute inset-0 flex flex-col justify-center gap-3 p-10 text-white">
      <h1 class="text-4xl font-bold drop-shadow md:text-5xl">Ofertas de temporada</h1>
      <p class="max-w-md text-lg drop-shadow">Hasta 40 % de descuento en tecnología y hogar.</p>
      <RouterLink
        to="/catalogo"
        class="w-fit rounded-full bg-white px-5 py-2 font-semibold text-violet-700 hover:bg-violet-50"
      >
        Ver catálogo
      </RouterLink>
    </div>
  </section>

  <div class="flow-root min-h-28">
    <FranjaPromo v-if="promo" />
  </div>

  <h2 class="mt-8 mb-4 text-2xl font-bold">Destacados</h2>
  <div class="grid grid-cols-2 gap-4 md:grid-cols-4">
    <TarjetaProducto
      v-for="p in destacados"
      :key="p.id"
      :producto="p"
      :favorito="catalogo.favoritos.has(p.id)"
      @favorito="catalogo.alternarFavorito(p.id)"
    />
  </div>
</template>
