"use client"

import { AppLayout } from "@/components/layout/app-layout"
import { DataTable } from "@/components/comunes/data-table"
import { StatusBadge } from "@/components/ui/status-badge"
import { QrPreview } from "@/components/security/qr-preview"
import { RoleGuard } from "@/components/auth/role-guard"
import { mockReservations, mockAreas } from "@/mocks/reservas"
import { Reservation } from "@/types/reservas"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, Eye, QrCode, CheckCircle, XCircle, DollarSign } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function ReservasPage() {
  const reservationColumns: ColumnDef<Reservation>[] = [
    {
      accessorKey: "area",
      header: "Área",
    },
    {
      accessorKey: "solicitante",
      header: "Solicitante",
    },
    {
      accessorKey: "unidad",
      header: "Unidad",
    },
    {
      accessorKey: "fechaReserva",
      header: "Fecha Reserva",
      cell: ({ row }) => {
        const fecha = row.getValue("fechaReserva") as string
        return new Date(fecha).toLocaleDateString("es-ES")
      },
    },
    {
      accessorKey: "horaInicio",
      header: "Hora",
      cell: ({ row }) => {
        const inicio = row.getValue("horaInicio") as string
        const fin = row.original.horaFin
        return `${inicio} - ${fin}`
      },
    },
    {
      accessorKey: "cantidadPersonas",
      header: "Personas",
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
      accessorKey: "pagado",
      header: "Pagado",
      cell: ({ row }) => {
        const pagado = row.getValue("pagado") as boolean
        return <Badge variant={pagado ? "default" : "destructive"}>{pagado ? "Sí" : "No"}</Badge>
      },
    },
    {
      accessorKey: "estado",
      header: "Estado",
      cell: ({ row }) => {
        const estado = row.getValue("estado") as string
        const estadoLabels = {
          pendiente: "Pendiente",
          aprobada: "Aprobada",
          rechazada: "Rechazada",
          cancelada: "Cancelada",
          completada: "Completada",
        }
        return <StatusBadge status={estadoLabels[estado as keyof typeof estadoLabels]} />
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const reservation = row.original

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
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Reserva #{reservation.id}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold">Información de la Reserva</h4>
                        <p>
                          <strong>Área:</strong> {reservation.area}
                        </p>
                        <p>
                          <strong>Solicitante:</strong> {reservation.solicitante}
                        </p>
                        <p>
                          <strong>Unidad:</strong> {reservation.unidad}
                        </p>
                        <p>
                          <strong>Fecha:</strong> {reservation.fechaReserva ? new Date(reservation.fechaReserva).toLocaleDateString("es-ES") : new Date(reservation.fecha).toLocaleDateString("es-ES")}
                        </p>
                        <p>
                          <strong>Horario:</strong> {reservation.horaInicio} - {reservation.horaFin}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold">Detalles</h4>
                        <p>
                          <strong>Personas:</strong> {reservation.cantidadPersonas}
                        </p>
                        <p>
                          <strong>Propósito:</strong> {reservation.proposito}
                        </p>
                        <p>
                          <strong>Costo:</strong> ${reservation.costo}
                        </p>
                        <p>
                          <strong>Estado:</strong> {reservation.estado}
                        </p>
                        <p>
                          <strong>Pagado:</strong> {reservation.pagado ? "Sí" : "No"}
                        </p>
                      </div>
                    </div>
                    {reservation.observaciones && (
                      <div>
                        <h4 className="font-semibold">Observaciones</h4>
                        <p>{reservation.observaciones}</p>
                      </div>
                    )}
                  </div>
                </DialogContent>
              </Dialog>

              {reservation.estado === "aprobada" && (
                <Dialog>
                  <DialogTrigger asChild>
                    <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                      <QrCode className="mr-2 h-4 w-4" />
                      Ver QR Acceso
                    </DropdownMenuItem>
                  </DialogTrigger>
                  <DialogContent>
                    <QrPreview
                      open={true}
                      onOpenChange={() => {}}
                      qrCode={reservation.qrAcceso}
                      title={`Acceso - ${reservation.area}`}
                      subtitle={`${reservation.fechaReserva || reservation.fecha} | ${reservation.horaInicio}-${reservation.horaFin}`}
                    />
                  </DialogContent>
                </Dialog>
              )}

              <RoleGuard allowedRoles={["admin"]}>
                {reservation.estado === "pendiente" && (
                  <>
                    <DropdownMenuItem>
                      <CheckCircle className="mr-2 h-4 w-4" />
                      Aprobar
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">
                      <XCircle className="mr-2 h-4 w-4" />
                      Rechazar
                    </DropdownMenuItem>
                  </>
                )}
                {!reservation.pagado && (
                  <DropdownMenuItem>
                    <DollarSign className="mr-2 h-4 w-4" />
                    Marcar como Pagado
                  </DropdownMenuItem>
                )}
              </RoleGuard>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  const handleAddReservation = () => {
    console.log("Nueva reserva")
  }

  const handleExportReservations = () => {
    console.log("Exportar reservas")
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-balance">Reservas</h1>
          <p className="text-muted-foreground">Gestión de reservas de áreas comunes</p>
        </div>

        <Tabs defaultValue="reservas" className="space-y-4">
          <TabsList>
            <TabsTrigger value="reservas">Reservas</TabsTrigger>
            <TabsTrigger value="areas">Áreas Disponibles</TabsTrigger>
          </TabsList>

          <TabsContent value="reservas" className="space-y-4">
            <DataTable
              columns={reservationColumns}
              data={mockReservations}
              onAdd={handleAddReservation}
              onExport={handleExportReservations}
              addLabel="Nueva Reserva"
              exportLabel="Exportar Reservas"
            />
          </TabsContent>

          <TabsContent value="areas" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {mockAreas.map((area) => (
                <Card key={area.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      {area.nombre}
                      <StatusBadge status={area.estado || "disponible"} />
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p className="text-sm text-muted-foreground">{area.descripcion}</p>
                    <div className="space-y-1 text-sm">
                      <p>
                        <strong>Capacidad:</strong> {area.capacidad} personas
                      </p>
                      <p>
                        <strong>Horario:</strong> {area.horarioInicio} - {area.horarioFin}
                      </p>
                      <p>
                        <strong>Tarifa:</strong> ${area.tarifaPorHora}/hora
                      </p>
                      <p>
                        <strong>Requiere aprobación:</strong> {area.requiereAprobacion ? "Sí" : "No"}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {(area.diasDisponibles || []).map((dia: string, index: number) => (
                        <Badge key={dia} variant="outline" className="text-xs">
                          {dia.charAt(0).toUpperCase() + dia.slice(1, 3)}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  )
}
