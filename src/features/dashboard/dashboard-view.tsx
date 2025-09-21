"use client"

import { KpiCard, ChartCard } from "@/components/comunes"
import { dashboardData } from "@/mocks"
import { TrendingDown, DollarSign, AlertTriangle, Users } from "lucide-react"
import {
  LineChart as RechartsLineChart,
  Line,
  BarChart as RechartsBarChart,
  Bar,
  PieChart as RechartsPieChart,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"

export function DashboardView() {
  const { kpis, ingresosVsEgresos, incidentesPorTipo, reservasPorArea, estadosFacturas } = dashboardData

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-balance">Dashboard</h1>
        <p className="text-muted-foreground">Resumen general del condominio seleccionado</p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Morosidad"
          value={kpis.morosidad.value}
          change={kpis.morosidad.change}
          changeType={kpis.morosidad.changeType}
          icon={<TrendingDown className="h-4 w-4" />}
        />

        <KpiCard
          title="Ingresos vs Egresos"
          value={kpis.ingresos.value}
          change={kpis.ingresos.change}
          changeType={kpis.ingresos.changeType}
          icon={<DollarSign className="h-4 w-4" />}
        />

        <KpiCard
          title="Incidentes"
          value={kpis.incidentes.value}
          change={kpis.incidentes.change}
          changeType={kpis.incidentes.changeType}
          icon={<AlertTriangle className="h-4 w-4" />}
        />

        <KpiCard
          title="Ocupación de Áreas"
          value={kpis.ocupacion.value}
          change={kpis.ocupacion.change}
          changeType={kpis.ocupacion.changeType}
          icon={<Users className="h-4 w-4" />}
        />
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Ingresos vs Egresos Line Chart */}
        <ChartCard title="Ingresos vs Egresos (Últimos 6 meses)">
          <ResponsiveContainer width="100%" height={300}>
            <RechartsLineChart data={ingresosVsEgresos}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip formatter={(value: number) => [`$${value.toLocaleString()}`, ""]} />
              <Legend />
              <Line type="monotone" dataKey="ingresos" stroke="hsl(var(--chart-1))" strokeWidth={2} name="Ingresos" />
              <Line type="monotone" dataKey="egresos" stroke="hsl(var(--chart-2))" strokeWidth={2} name="Egresos" />
            </RechartsLineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Incidentes por Tipo Bar Chart */}
        <ChartCard title="Incidentes por Tipo (Semana Actual)">
          <ResponsiveContainer width="100%" height={300}>
            <RechartsBarChart data={incidentesPorTipo}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="tipo" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="cantidad" fill="hsl(var(--chart-3))" name="Incidentes" />
            </RechartsBarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Reservas por Área Bar Chart */}
        <ChartCard title="Reservas por Área (Esta Semana)">
          <ResponsiveContainer width="100%" height={300}>
            <RechartsBarChart data={reservasPorArea}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="area" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="reservas" fill="hsl(var(--chart-4))" name="Reservas" />
            </RechartsBarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Estados de Facturas Pie Chart */}
        <ChartCard title="Estados de Facturas">
          <ResponsiveContainer width="100%" height={300}>
            <RechartsPieChart>
              <Tooltip />
              <Legend />
              <RechartsPieChart data={estadosFacturas} cx="50%" cy="50%" outerRadius={80}>
                {estadosFacturas.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </RechartsPieChart>
            </RechartsPieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Recent Activity */}
      <ChartCard title="Actividad Reciente">
        <div className="space-y-4">
          <div className="flex items-center space-x-4 text-sm">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-muted-foreground">Hace 2 horas</span>
            <span>Pago recibido de Unidad 301 - $1,250</span>
          </div>
          <div className="flex items-center space-x-4 text-sm">
            <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
            <span className="text-muted-foreground">Hace 4 horas</span>
            <span>Nueva solicitud de mantenimiento - Unidad 205</span>
          </div>
          <div className="flex items-center space-x-4 text-sm">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-muted-foreground">Hace 6 horas</span>
            <span>Reserva confirmada - Salón Comunal</span>
          </div>
          <div className="flex items-center space-x-4 text-sm">
            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
            <span className="text-muted-foreground">Hace 8 horas</span>
            <span>Incidente reportado - Parqueo indebido</span>
          </div>
        </div>
      </ChartCard>
    </div>
  )
}