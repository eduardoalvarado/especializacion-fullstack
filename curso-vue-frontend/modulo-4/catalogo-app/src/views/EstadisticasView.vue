<script setup lang="ts">
import { onBeforeUnmount, onMounted, useTemplateRef } from 'vue'
import * as echarts from 'echarts/core'
import { BarChart, PieChart } from 'echarts/charts'
import { GridComponent } from 'echarts/components'
import { CanvasRenderer } from 'echarts/renderers'
import { useCatalogoStore } from '@/stores/catalogo'

echarts.use([BarChart, PieChart, GridComponent, CanvasRenderer])

const catalogo = useCatalogoStore()
const porCategoria = useTemplateRef('porCategoria')
const porPrecio = useTemplateRef('porPrecio')
const graficos: echarts.ECharts[] = []

onMounted(() => {
  const conteo = new Map<string, number>()
  const rangos = [0, 0, 0, 0, 0]
  for (const p of catalogo.productos) {
    conteo.set(p.categoria, (conteo.get(p.categoria) ?? 0) + 1)
    rangos[Math.min(4, Math.floor(p.precio / 1000))]!++
  }

  const g1 = echarts.init(porCategoria.value!)
  g1.setOption({
    xAxis: { type: 'category', data: [...conteo.keys()] },
    yAxis: { type: 'value' },
    series: [{ type: 'bar', data: [...conteo.values()], itemStyle: { color: '#7c3aed' } }],
  })
  const g2 = echarts.init(porPrecio.value!)
  g2.setOption({
    series: [
      {
        type: 'pie',
        radius: ['40%', '70%'],
        data: ['< S/ 1000', 'S/ 1000–1999', 'S/ 2000–2999', 'S/ 3000–3999', '≥ S/ 4000'].map(
          (name, i) => ({ name, value: rangos[i] }),
        ),
      },
    ],
  })
  graficos.push(g1, g2)
})
onBeforeUnmount(() => graficos.forEach((g) => g.dispose()))
</script>

<template>
  <h1 class="mb-6 text-2xl font-bold">Estadísticas del catálogo</h1>
  <div class="grid gap-6 md:grid-cols-2">
    <section class="rounded-xl bg-white p-4 shadow-sm">
      <h2 class="font-semibold">Productos por categoría</h2>
      <div ref="porCategoria" class="h-72"></div>
    </section>
    <section class="rounded-xl bg-white p-4 shadow-sm">
      <h2 class="font-semibold">Productos por rango de precio</h2>
      <div ref="porPrecio" class="h-72"></div>
    </section>
  </div>
</template>
