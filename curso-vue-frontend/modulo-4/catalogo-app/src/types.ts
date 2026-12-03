export type Categoria =
  'audio' | 'computo' | 'celulares' | 'hogar' | 'cocina' | 'juegos' | 'deportes' | 'oficina'

export interface Resena {
  autor: string
  estrellas: number
  texto: string
  fecha: string
}

export interface Especificaciones {
  marca: string
  modelo: string
  garantiaMeses: number
  pesoKg: number
  dimensiones: { alto: number; ancho: number; fondo: number }
  colores: string[]
}

export interface Producto {
  id: number
  nombre: string
  categoria: Categoria
  precio: number
  descuento: number
  calificacion: number
  stock: number
  imagen: string
  especificaciones: Especificaciones
  resenas: Resena[]
}

export interface Criterios {
  texto: string
  categoria: Categoria | 'todas'
  precioMax: number
  orden: 'relevancia' | 'precio-asc' | 'precio-desc' | 'calificacion'
}
