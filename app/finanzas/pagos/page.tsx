"use client"

import { AppLayout } from "@/components/layout/app-layout"
import { DataTable } from "@/components/comunes/data-table"
import { StatusBadge } from "@/components/ui/status-badge"
import { RoleGuard } from "@/components/auth/role-guard"
import { mockPayments, mockInvoices } from "@/mocks"
import type { Payment, Invoice } from "@/types"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, CheckCircle, XCircle, Eye } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function PagosPage() {
  const paymentColumns: ColumnDef<Payment>[] = [
    {
      accessorKey: "unidad",
      header: "Unidad",
    },
    {
      accessorKey: "propietario",
      header: "Propietario",
    },
    {
      accessorKey: "monto",
      header: "Monto",
      cell: ({ row }) => {
        const monto = row.getValue("monto") as number
        return `$${monto.toLocaleString()}`
      },
    },
    {
      accessorKey: "fechaPago",
      header: "Fecha Pago",
      cell: ({ row }) => {
        const fecha = row.getValue("fechaPago") as string
        return new Date(fecha).toLocaleDateString("es-ES")
      },
    },
    {
      accessorKey: "metodoPago",
      header: "Método",
      cell: ({ row }) => {
        const metodo = row.getValue("metodoPago") as string
        const metodoLabels = {
          transferencia: "Transferencia",
          efectivo: "Efectivo",
          cheque: "Cheque",
          tarjeta: "Tarjeta",
        }
        return metodoLabels[metodo as keyof typeof metodoLabels]
      },
    },
    {
      accessorKey: "referencia",
      header: "Referencia",
    },
    {
      accessorKey: "estado",
      header: "Estado",
      cell: ({ row }) => {
        const estado = row.getValue("estado") as string
        const estadoLabels = {
          pendiente: "Pendiente",
          confirmado: "Confirmado",
          rechazado: "Rechazado",
        }
        return <StatusBadge status={estadoLabels[estado as keyof typeof estadoLabels]} />
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const payment = row.original

        return (
          <RoleGuard allowedRoles={["admin"]}>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="h-8 w-8 p-0">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>
                  <Eye className="mr-2 h-4 w-4" />
                  Ver Comprobante
                </DropdownMenuItem>
                {payment.estado === "pendiente" && (
                  <>
                    <DropdownMenuItem>
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Confirmar
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">
                      <XCircle className="mr-2 h-4 w-4" />
                      Rechazar
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </RoleGuard>
        )
      },
    },
  ]

  const invoiceColumns: ColumnDef<Invoice>[] = [
    {
      accessorKey: "unidad",
      header: "Unidad",
    },
    {
      accessorKey: "propietario",
      header: "Propietario",
    },
    {
      accessorKey: "concepto",
      header: "Concepto",
    },
    {
      accessorKey: "monto",
      header: "Monto Total",
      cell: ({ row }) => {
        const monto = row.getValue("monto") as number
        return `$${monto.toLocaleString()}`
      },
    },
    {
      accessorKey: "montoPagado",
      header: "Pagado",
      cell: ({ row }) => {
        const monto = row.getValue("montoPagado") as number
        return `$${monto.toLocaleString()}`
      },
    },
    {
      accessorKey: "saldoPendiente",
      header: "Saldo Pendiente",
      cell: ({ row }) => {
        const saldo = row.getValue("saldoPendiente") as number
        return (
          <span className={saldo > 0 ? "text-red-600 font-medium" : "text-green-600"}>${saldo.toLocaleString()}</span>
        )
      },
    },
    {
      accessorKey: "fechaVencimiento",
      header: "Vencimiento",
      cell: ({ row }) => {
        const fecha = row.getValue("fechaVencimiento") as string
        const fechaVenc = new Date(fecha)
        const hoy = new Date()
        const isVencida = fechaVenc < hoy

        return <span className={isVencida ? "text-red-600" : ""}>{fechaVenc.toLocaleDateString("es-ES")}</span>
      },
    },
    {
      accessorKey: "estado",
      header: "Estado",
      cell: ({ row }) => {
        const estado = row.getValue("estado") as string
        const estadoLabels = {
          emitida: "Emitida",
          parcial: "Pago Parcial",
          pagada: "Pagada",
          vencida: "Vencida",
        }
        return <StatusBadge status={estadoLabels[estado as keyof typeof estadoLabels]} />
      },
    },
  ]

  const handleExportPayments = () => {
    console.log("Exportar pagos")
  }

  const handleExportInvoices = () => {
    console.log("Exportar facturas")
  }

  const handleConciliar = () => {
    console.log("Conciliar pagos")
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-balance">Pagos y Facturas</h1>
          <p className="text-muted-foreground">Gestión de pagos recibidos y estado de facturas</p>
        </div>

        <Tabs defaultValue="pagos" className="space-y-4">
          <TabsList>
            <TabsTrigger value="pagos">Pagos Recibidos</TabsTrigger>
            <TabsTrigger value="facturas">Estado de Facturas</TabsTrigger>
          </TabsList>

          <TabsContent value="pagos" className="space-y-4">
            <div className="flex justify-end">
              <Button onClick={handleConciliar}>Conciliar Pagos</Button>
            </div>
            <DataTable
              columns={paymentColumns}
              data={mockPayments}
              onExport={handleExportPayments}
              exportLabel="Exportar Pagos"
            />
          </TabsContent>

          <TabsContent value="facturas" className="space-y-4">
            <DataTable
              columns={invoiceColumns}
              data={mockInvoices}
              onExport={handleExportInvoices}
              exportLabel="Exportar Facturas"
            />
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  )
}
