export const ESTADOS_USUARIO = {
  ACTIVO: 'activo',
  INACTIVO: 'inactivo'
} as const

export const ESTADOS_UNIDAD = {
  OCUPADA: 'ocupada',
  VACANTE: 'vacante',
  MANTENIMIENTO: 'mantenimiento'
} as const

export const ESTADOS_PAGO = {
  AL_DIA: 'al-dia',
  MOROSO: 'moroso',
  PENDIENTE: 'pendiente'
} as const

export const ESTADOS_FACTURA = {
  EMITIDA: 'emitida',
  PARCIAL: 'parcial',
  PAGADA: 'pagada',
  VENCIDA: 'vencida'
} as const

export const ESTADOS_EXPENSA = {
  BORRADOR: 'borrador',
  EMITIDA: 'emitida',
  VENCIDA: 'vencida'
} as const

export const METODOS_PAGO = {
  TRANSFERENCIA: 'transferencia',
  EFECTIVO: 'efectivo',
  CHEQUE: 'cheque',
  TARJETA: 'tarjeta'
} as const

export const ESTADOS_PAGO_FINANCIERO = {
  PENDIENTE: 'pendiente',
  CONFIRMADO: 'confirmado',
  RECHAZADO: 'rechazado'
} as const