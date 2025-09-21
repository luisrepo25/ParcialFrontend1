import { format, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'

export function formatearFecha(fecha: string, formato: string = 'dd/MM/yyyy'): string {
  try {
    const date = typeof fecha === 'string' ? parseISO(fecha) : fecha
    return format(date, formato, { locale: es })
  } catch (error) {
    console.error('Error al formatear fecha:', error)
    return fecha
  }
}

export function formatearFechaRelativa(fecha: string): string {
  try {
    const date = parseISO(fecha)
    const now = new Date()
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24))
    
    if (diffInDays === 0) return 'Hoy'
    if (diffInDays === 1) return 'Ayer'
    if (diffInDays < 7) return `Hace ${diffInDays} días`
    if (diffInDays < 30) return `Hace ${Math.floor(diffInDays / 7)} semanas`
    
    return formatearFecha(fecha)
  } catch (error) {
    return formatearFecha(fecha)
  }
}

export function calcularDiferenciaDias(fecha1: string, fecha2: string): number {
  try {
    const date1 = parseISO(fecha1)
    const date2 = parseISO(fecha2)
    return Math.floor((date2.getTime() - date1.getTime()) / (1000 * 60 * 60 * 24))
  } catch (error) {
    return 0
  }
}