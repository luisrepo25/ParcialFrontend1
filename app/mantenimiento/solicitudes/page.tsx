"use client"

import { AppLayout } from "@/components/layout/app-layout"
import { DataTable } from "@/components/comunes/data-table"
import { StatusBadge } from "@/components/ui/status-badge"
import { EvidenceGallery } from "@/components/security/evidence-gallery"
import { RoleGuard } from "@/components/auth/role-guard"
import { mockMaintenanceRequests } from "@/mocks/mantenimiento"
import { MaintenanceRequest } from "@/types/mantenimiento"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Eye, Edit, UserPlus, CheckCircle, XCircle } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"

export default function SolicitudesPage() {
  const columns: ColumnDef<MaintenanceRequest>[] = [
    {
      accessorKey: "titulo",
      header: "Título",
    },
    {
      accessorKey: "unidad",
      header: "Unidad",
      cell: ({ row }) => {
        const unidad = row.getValue("unidad") as string
        return unidad || "Área Común"
      },
    },
    {
      accessorKey: "solicitante",
      header: "Solicitante",
    },
    {
      accessorKey: "categoria",
      header: "Categoría",
      cell: ({ row }) => {
        const request = row.original
        const categoria = request.categoria || request.tipo
        const categoriaLabels = {
          plomeria: "Plomería",
          electricidad: "Electricidad",
          pintura: "Pintura",
          jardineria: "Jardinería",
          limpieza: "Limpieza",
          otro: "Otro",
        }
        return <Badge variant="outline">{categoriaLabels[categoria as keyof typeof categoriaLabels] || categoria}</Badge>
      },
    },
    {
      accessorKey: "prioridad",
      header: "Prioridad",
      cell: ({ row }) => {
        const prioridad = row.getValue("prioridad") as string
        const prioridadLabels = {
          baja: "Baja",
          media: "Media",
          alta: "Alta",
          urgente: "Urgente",
        }
        const variant =
          prioridad === "urgente" || prioridad === "alta"
            ? "destructive"
            : prioridad === "media"
              ? "default"
              : "secondary"
        return <Badge variant={variant}>{prioridadLabels[prioridad as keyof typeof prioridadLabels]}</Badge>
      },
    },
    {
      accessorKey: "estado",
      header: "Estado",
      cell: ({ row }) => {
        const estado = row.getValue("estado") as string
        const estadoLabels = {
          pendiente: "Pendiente",
          en_progreso: "En Progreso",
          completada: "Completada",
          cancelada: "Cancelada",
        }
        return <StatusBadge status={estadoLabels[estado as keyof typeof estadoLabels]} />
      },
    },
    {
      accessorKey: "fechaSolicitud",
      header: "Fecha Solicitud",
      cell: ({ row }) => {
        const fecha = row.getValue("fechaSolicitud") as string
        return new Date(fecha).toLocaleDateString("es-ES")
      },
    },
    {
      accessorKey: "costoEstimado",
      header: "Costo Est.",
      cell: ({ row }) => {
        const costo = row.getValue("costoEstimado") as number
        return costo ? `$${costo}` : "-"
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const request = row.original

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <Dialog>
                <DialogTrigger asChild>
                  <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                    <Eye className="mr-2 h-4 w-4" />
                    Ver Detalles
                  </DropdownMenuItem>
                </DialogTrigger>
                <DialogContent className="max-w-4xl">
                  <DialogHeader>
                    <DialogTitle>
                      Solicitud #{request.id} - {request.titulo}
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold">Información General</h4>
                        <p>
                          <strong>Unidad:</strong> {request.unidad}
                        </p>
                        <p>
                          <strong>Solicitante:</strong> {request.solicitante}
                        </p>
                        <p>
                          <strong>Categoría:</strong> {request.categoria}
                        </p>
                        <p>
                          <strong>Prioridad:</strong> {request.prioridad}
                        </p>
                        <p>
                          <strong>Fecha:</strong> {new Date(request.fechaSolicitud).toLocaleString("es-ES")}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold">Estado y Costos</h4>
                        <p>
                          <strong>Estado:</strong> {request.estado}
                        </p>
                        <p>
                          <strong>Asignado a:</strong> {request.asignadoA || "Sin asignar"}
                        </p>
                        <p>
                          <strong>Costo estimado:</strong> ${request.costoEstimado || 0}
                        </p>
                        {request.costoReal && (
                          <p>
                            <strong>Costo real:</strong> ${request.costoReal}
                          </p>
                        )}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold">Descripción</h4>
                      <p>{request.descripcion}</p>
                    </div>
                    {request.observaciones && (
                      <div>
                        <h4 className="font-semibold">Observaciones</h4>
                        <p>{request.observaciones}</p>
                      </div>
                    )}
                    <EvidenceGallery evidence={request.evidencia || []} />
                  </div>
                </DialogContent>
              </Dialog>

              <RoleGuard allowedRoles={["admin"]}>
                <DropdownMenuItem>
                  <Edit className="mr-2 h-4 w-4" />
                  Editar
                </DropdownMenuItem>
                {request.estado === "pendiente" && (
                  <DropdownMenuItem>
                    <UserPlus className="mr-2 h-4 w-4" />
                    Asignar Técnico
                  </DropdownMenuItem>
                )}
                {request.estado === "en-progreso" && (
                  <DropdownMenuItem>
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Marcar Completada
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem className="text-red-600">
                  <XCircle className="mr-2 h-4 w-4" />
                  Cancelar
                </DropdownMenuItem>
              </RoleGuard>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  const handleAdd = () => {
    console.log("Nueva solicitud de mantenimiento")
  }

  const handleExport = () => {
    console.log("Exportar solicitudes")
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-balance">Solicitudes de Mantenimiento</h1>
          <p className="text-muted-foreground">Gestión de solicitudes de mantenimiento de unidades</p>
        </div>

        <DataTable
          columns={columns}
          data={mockMaintenanceRequests}
          onAdd={handleAdd}
          onExport={handleExport}
          addLabel="Nueva Solicitud"
          exportLabel="Exportar Lista"
        />
      </div>
    </AppLayout>
  )
}
