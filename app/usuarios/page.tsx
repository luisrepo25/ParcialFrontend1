"use client"
import { AppLayout } from "@/components/layout/app-layout"
import { DataTable } from "@/components/comunes/data-table"
import { StatusBadge } from "@/components/comunes/status-badge"
import { RoleGuard } from "@/components/auth/role-guard"
import { getMockUsers } from "@/mocks"
import type { User } from "@/types"
import { useCondominium } from "@/lib/condominium-context"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Edit, Trash2 } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const columns: ColumnDef<User>[] = [
  {
    accessorKey: "nombre",
    header: "Nombre",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "telefono",
    header: "Teléfono",
  },
  {
    accessorKey: "rol",
    header: "Rol",
    cell: ({ row }) => {
      const rol = row.getValue("rol") as string
      const rolLabels = {
        admin: "Administrador",
        guardia: "Guardia",
        propietario: "Propietario",
        inquilino: "Inquilino",
      }
      return <StatusBadge status={rolLabels[rol as keyof typeof rolLabels]} variant="outline" />
    },
  },
  {
    accessorKey: "unidad",
    header: "Unidad",
  },
  {
    accessorKey: "profesion",
    header: "Profesión",
  },
  {
    accessorKey: "estado",
    header: "Estado",
    cell: ({ row }) => {
      const estado = row.getValue("estado") as string
      return <StatusBadge status={estado} />
    },
  },
  {
    accessorKey: "fechaRegistro",
    header: "Fecha Registro",
    cell: ({ row }) => {
      const fecha = row.getValue("fechaRegistro") as string
      return new Date(fecha).toLocaleDateString("es-ES")
    },
  },
  {
    id: "actions",
    cell: ({ row }) => {
      const user = row.original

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
                <Edit className="mr-2 h-4 w-4" />
                Editar
              </DropdownMenuItem>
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

export default function UsuariosPage() {
  const { selectedCondominio } = useCondominium()
  const filteredUsers = getMockUsers(selectedCondominio)

  const handleAdd = () => {
    console.log("Agregar usuario")
  }

  const handleExport = () => {
    console.log("Exportar usuarios")
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-balance">Usuarios</h1>
          <p className="text-muted-foreground">Gestión de usuarios del condominio</p>
        </div>

        <DataTable
          columns={columns}
          data={filteredUsers}
          onAdd={handleAdd}
          onExport={handleExport}
          addLabel="Agregar Usuario"
          exportLabel="Exportar CSV"
        />
      </div>
    </AppLayout>
  )
}
