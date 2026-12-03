<script setup lang="ts">
import { ref } from 'vue'

const abierto = ref(false)
</script>

<template>
  <button
    class="fixed right-6 bottom-6 z-20 rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-lg hover:bg-slate-700"
    @click="abierto = !abierto"
  >
    ✨ Asistente
  </button>
  <!-- TODO(s4): chat con el asistente de compras (streaming desde vitrina-ia). -->
  <div
    v-if="abierto"
    class="fixed right-6 bottom-20 z-20 w-80 rounded-2xl bg-white p-5 text-sm text-slate-500 shadow-xl"
  >
    Muy pronto podrás pedirle recomendaciones al asistente de Vitrina.
  </div>
</template>
