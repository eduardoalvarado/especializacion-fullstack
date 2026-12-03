import { describe, expect, it } from 'vitest'
import { filtrarProductos } from './filtrar'
import type { Criterios, Especificaciones, Producto } from '@/types'

type DatosProducto = Partial<Omit<Producto, 'especificaciones'>> & {
  id: number
  especificaciones?: Partial<Especificaciones>
}

function producto(datos: DatosProducto): Producto {
  return {
    nombre: `Producto ${datos.id}`,
    categoria: 'audio',
    precio: 100,
    descuento: 0,
    calificacion: 3,
    stock: 10,
    imagen: '/productos/audio.svg',
    resenas: [],
    ...datos,
    especificaciones: {
      marca: 'Andina',
      modelo: `AN-${datos.id}`,
      garantiaMeses: 12,
      pesoKg: 1,
      dimensiones: { alto: 10, ancho: 10, fondo: 10 },
      colores: ['negro'],
      ...datos.especificaciones,
    },
  }
}

function criterios(datos: Partial<Criterios> = {}): Criterios {
  return { texto: '', categoria: 'todas', precioMax: 5000, orden: 'relevancia', ...datos }
}

const ids = (lista: Producto[]) => lista.map((p) => p.id)

const productos = [
  producto({
    id: 1,
    nombre: 'Audífonos Nova Pro',
    categoria: 'audio',
    precio: 300,
    calificacion: 4.3,
  }),
  producto({
    id: 2,
    nombre: 'Laptop Kallpa Max',
    categoria: 'computo',
    precio: 4000,
    calificacion: 3.7,
  }),
  producto({
    id: 3,
    nombre: 'Cafetera Inti Lite',
    categoria: 'cocina',
    precio: 200,
    calificacion: 5,
    especificaciones: { marca: 'Pacífico', modelo: 'PA-1203' },
  }),
  producto({
    id: 4,
    nombre: 'Parlante Lumo Air',
    categoria: 'audio',
    precio: 1000,
    calificacion: 2,
  }),
]

describe('filtrarProductos', () => {
  it('sin criterios devuelve todos en el orden original', () => {
    expect(ids(filtrarProductos(productos, criterios()))).toEqual([1, 2, 3, 4])
  })

  it('no modifica la lista original', () => {
    filtrarProductos(productos, criterios({ orden: 'precio-desc' }))
    expect(ids(productos)).toEqual([1, 2, 3, 4])
  })

  it('devuelve una lista vacía si no hay productos', () => {
    expect(filtrarProductos([], criterios())).toEqual([])
  })

  describe('categoría', () => {
    it('filtra por la categoría elegida', () => {
      expect(ids(filtrarProductos(productos, criterios({ categoria: 'audio' })))).toEqual([1, 4])
    })

    it('devuelve vacío si ninguna coincide', () => {
      expect(filtrarProductos(productos, criterios({ categoria: 'juegos' }))).toEqual([])
    })
  })

  describe('precio máximo', () => {
    it('incluye los productos con precio igual al máximo', () => {
      expect(ids(filtrarProductos(productos, criterios({ precioMax: 300 })))).toEqual([1, 3])
    })

    it('compara contra el precio con descuento', () => {
      const conDescuento = producto({ id: 9, precio: 1000, descuento: 40 }) // queda en 600
      expect(filtrarProductos([conDescuento], criterios({ precioMax: 600 }))).toHaveLength(1)
      expect(filtrarProductos([conDescuento], criterios({ precioMax: 550 }))).toHaveLength(0)
    })
  })

  describe('texto', () => {
    it('busca en el nombre sin importar mayúsculas', () => {
      expect(ids(filtrarProductos(productos, criterios({ texto: 'LAPTOP' })))).toEqual([2])
    })

    it('ignora las tildes en el texto y en el producto', () => {
      expect(ids(filtrarProductos(productos, criterios({ texto: 'audifonos' })))).toEqual([1])
      expect(ids(filtrarProductos(productos, criterios({ texto: 'pacífico' })))).toEqual([3])
      expect(ids(filtrarProductos(productos, criterios({ texto: 'pacifico' })))).toEqual([3])
    })

    it('busca también en la marca y el modelo', () => {
      expect(ids(filtrarProductos(productos, criterios({ texto: 'pa-1203' })))).toEqual([3])
      expect(ids(filtrarProductos(productos, criterios({ texto: 'andina' })))).toEqual([1, 2, 4])
    })

    it('ignora los espacios al inicio y al final', () => {
      expect(ids(filtrarProductos(productos, criterios({ texto: '  cafetera  ' })))).toEqual([3])
    })

    it('un texto de solo espacios no filtra nada', () => {
      expect(filtrarProductos(productos, criterios({ texto: '   ' }))).toHaveLength(4)
    })
  })

  it('combina todos los criterios', () => {
    const resultado = filtrarProductos(
      productos,
      criterios({ texto: 'andina', categoria: 'audio', precioMax: 500 }),
    )
    expect(ids(resultado)).toEqual([1])
  })

  describe('orden', () => {
    it('precio-asc ordena de menor a mayor precio', () => {
      expect(ids(filtrarProductos(productos, criterios({ orden: 'precio-asc' })))).toEqual([
        3, 1, 4, 2,
      ])
    })

    it('precio-desc ordena de mayor a menor precio', () => {
      expect(ids(filtrarProductos(productos, criterios({ orden: 'precio-desc' })))).toEqual([
        2, 4, 1, 3,
      ])
    })

    it('calificacion ordena de mejor a peor calificado', () => {
      expect(ids(filtrarProductos(productos, criterios({ orden: 'calificacion' })))).toEqual([
        3, 1, 2, 4,
      ])
    })
  })
})
