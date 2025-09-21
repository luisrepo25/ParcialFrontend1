"use client"

import { AppLayout } from "@/components/layout/app-layout"
import { DataTable } from "@/components/comunes/data-table"
import { StatusBadge } from "@/components/ui/status-badge"
import { EvidenceGallery } from "@/components/security/evidence-gallery"
import { mockAnomalies } from "@/mocks"
import { type Anomaly } from "@/types/seguridad"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Eye, Edit, CheckCircle } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"

export default function AnomaliasPage() {
  const columns: ColumnDef<Anomaly>[] = [
    {
      accessorKey: "tipo",
      header: "Tipo",
      cell: ({ row }) => {
        const tipo = row.getValue("tipo") as string
        const tipoLabels = {
          intruso: "Intruso",
          mascota: "Mascota",
          mal_parqueo: "Mal Parqueo",
          ruido: "Ruido",
          basura: "Basura",
          otro: "Otro",
        }
        return <Badge variant="outline">{tipoLabels[tipo as keyof typeof tipoLabels]}</Badge>
      },
    },
    {
      accessorKey: "descripcion",
      header: "Descripción",
      cell: ({ row }) => {
        const descripcion = row.getValue("descripcion") as string
        return descripcion.length > 50 ? `${descripcion.substring(0, 50)}...` : descripcion
      },
    },
    {
      accessorKey: "ubicacion",
      header: "Ubicación",
    },
    {
      accessorKey: "reportadoPor",
      header: "Reportado Por",
    },
    {
      accessorKey: "fechaReporte",
      header: "Fecha Reporte",
      cell: ({ row }) => {
        const fecha = row.getValue("fechaReporte") as string
        return new Date(fecha).toLocaleString("es-ES")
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
        }
        const variant = prioridad === "alta" ? "destructive" : prioridad === "media" ? "default" : "secondary"
        return <Badge variant={variant}>{prioridadLabels[prioridad as keyof typeof prioridadLabels]}</Badge>
      },
    },
    {
      accessorKey: "estado",
      header: "Estado",
      cell: ({ row }) => {
        const estado = row.getValue("estado") as string
        const estadoLabels = {
          abierto: "Abierto",
          en_progreso: "En Progreso",
          cerrado: "Cerrado",
        }
        return <StatusBadge status={estadoLabels[estado as keyof typeof estadoLabels]} />
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const anomaly = row.original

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
                    <DialogTitle>Anomalía #{anomaly.id}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold">Información General</h4>
                        <p>
                          <strong>Tipo:</strong> {anomaly.tipo}
                        </p>
                        <p>
                          <strong>Ubicación:</strong> {anomaly.ubicacion}
                        </p>
                        <p>
                          <strong>Reportado por:</strong> {anomaly.reportadoPor}
                        </p>
                        <p>
                          <strong>Fecha:</strong> {new Date(anomaly.fechaReporte).toLocaleString("es-ES")}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold">Estado</h4>
                        <p>
                          <strong>Estado:</strong> {anomaly.estado}
                        </p>
                        <p>
                          <strong>Prioridad:</strong> {anomaly.prioridad}
                        </p>
                        {anomaly.asignadoA && (
                          <p>
                            <strong>Asignado a:</strong> {anomaly.asignadoA}
                          </p>
                        )}
                        {anomaly.fechaCierre && (
                          <p>
                            <strong>Fecha cierre:</strong> {new Date(anomaly.fechaCierre).toLocaleString("es-ES")}
                          </p>
                        )}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold">Descripción</h4>
                      <p>{anomaly.descripcion}</p>
                    </div>
                    {anomaly.resolucion && (
                      <div>
                        <h4 className="font-semibold">Resolución</h4>
                        <p>{anomaly.resolucion}</p>
                      </div>
                    )}
                    <EvidenceGallery evidence={anomaly.evidencia || []} />
                  </div>
                </DialogContent>
              </Dialog>

              {anomaly.estado !== "cerrado" && (
                <>
                  <DropdownMenuItem>
                    <Edit className="mr-2 h-4 w-4" />
                    Editar
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Cerrar Incidente
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  const handleAdd = () => {
    console.log("Reportar nueva anomalía")
  }

  const handleExport = () => {
    console.log("Exportar anomalías")
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-balance">Anomalías y Incidentes</h1>
          <p className="text-muted-foreground">Gestión de incidentes y anomalías de seguridad</p>
        </div>

        <DataTable
          columns={columns}
          data={mockAnomalies}
          onAdd={handleAdd}
          onExport={handleExport}
          addLabel="Reportar Anomalía"
          exportLabel="Exportar Reporte"
        />
      </div>
    </AppLayout>
  )
}
