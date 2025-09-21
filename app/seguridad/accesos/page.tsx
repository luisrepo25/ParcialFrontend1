"use client"

import { AppLayout } from "@/components/layout/app-layout"
import { DataTable } from "@/components/comunes/data-table"
import { StatusBadge } from "@/components/ui/status-badge"
import { mockAccessLogs } from "@/mocks/seguridad"
import type { AccessLog } from "@/types"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Eye, Download } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"

export default function AccesosPage() {
  const columns: ColumnDef<AccessLog>[] = [
    {
      accessorKey: "fecha",
      header: "Fecha y Hora",
      cell: ({ row }) => {
        const fecha = row.original.fecha
        const hora = row.original.hora
        return `${fecha}, ${hora}`
      },
    },
    {
      accessorKey: "metodo",
      header: "Tipo",
      cell: ({ row }) => {
        const metodo = row.getValue("metodo") as string
        const tipoLabels = {
          tarjeta: "Tarjeta",
          codigo: "QR Code",
          reconocimiento: "Facial",
          manual: "Manual",
        }
        return <Badge variant="outline">{tipoLabels[metodo as keyof typeof tipoLabels] || metodo}</Badge>
      },
    },
    {
      accessorKey: "usuario",
      header: "Usuario/Visitante",
      cell: ({ row }) => {
        const usuario = row.getValue("usuario") as string
        const visitante = row.original.visitante
        const vehiculo = row.original.vehiculo
        return usuario || visitante || vehiculo || "-"
      },
    },
    {
      accessorKey: "ubicacion",
      header: "Puerta",
    },
    {
      accessorKey: "ubicacion",
      header: "Zona",
      cell: ({ row }) => {
        const ubicacion = row.getValue("ubicacion") as string
        return ubicacion || "Área común"
      },
    },
    {
      accessorKey: "estado",
      header: "Resultado",
      cell: ({ row }) => {
        const estado = row.getValue("estado") as string
        const estadoLabels = {
          exitoso: "Exitoso",
          denegado: "Denegado",
          error: "Error",
        }
        return <StatusBadge status={estadoLabels[estado as keyof typeof estadoLabels] || estado} />
      },
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => {
        const access = row.original

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                className="h-8 w-8 p-0 hover:bg-muted"
                onClick={() => console.log("Menú clickeado para:", access.id)}
              >
                <span className="sr-only">Abrir menú</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[160px] z-50">
              <DropdownMenuItem 
                onClick={() => {
                  console.log("Ver detalles:", access.id)
                  alert("Ver detalles clickeado para: " + access.id)
                }}
              >
                <Eye className="mr-2 h-4 w-4" />
                Ver Detalles
              </DropdownMenuItem>
              {access.evidencia && access.evidencia.length > 0 && (
                <DropdownMenuItem 
                  onClick={() => {
                    console.log("Descargar evidencia:", access.id)
                    alert("Descargar evidencia clickeado para: " + access.id)
                  }}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Descargar Evidencia
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  const handleExport = () => {
    console.log("Exportar logs de acceso")
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-balance">Control de Accesos</h1>
          <p className="text-muted-foreground">Registro de todos los accesos al condominio</p>
        </div>

        <DataTable columns={columns} data={mockAccessLogs} onExport={handleExport} exportLabel="Exportar Logs" />
      </div>
    </AppLayout>
  )
}
