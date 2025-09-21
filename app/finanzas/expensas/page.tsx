"use client"

import { AppLayout } from "@/components/layout/app-layout"
import { DataTable } from "@/components/comunes/data-table"
import { StatusBadge } from "@/components/ui/status-badge"
import { RoleGuard } from "@/components/auth/role-guard"
import { BulkActions } from "@/components/financial/bulk-actions"
import { mockExpenses } from "@/mocks"
import type { Expense } from "@/types"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Edit, Send, FileText, Trash2 } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Checkbox } from "@/components/ui/checkbox"
import { useState } from "react"

export default function ExpensasPage() {
  const [selectedRows, setSelectedRows] = useState<string[]>([])

  const columns: ColumnDef<Expense>[] = [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Seleccionar todo"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Seleccionar fila"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "concepto",
      header: "Concepto",
    },
    {
      accessorKey: "descripcion",
      header: "Descripción",
    },
    {
      accessorKey: "valorPorM2",
      header: "Valor por m²",
      cell: ({ row }) => {
        const valor = row.getValue("valorPorM2") as number
        return valor > 0 ? `$${valor}` : "-"
      },
    },
    {
      accessorKey: "fechaGeneracion",
      header: "Fecha Generación",
      cell: ({ row }) => {
        const fecha = row.getValue("fechaGeneracion") as string
        return new Date(fecha).toLocaleDateString("es-ES")
      },
    },
    {
      accessorKey: "estado",
      header: "Estado",
      cell: ({ row }) => {
        const estado = row.getValue("estado") as string
        const estadoLabels = {
          borrador: "Borrador",
          emitida: "Emitida",
          vencida: "Vencida",
        }
        return <StatusBadge status={estadoLabels[estado as keyof typeof estadoLabels]} />
      },
    },
    {
      accessorKey: "totalUnidades",
      header: "Unidades",
    },
    {
      accessorKey: "totalMonto",
      header: "Monto Total",
      cell: ({ row }) => {
        const monto = row.getValue("totalMonto") as number
        return `$${monto.toLocaleString()}`
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const expense = row.original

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
                  <FileText className="mr-2 h-4 w-4" />
                  Ver Detalles
                </DropdownMenuItem>
                {expense.estado === "borrador" && (
                  <>
                    <DropdownMenuItem>
                      <Edit className="mr-2 h-4 w-4" />
                      Editar
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Send className="mr-2 h-4 w-4" />
                      Emitir
                    </DropdownMenuItem>
                  </>
                )}
                <DropdownMenuItem className="text-red-600">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Eliminar
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </RoleGuard>
        )
      },
    },
  ]

  const handleAdd = () => {
    console.log("Generar nueva expensa")
  }

  const handleExport = () => {
    console.log("Exportar expensas")
  }

  const bulkActions = [
    {
      label: "Emitir Expensas",
      icon: <Send className="mr-2 h-4 w-4" />,
      action: () => console.log("Emitir expensas seleccionadas"),
    },
    {
      label: "Generar Facturas",
      icon: <FileText className="mr-2 h-4 w-4" />,
      action: () => console.log("Generar facturas"),
    },
    {
      label: "Eliminar",
      icon: <Trash2 className="mr-2 h-4 w-4" />,
      action: () => console.log("Eliminar expensas"),
      variant: "destructive" as const,
    },
  ]

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-balance">Expensas</h1>
          <p className="text-muted-foreground">Gestión de expensas y conceptos de facturación</p>
        </div>

        <BulkActions
          selectedCount={selectedRows.length}
          onClearSelection={() => setSelectedRows([])}
          actions={bulkActions}
        />

        <DataTable
          columns={columns}
          data={mockExpenses}
          onAdd={handleAdd}
          onExport={handleExport}
          addLabel="Generar Expensa"
          exportLabel="Exportar PDF"
        />
      </div>
    </AppLayout>
  )
}
