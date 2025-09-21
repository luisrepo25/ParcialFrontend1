export interface Unit {
  id: string
  condominio: string
  numero: string
  torre: string
  piso: number
  tipo: string
  area: number
  propietario: string
  inquilino: string | null
  estado: "ocupada" | "vacante" | "mantenimiento"
  valorExpensa: number
  fechaUltimoPago: string
  estadoPago: "al-dia" | "moroso" | "pendiente"
  observaciones: string
}

export type UnitStatus = Unit["estado"]
export type PaymentStatus = Unit["estadoPago"]