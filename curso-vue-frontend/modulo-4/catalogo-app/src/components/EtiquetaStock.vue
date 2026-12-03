<script setup lang="ts">
defineProps<{ stock: number }>()
</script>

<template>
  <p v-if="stock === 0" class="text-xs font-medium text-slate-400">Agotado</p>
  <p v-else-if="stock <= 5" class="text-xs font-medium text-amber-600">
    {{ stock === 1 ? 'Queda 1 producto' : `Quedan ${stock} productos` }}
  </p>
</template>
