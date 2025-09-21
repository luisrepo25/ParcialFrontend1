"use client"

import { useState, useMemo } from 'react'
import { mockInvoices, mockPayments, mockExpenses } from '@/mocks'
import type { Invoice, Payment, Expense } from '@/types'

export function useFinanzas(selectedCondominio: string) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const facturas = useMemo(() => {
    return mockInvoices.filter(factura => factura.condominio === selectedCondominio)
  }, [selectedCondominio])

  const pagos = useMemo(() => {
    return mockPayments.filter(pago => pago.condominio === selectedCondominio)
  }, [selectedCondominio])

  const expensas = useMemo(() => {
    return mockExpenses.filter(expensa => expensa.condominio === selectedCondominio)
  }, [selectedCondominio])

  const estadisticasFacturas = useMemo(() => {
    const total = facturas.length
    const pagadas = facturas.filter(f => f.estado === 'pagada').length
    const pendientes = facturas.filter(f => f.estado === 'emitida').length
    const vencidas = facturas.filter(f => f.estado === 'vencida').length
    const parciales = facturas.filter(f => f.estado === 'parcial').length

    const montoTotal = facturas.reduce((sum, f) => sum + f.monto, 0)
    const montoPagado = facturas.reduce((sum, f) => sum + f.montoPagado, 0)
    const saldoPendiente = facturas.reduce((sum, f) => sum + f.saldoPendiente, 0)

    return {
      total,
      pagadas,
      pendientes,
      vencidas,
      parciales,
      montoTotal,
      montoPagado,
      saldoPendiente,
      porcentajeCobrado: montoTotal > 0 ? Math.round((montoPagado / montoTotal) * 100) : 0,
    }
  }, [facturas])

  const estadisticasPagos = useMemo(() => {
    const total = pagos.length
    const confirmados = pagos.filter(p => p.estado === 'confirmado').length
    const pendientes = pagos.filter(p => p.estado === 'pendiente').length
    const rechazados = pagos.filter(p => p.estado === 'rechazado').length

    const montoTotal = pagos.reduce((sum, p) => sum + p.monto, 0)

    const pagosPorMetodo = pagos.reduce((acc, pago) => {
      acc[pago.metodoPago] = (acc[pago.metodoPago] || 0) + 1
      return acc
    }, {} as Record<string, number>)

    return {
      total,
      confirmados,
      pendientes,
      rechazados,
      montoTotal,
      pagosPorMetodo,
    }
  }, [pagos])

  const buscarFacturas = (query: string) => {
    if (!query.trim()) return facturas
    
    const queryLower = query.toLowerCase()
    return facturas.filter(factura =>
      factura.unidad.toLowerCase().includes(queryLower) ||
      factura.propietario.toLowerCase().includes(queryLower) ||
      factura.concepto.toLowerCase().includes(queryLower)
    )
  }

  const filtrarFacturasPorEstado = (estado: string) => {
    return facturas.filter(factura => factura.estado === estado)
  }

  const filtrarPagosPorMetodo = (metodo: string) => {
    return pagos.filter(pago => pago.metodoPago === metodo)
  }

  const filtrarPagosPorEstado = (estado: string) => {
    return pagos.filter(pago => pago.estado === estado)
  }

  return {
    facturas,
    pagos,
    expensas,
    estadisticasFacturas,
    estadisticasPagos,
    isLoading,
    error,
    buscarFacturas,
    filtrarFacturasPorEstado,
    filtrarPagosPorMetodo,
    filtrarPagosPorEstado,
  }
}