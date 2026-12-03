import { reactive } from 'vue'
import { onCLS, onINP, onLCP, type Metric } from 'web-vitals'

// Lo que muestra el panel de clase. Las Web Vitals (LCP, INP, CLS) llegan en la sesión 1.
export const vitales = reactive<Record<'LCP' | 'INP' | 'CLS', number | null>>({
  LCP: null,
  INP: null,
  CLS: null,
})

// Tiempos medidos dentro de la app, en milisegundos.
export const tiempos = reactive<Record<string, number>>({})

export function medir<T>(nombre: string, trabajo: () => T): T {
  const inicio = performance.now()
  const resultado = trabajo()
  tiempos[nombre] = Math.round(performance.now() - inicio)
  return resultado
}

export function iniciarMedicion() {
  const anotar = (m: Metric) => (vitales[m.name as keyof typeof vitales] = m.value)
  onLCP(anotar, { reportAllChanges: true })
  onINP(anotar, { reportAllChanges: true })
  onCLS(anotar, { reportAllChanges: true })
}
