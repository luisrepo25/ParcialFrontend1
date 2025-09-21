"use client"

import { useState, useMemo } from 'react'
import { getMockUsers } from '@/mocks'
import type { User } from '@/types'

export function useUsuarios(selectedCondominio: string) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const usuarios = useMemo(() => {
    return getMockUsers(selectedCondominio)
  }, [selectedCondominio])

  const usuariosPorRol = useMemo(() => {
    return usuarios.reduce((acc, usuario) => {
      if (!acc[usuario.rol]) {
        acc[usuario.rol] = []
      }
      acc[usuario.rol].push(usuario)
      return acc
    }, {} as Record<string, User[]>)
  }, [usuarios])

  const estadisticas = useMemo(() => {
    const total = usuarios.length
    const activos = usuarios.filter(u => u.estado === 'activo').length
    const propietarios = usuarios.filter(u => u.rol === 'propietario').length
    const inquilinos = usuarios.filter(u => u.rol === 'inquilino').length

    return {
      total,
      activos,
      inactivos: total - activos,
      propietarios,
      inquilinos,
      administradores: usuarios.filter(u => u.rol === 'admin').length,
      guardias: usuarios.filter(u => u.rol === 'guardia').length,
    }
  }, [usuarios])

  const buscarUsuarios = (query: string) => {
    if (!query.trim()) return usuarios
    
    const queryLower = query.toLowerCase()
    return usuarios.filter(usuario =>
      usuario.nombre.toLowerCase().includes(queryLower) ||
      usuario.email.toLowerCase().includes(queryLower) ||
      usuario.unidad.toLowerCase().includes(queryLower) ||
      usuario.documentoIdentidad.includes(query)
    )
  }

  const filtrarPorRol = (rol: string) => {
    return usuarios.filter(usuario => usuario.rol === rol)
  }

  const filtrarPorEstado = (estado: string) => {
    return usuarios.filter(usuario => usuario.estado === estado)
  }

  return {
    usuarios,
    usuariosPorRol,
    estadisticas,
    isLoading,
    error,
    buscarUsuarios,
    filtrarPorRol,
    filtrarPorEstado,
  }
}