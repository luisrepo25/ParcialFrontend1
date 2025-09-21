"use client"

import { AppLayout } from "@/components/layout/app-layout"
import { DataTable } from "@/components/comunes/data-table"
import { StatusBadge } from "@/components/ui/status-badge"
import { EvidenceGallery } from "@/components/security/evidence-gallery"
import { mockMaintenanceTasks } from "@/mocks/mantenimiento"
import { MaintenanceTask } from "@/types/mantenimiento"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Eye, Play, Pause, CheckCircle } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"

export default function TareasPage() {
  const columns: ColumnDef<MaintenanceTask>[] = [
    {
      accessorKey: "titulo",
      header: "Título",
    },
    {
      accessorKey: "tecnico",
      header: "Técnico",
    },
    {
      accessorKey: "estado",
      header: "Estado",
      cell: ({ row }) => {
        const estado = row.getValue("estado") as string
        const estadoLabels = {
          asignada: "Asignada",
          en_progreso: "En Progreso",
          completada: "Completada",
          pausada: "Pausada",
        }
        return <StatusBadge status={estadoLabels[estado as keyof typeof estadoLabels]} />
      },
    },
    {
      accessorKey: "fechaAsignacion",
      header: "Fecha Asignación",
      cell: ({ row }) => {
        const fecha = row.getValue("fechaAsignacion") as string
        return new Date(fecha).toLocaleDateString("es-ES")
      },
    },
    {
      accessorKey: "horasEstimadas",
      header: "Horas Est.",
    },
    {
      accessorKey: "horasReales",
      header: "Horas Reales",
      cell: ({ row }) => {
        const horas = row.getValue("horasReales") as number
        return horas || "-"
      },
    },
    {
      accessorKey: "costo",
      header: "Costo",
      cell: ({ row }) => {
        const costo = row.getValue("costo") as number
        return `$${costo}`
      },
    },
    {
      id: "progress",
      header: "Progreso",
      cell: ({ row }) => {
        const task = row.original
        const progress =
          task.estado === "completado" ? 100 : task.estado === "en-progreso" ? 60 : task.estado === "pausada" ? 30 : 0
        return (
          <div className="w-20">
            <Progress value={progress} className="h-2" />
          </div>
        )
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const task = row.original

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
                      Tarea #{task.id} - {task.titulo}
                    </DialogTitle>
                  </DialogHeader>
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold">Información de la Tarea</h4>
                        <p>
                          <strong>Técnico:</strong> {task.tecnico}
                        </p>
                        <p>
                          <strong>Estado:</strong> {task.estado}
                        </p>
                        <p>
                          <strong>Fecha asignación:</strong>{" "}
                          {task.fechaAsignacion ? new Date(task.fechaAsignacion).toLocaleDateString("es-ES") : "No asignada"}
                        </p>
                        {task.fechaInicio && (
                          <p>
                            <strong>Fecha inicio:</strong> {new Date(task.fechaInicio).toLocaleDateString("es-ES")}
                          </p>
                        )}
                        {task.fechaCompletado && (
                          <p>
                            <strong>Fecha completado:</strong>{" "}
                            {new Date(task.fechaCompletado).toLocaleDateString("es-ES")}
                          </p>
                        )}
                      </div>
                      <div>
                        <h4 className="font-semibold">Tiempo y Costo</h4>
                        <p>
                          <strong>Horas estimadas:</strong> {task.horasEstimadas}h
                        </p>
                        {task.horasReales && (
                          <p>
                            <strong>Horas reales:</strong> {task.horasReales}h
                          </p>
                        )}
                        <p>
                          <strong>Costo:</strong> ${task.costo}
                        </p>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold">Descripción</h4>
                      <p>{task.descripcion}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold">Materiales</h4>
                      <ul className="list-disc list-inside">
                        {task.materiales?.map((material: string, index: number) => (
                          <li key={index}>{material}</li>
                        ))}
                      </ul>
                    </div>
                    {task.observaciones && (
                      <div>
                        <h4 className="font-semibold">Observaciones</h4>
                        <p>{task.observaciones}</p>
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-4">
                      <EvidenceGallery evidence={task.evidenciasAntes || []} title="Evidencias Antes" />
                      <EvidenceGallery evidence={task.evidenciasDespues || []} title="Evidencias Después" />
                    </div>
                  </div>
                </DialogContent>
              </Dialog>

              {task.estado === "asignada" && (
                <DropdownMenuItem>
                  <Play className="mr-2 h-4 w-4" />
                  Iniciar Tarea
                </DropdownMenuItem>
              )}
              {task.estado === "en-progreso" && (
                <>
                  <DropdownMenuItem>
                    <Pause className="mr-2 h-4 w-4" />
                    Pausar
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Completar
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  const handleExport = () => {
    console.log("Exportar tareas")
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-balance">Tareas de Mantenimiento</h1>
          <p className="text-muted-foreground">Seguimiento de tareas asignadas a técnicos</p>
        </div>

        <DataTable
          columns={columns}
          data={mockMaintenanceTasks}
          onExport={handleExport}
          exportLabel="Exportar Tareas"
        />
      </div>
    </AppLayout>
  )
}
