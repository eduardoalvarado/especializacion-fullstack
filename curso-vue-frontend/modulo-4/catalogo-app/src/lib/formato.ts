const soles = new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' })

export function formatoPrecio(valor: number) {
  return soles.format(valor)
}

export function precioFinal(precio: number, descuento: number) {
  return Math.round(precio * (1 - descuento / 100) * 100) / 100
}
