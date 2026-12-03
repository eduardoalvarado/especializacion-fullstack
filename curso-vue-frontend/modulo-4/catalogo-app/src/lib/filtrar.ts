import type { Criterios, Producto } from '@/types'
import { precioFinal } from './formato'

function normalizar(texto: string) {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
}

export function filtrarProductos(productos: Producto[], criterios: Criterios) {
  const buscado = normalizar(criterios.texto.trim())
  const resultado = productos.filter(
    (p) =>
      (criterios.categoria === 'todas' || p.categoria === criterios.categoria) &&
      precioFinal(p.precio, p.descuento) <= criterios.precioMax &&
      (buscado === '' ||
        normalizar(`${p.nombre} ${p.especificaciones.marca} ${p.especificaciones.modelo}`).includes(
          buscado,
        )),
  )
  if (criterios.orden === 'precio-asc') resultado.sort((a, b) => a.precio - b.precio)
  if (criterios.orden === 'precio-desc') resultado.sort((a, b) => b.precio - a.precio)
  if (criterios.orden === 'calificacion') resultado.sort((a, b) => b.calificacion - a.calificacion)
  return resultado
}
