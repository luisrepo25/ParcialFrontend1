import { EvidenceItem } from "./seguridad"

export interface MaintenanceRequest {
  id: string
  condominio: string
  tipo: "plomeria" | "electricidad" | "pintura" | "jardineria" | "limpieza" | "otro"
  categoria?: string // alias para tipo
  titulo: string
  descripcion: string
  ubicacion: string
  unidad?: string // unidad afectada
  prioridad: "baja" | "media" | "alta" | "critica"
  estado: "pendiente" | "asignado" | "en-progreso" | "completado" | "cancelado"
  fechaSolicitud: Date
  fechaAsignacion?: Date
  fechaCompletado?: Date
  solicitante: string
  asignadoA?: string
  costoEstimado?: number
  costoReal?: number
  evidencia?: EvidenceItem[]
  observaciones?: string
}

export interface MaintenanceTask {
  id: string
  condominio: string
  tipo: "preventivo" | "correctivo" | "emergencia"
  titulo: string
  descripcion: string
  ubicacion: string
  frecuencia?: "diaria" | "semanal" | "mensual" | "trimestral" | "anual"
  prioridad: "baja" | "media" | "alta" | "critica"
  estado: "pendiente" | "asignada" | "en-progreso" | "completado" | "cancelado" | "vencido" | "pausada"
  fechaCreacion: Date
  fechaAsignacion?: Date
  fechaInicio?: Date
  fechaVencimiento: Date
  fechaCompletado?: Date
  asignadoA: string
  tecnico?: string
  costoEstimado?: number
  costoReal?: number
  costo?: number
  horasEstimadas?: number
  horasReales?: number
  materiales?: string[]
  evidencia?: EvidenceItem[]
  evidenciasAntes?: EvidenceItem[]
  evidenciasDespues?: EvidenceItem[]
  observaciones?: string
  instrucciones?: string
}

export type MaintenanceRequestStatus = MaintenanceRequest["estado"]
export type MaintenanceTaskStatus = MaintenanceTask["estado"]
export type MaintenancePriority = MaintenanceRequest["prioridad"]
export type MaintenanceType = MaintenanceRequest["tipo"]
export type TaskType = MaintenanceTask["tipo"]
export type TaskFrequency = NonNullable<MaintenanceTask["frecuencia"]>