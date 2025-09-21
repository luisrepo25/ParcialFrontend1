export interface EvidenceItem {
  id: string
  type: 'image' | 'video'
  url: string
  thumbnail?: string
  description?: string
  timestamp: Date
}

export interface Visitor {
  id: string
  condominio: string
  nombre: string
  documento: string
  telefono: string
  vehiculo?: string
  unidadVisita: string
  unidadDestino?: string
  fechaVisita: string
  horaEntrada: string
  horaSalida?: string
  estado: "esperando" | "autorizado" | "dentro" | "completado" | "rechazado"
  autorizadoPor: string
  observaciones?: string
  foto?: string
  qrCode?: string
}

export interface AccessLog {
  id: string
  condominio: string
  tipo: "entrada" | "salida"
  metodo: "tarjeta" | "codigo" | "reconocimiento" | "manual"
  usuario: string
  unidad: string
  ubicacion: string
  fecha: string
  hora: string
  estado: "exitoso" | "denegado" | "error"
  dispositivo: string
  visitante?: string
  vehiculo?: string
  evidencia?: string[]
}

export interface Anomaly {
  id: string
  condominio: string
  tipo: "ruido" | "parqueo" | "mascota" | "basura" | "visitante" | "otro"
  titulo: string
  descripcion: string
  ubicacion: string
  fecha: string
  hora: string
  fechaReporte: Date
  fechaCierre?: Date
  resolucion?: string
  reportadoPor: string
  estado: "abierto" | "investigando" | "resuelto" | "cerrado"
  prioridad: "baja" | "media" | "alta" | "critica"
  evidencia?: EvidenceItem[]
  asignadoA?: string
  fechaResolucion?: string
}

export type VisitorStatus = Visitor["estado"]
export type AccessStatus = AccessLog["estado"]
export type AnomalyStatus = Anomaly["estado"]
export type AnomalyPriority = Anomaly["prioridad"]