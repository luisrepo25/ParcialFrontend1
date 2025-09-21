"use client"
import { AppLayout } from "@/components/layout/app-layout"
import { DataTable } from "@/components/comunes/data-table"
import { StatusBadge } from "@/components/comunes/status-badge"
import { RoleGuard } from "@/components/auth/role-guard"
import { getMockUnits } from "@/mocks"
import type { Unit } from "@/types"
import { useCondominium } from "@/lib/condominium-context"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Edit, Eye } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const columns: ColumnDef<Unit>[] = [
  {
    accessorKey: "numero",
    header: "Unidad",
  },
  {
    accessorKey: "torre",
    header: "Torre",
  },
  {
    accessorKey: "tipo",
    header: "Tipo",
  },
  {
    accessorKey: "area",
    header: "m²",
    cell: ({ row }) => {
      const area = row.getValue("area") as number
      return `${area} m²`
    },
  },
  {
    accessorKey: "estado",
    header: "Estado",
    cell: ({ row }) => {
      const estado = row.getValue("estado") as string
      const estadoLabels = {
        ocupada: "Ocupada",
        vacante: "Vacante",
        mantenimiento: "Mantenimiento",
      }
      return <StatusBadge status={estadoLabels[estado as keyof typeof estadoLabels]} />
    },
  },
  {
    accessorKey: "propietario",
    header: "Propietario",
  },
  {
    accessorKey: "inquilino",
    header: "Inquilino",
    cell: ({ row }) => {
      const inquilino = row.getValue("inquilino") as string | null
      return inquilino || "-"
    },
  },
  {
    accessorKey: "valorExpensa",
    header: "Expensa",
    cell: ({ row }) => {
      const valor = row.getValue("valorExpensa") as number
      return `$${valor.toLocaleString()}`
    },
  },
  {
    accessorKey: "estadoPago",
    header: "Estado Pago",
    cell: ({ row }) => {
      const estadoPago = row.getValue("estadoPago") as string
      const estadoLabels = {
        "al-dia": "Al día",
        moroso: "Moroso",
        pendiente: "Pendiente",
      }
      return <StatusBadge status={estadoLabels[estadoPago as keyof typeof estadoLabels]} />
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const unit = row.original

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Eye className="mr-2 h-4 w-4" />
              Ver Detalles
            </DropdownMenuItem>
            <RoleGuard allowedRoles={["admin"]}>
              <DropdownMenuItem>
                <Edit className="mr-2 h-4 w-4" />
                Editar
              </DropdownMenuItem>
            </RoleGuard>
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  },
]

export default function UnidadesPage() {
  const { selectedCondominio } = useCondominium()
  const filteredUnits = getMockUnits(selectedCondominio)

  const handleAdd = () => {
    console.log("Agregar unidad")
  }

  const handleExport = () => {
    console.log("Exportar unidades")
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-balance">Unidades</h1>
          <p className="text-muted-foreground">Gestión de unidades del condominio</p>
        </div>

        <DataTable
          columns={columns}
          data={filteredUnits}
          onAdd={handleAdd}
          onExport={handleExport}
          addLabel="Agregar Unidad"
          exportLabel="Exportar CSV"
        />
      </div>
    </AppLayout>
  )
}
