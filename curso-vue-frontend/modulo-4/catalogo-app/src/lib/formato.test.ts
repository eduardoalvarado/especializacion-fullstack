import { describe, expect, it } from 'vitest'
import { formatoPrecio, precioFinal } from './formato'

describe('precioFinal', () => {
  it('aplica el descuento', () => {
    expect(precioFinal(100, 20)).toBe(80)
  })

  it('redondea a dos decimales', () => {
    expect(precioFinal(99.99, 15)).toBe(84.99)
  })
})

describe('formatoPrecio', () => {
  it('muestra el precio en soles', () => {
    expect(formatoPrecio(1234.5)).toContain('1,234.50')
  })
})
