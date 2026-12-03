import type { Categoria, Producto, Resena } from '@/types'

// Generador con semilla: todos los alumnos ven exactamente los mismos productos.
function aleatorio(semilla: number) {
  let a = semilla
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const CATEGORIAS: Record<Categoria, string[]> = {
  audio: ['Audífonos', 'Parlante', 'Barra de sonido', 'Micrófono', 'Tornamesa'],
  computo: ['Laptop', 'Monitor', 'Teclado', 'Mouse', 'Disco SSD'],
  celulares: ['Celular', 'Cargador', 'Funda', 'Reloj inteligente', 'Tablet'],
  hogar: ['Lámpara', 'Sillón', 'Alfombra', 'Ventilador', 'Purificador'],
  cocina: ['Licuadora', 'Freidora de aire', 'Cafetera', 'Sartén', 'Hervidor'],
  juegos: ['Consola', 'Control', 'Juego de mesa', 'Silla gamer', 'Volante'],
  deportes: ['Bicicleta', 'Pelota', 'Mancuernas', 'Mat de yoga', 'Zapatillas'],
  oficina: ['Escritorio', 'Silla ergonómica', 'Impresora', 'Organizador', 'Pizarra'],
}
const MARCAS = ['Andina', 'Nova', 'Kallpa', 'Pacífico', 'Inti', 'Vértice', 'Lumo', 'Quipu']
const ADJETIVOS = ['Pro', 'Max', 'Lite', 'Plus', 'Mini', 'Ultra', 'Air', 'Neo']
const COLORES = ['negro', 'blanco', 'gris', 'azul', 'rojo', 'verde', 'arena']
const AUTORES = ['Lucía', 'Mateo', 'Valeria', 'Diego', 'Camila', 'Andrés', 'Rosa', 'Jorge']
const COMENTARIOS = [
  'Llegó rápido y funciona tal como dice la descripción.',
  'Buena calidad por el precio, lo volvería a comprar.',
  'Cumple, aunque esperaba un mejor acabado.',
  'Excelente, superó mis expectativas.',
  'El empaque llegó dañado, pero el producto está bien.',
]

export function generarProductos(cantidad: number): Producto[] {
  const azar = aleatorio(2026)
  const elegir = <T>(lista: readonly T[]): T => lista[Math.floor(azar() * lista.length)]!
  const categorias = Object.keys(CATEGORIAS) as Categoria[]

  return Array.from({ length: cantidad }, (_, i) => {
    const categoria = elegir(categorias)
    const marca = elegir(MARCAS)
    const resenas: Resena[] = Array.from({ length: 3 }, () => ({
      autor: elegir(AUTORES),
      estrellas: 1 + Math.floor(azar() * 5),
      texto: elegir(COMENTARIOS),
      fecha: `2026-${String(1 + Math.floor(azar() * 12)).padStart(2, '0')}-${String(1 + Math.floor(azar() * 28)).padStart(2, '0')}`,
    }))
    return {
      id: i + 1,
      nombre: `${elegir(CATEGORIAS[categoria])} ${marca} ${elegir(ADJETIVOS)} ${100 + (i % 900)}`,
      categoria,
      precio: Math.round(20 + azar() * 4980),
      descuento: azar() < 0.3 ? elegir([10, 15, 20, 30, 40]) : 0,
      calificacion: Math.round((resenas.reduce((s, r) => s + r.estrellas, 0) / 3) * 10) / 10,
      stock: Math.floor(azar() * 60),
      imagen: `/productos/${categoria}.svg`,
      especificaciones: {
        marca,
        modelo: `${marca.slice(0, 2).toUpperCase()}-${1000 + i}`,
        garantiaMeses: elegir([6, 12, 24]),
        pesoKg: Math.round(azar() * 200) / 10,
        dimensiones: {
          alto: Math.round(5 + azar() * 95),
          ancho: Math.round(5 + azar() * 95),
          fondo: Math.round(5 + azar() * 95),
        },
        colores: [elegir(COLORES), elegir(COLORES)],
      },
      resenas,
    }
  })
}
