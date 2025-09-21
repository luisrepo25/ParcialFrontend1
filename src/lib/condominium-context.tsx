"use client"

import * as React from "react"
import type { CondominiumContextValue, CondominiumId } from "@/types"

const CondominiumContext = React.createContext<CondominiumContextValue | undefined>(undefined)

export function CondominiumProvider({ children }: { children: React.ReactNode }) {
  const [selectedCondominio, setSelectedCondominio] = React.useState<CondominiumId>("los-vecinos-ruidosos")

  const condominios = [
    {
      id: "los-vecinos-ruidosos" as CondominiumId,
      nombre: "Los Vecinos Ruidosos",
      direccion: "Av. Principal 123, Ciudad",
      totalUnidades: 48,
      administrador: "María González",
    },
    {
      id: "villa-verde" as CondominiumId,
      nombre: "Villa Verde",
      direccion: "Calle Verde 456, Ciudad",
      totalUnidades: 32,
      administrador: "Carlos Rodríguez",
    },
  ]

  return (
    <CondominiumContext.Provider value={{ selectedCondominio, setSelectedCondominio, condominios }}>
      {children}
    </CondominiumContext.Provider>
  )
}

export function useCondominium() {
  const context = React.useContext(CondominiumContext)
  if (context === undefined) {
    throw new Error("useCondominium must be used within a CondominiumProvider")
  }
  return context
}
