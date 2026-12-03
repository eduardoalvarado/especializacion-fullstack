<script setup lang="ts" vapor>
import type { Producto } from '@/types'
import FilaLab from '@/components/FilaLab.vue'
defineProps<{ filas: Producto[] }>()
</script>

<template>
  <ul class="rounded-xl bg-white p-4 shadow-sm">
    <FilaLab v-for="p in filas" :key="p.id" :producto="p" />
  </ul>
</template>
