export function formatearMoneda(monto: number, moneda: string = 'USD'): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: moneda,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(monto)
}

export function formatearPorcentaje(valor: number, decimales: number = 1): string {
  return new Intl.NumberFormat('es-ES', {
    style: 'percent',
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  }).format(valor / 100)
}

export function formatearNumero(numero: number): string {
  return new Intl.NumberFormat('es-ES').format(numero)
}