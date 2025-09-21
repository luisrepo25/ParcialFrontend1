export interface DashboardKPI {
  value: string
  change: string
  changeType: "positive" | "negative" | "neutral"
}

export interface DashboardKPIs {
  morosidad: DashboardKPI
  ingresos: DashboardKPI
  incidentes: DashboardKPI
  ocupacion: DashboardKPI
}

export interface ChartDataPoint {
  mes?: string
  tipo?: string
  area?: string
  ingresos?: number
  egresos?: number
  cantidad?: number
  reservas?: number
}

export interface PieChartData {
  name: string
  value: number
  fill: string
}

export interface DashboardData {
  kpis: DashboardKPIs
  ingresosVsEgresos: ChartDataPoint[]
  incidentesPorTipo: ChartDataPoint[]
  reservasPorArea: ChartDataPoint[]
  estadosFacturas: PieChartData[]
}