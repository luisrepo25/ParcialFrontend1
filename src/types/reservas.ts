export interface Reservation {
  id: string
  condominio: string
  area: string
  solicitante: string
  unidad: string
  fecha: string
  fechaReserva?: string // Alias para compatibilidad
  horaInicio: string
  horaFin: string
  estado: "pendiente" | "confirmada" | "aprobada" | "cancelada" | "completada"
  proposito: string
  invitados?: number
  cantidadPersonas?: number // Alias para compatibilidad
  observaciones?: string
  fechaSolicitud: string
  costo?: number
  pagado?: boolean
  qrAcceso?: string
}

export interface Area {
  id: string
  nombre: string
  descripcion?: string
  capacidad: number
  disponible: boolean
  estado?: string
  costoPorHora?: number
  tarifaPorHora?: number // Alias para compatibilidad
  horarioInicio?: string
  horarioFin?: string
  equipamiento: string[]
  restricciones?: string[]
  diasDisponibles?: string[]
  requiereAprobacion?: boolean
}

export type ReservationStatus = Reservation["estado"]