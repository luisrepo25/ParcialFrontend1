import type { DashboardData } from '@/types'

export const dashboardData: DashboardData = {
  kpis: {
    morosidad: {
      value: "8.5%",
      change: "-2.1%",
      changeType: "positive",
    },
    ingresos: {
      value: "+$45,231",
      change: "+12.5%",
      changeType: "positive",
    },
    incidentes: {
      value: "23",
      change: "-8.2%",
      changeType: "positive",
    },
    ocupacion: {
      value: "87%",
      change: "+3.4%",
      changeType: "positive",
    },
  },
  ingresosVsEgresos: [
    { mes: "Jul", ingresos: 42000, egresos: 38000 },
    { mes: "Ago", ingresos: 45000, egresos: 41000 },
    { mes: "Sep", ingresos: 48000, egresos: 39000 },
    { mes: "Oct", ingresos: 46000, egresos: 42000 },
    { mes: "Nov", ingresos: 49000, egresos: 40000 },
    { mes: "Dic", ingresos: 52000, egresos: 43000 },
  ],
  incidentesPorTipo: [
    { tipo: "Ruido", cantidad: 8 },
    { tipo: "Parqueo", cantidad: 5 },
    { tipo: "Mascotas", cantidad: 3 },
    { tipo: "Basura", cantidad: 4 },
    { tipo: "Visitantes", cantidad: 3 },
  ],
  reservasPorArea: [
    { area: "Salón", reservas: 12 },
    { area: "Piscina", reservas: 8 },
    { area: "Gimnasio", reservas: 15 },
    { area: "BBQ", reservas: 6 },
    { area: "Cancha", reservas: 9 },
  ],
  estadosFacturas: [
    { name: "Pagadas", value: 45, fill: "hsl(var(--chart-1))" },
    { name: "Pendientes", value: 23, fill: "hsl(var(--chart-2))" },
    { name: "Vencidas", value: 12, fill: "hsl(var(--chart-3))" },
    { name: "Parciales", value: 8, fill: "hsl(var(--chart-4))" },
  ],
}