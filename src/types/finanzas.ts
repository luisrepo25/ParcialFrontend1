export interface Expense {
  id: string
  concepto: string
  descripcion: string
  valorPorM2: number
  fechaGeneracion: string
  estado: "borrador" | "emitida" | "vencida"
  condominio: "los-vecinos-ruidosos" | "villa-verde"
  totalUnidades: number
  totalMonto: number
}

export interface Invoice {
  id: string
  unidad: string
  propietario: string
  concepto: string
  monto: number
  fechaEmision: string
  fechaVencimiento: string
  estado: "emitida" | "parcial" | "pagada" | "vencida"
  condominio: "los-vecinos-ruidosos" | "villa-verde"
  montoPagado: number
  saldoPendiente: number
}

export interface Payment {
  id: string
  facturaId: string
  unidad: string
  propietario: string
  monto: number
  fechaPago: string
  metodoPago: "transferencia" | "efectivo" | "cheque" | "tarjeta"
  referencia: string
  estado: "pendiente" | "confirmado" | "rechazado"
  condominio: "los-vecinos-ruidosos" | "villa-verde"
}

export type ExpenseStatus = Expense["estado"]
export type InvoiceStatus = Invoice["estado"]
export type PaymentMethod = Payment["metodoPago"]
export type PaymentStatusFinancial = Payment["estado"]