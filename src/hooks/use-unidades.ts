"use client"

import { useState, useMemo } from 'react'
import { getMockUnits } from '@/mocks'
import type { Unit } from '@/types'

export function useUnidades(selectedCondominio: string) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const unidades = useMemo(() => {
    return getMockUnits(selectedCondominio)
  }, [selectedCondominio])

  const unidadesPorTorre = useMemo(() => {
    return unidades.reduce((acc, unidad) => {
      if (!acc[unidad.torre]) {
        acc[unidad.torre] = []
      }
      acc[unidad.torre].push(unidad)
      return acc
    }, {} as Record<string, Unit[]>)
  }, [unidades])

  const estadisticas = useMemo(() => {
    const total = unidades.length
    const ocupadas = unidades.filter(u => u.estado === 'ocupada').length
    const vacantes = unidades.filter(u => u.estado === 'vacante').length
    const mantenimiento = unidades.filter(u => u.estado === 'mantenimiento').length
    
    const alDia = unidades.filter(u => u.estadoPago === 'al-dia').length
    const morosos = unidades.filter(u => u.estadoPago === 'moroso').length
    const pendientes = unidades.filter(u => u.estadoPago === 'pendiente').length

    const areaTotal = unidades.reduce((sum, u) => sum + u.area, 0)
    const areaPromedio = total > 0 ? areaTotal / total : 0

    return {
      total,
      ocupadas,
      vacantes,
      mantenimiento,
      alDia,
      morosos,
      pendientes,
      areaTotal,
      areaPromedio: Math.round(areaPromedio),
      ocupacionPorcentaje: total > 0 ? Math.round((ocupadas / total) * 100) : 0,
    }
  }, [unidades])

  const buscarUnidades = (query: string) => {
    if (!query.trim()) return unidades
    
    const queryLower = query.toLowerCase()
    return unidades.filter(unidad =>
      unidad.numero.toLowerCase().includes(queryLower) ||
      unidad.torre.toLowerCase().includes(queryLower) ||
      unidad.propietario.toLowerCase().includes(queryLower) ||
      unidad.inquilino?.toLowerCase().includes(queryLower) ||
      unidad.tipo.toLowerCase().includes(queryLower)
    )
  }

  const filtrarPorEstado = (estado: string) => {
    return unidades.filter(unidad => unidad.estado === estado)
  }

  const filtrarPorEstadoPago = (estadoPago: string) => {
    return unidades.filter(unidad => unidad.estadoPago === estadoPago)
  }

  const filtrarPorTorre = (torre: string) => {
    return unidades.filter(unidad => unidad.torre === torre)
  }

  return {
    unidades,
    unidadesPorTorre,
    estadisticas,
    isLoading,
    error,
    buscarUnidades,
    filtrarPorEstado,
    filtrarPorEstadoPago,
    filtrarPorTorre,
  }
}