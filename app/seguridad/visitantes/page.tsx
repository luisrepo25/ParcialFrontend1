"use client"

import { AppLayout } from "@/components/layout/app-layout"
import { DataTable } from "@/components/comunes/data-table"
import { StatusBadge } from "@/components/ui/status-badge"
import { QrPreview } from "@/components/security/qr-preview"
import { mockVisitors } from "@/mocks"
import type { Visitor } from "@/types"
import type { ColumnDef } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, CheckCircle, XCircle, QrCode, Eye } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import Image from "next/image"

export default function VisitantesPage() {
  const columns: ColumnDef<Visitor>[] = [
    {
      accessorKey: "foto",
      header: "Foto",
      cell: ({ row }) => {
        const foto = row.getValue("foto") as string
        return (
          <Image
            src={foto || "/placeholder.svg"}
            alt="Foto visitante"
            width={40}
            height={40}
            className="rounded-full object-cover"
          />
        )
      },
    },
    {
      accessorKey: "nombre",
      header: "Nombre",
    },
    {
      accessorKey: "documento",
      header: "Documento",
    },
    {
      accessorKey: "unidadDestino",
      header: "Unidad",
    },
    {
      accessorKey: "residente",
      header: "Residente",
    },
    {
      accessorKey: "fechaIngreso",
      header: "Fecha Ingreso",
      cell: ({ row }) => {
        const fecha = row.getValue("fechaIngreso") as string
        return new Date(fecha).toLocaleString("es-ES")
      },
    },
    {
      accessorKey: "estado",
      header: "Estado",
      cell: ({ row }) => {
        const estado = row.getValue("estado") as string
        const estadoLabels = {
          esperando: "Esperando",
          autorizado: "Autorizado",
          dentro: "Dentro",
          salio: "Salió",
          rechazado: "Rechazado",
        }
        return <StatusBadge status={estadoLabels[estado as keyof typeof estadoLabels]} />
      },
    },
    {
      accessorKey: "tipoAcceso",
      header: "Tipo Acceso",
      cell: ({ row }) => {
        const tipo = row.getValue("tipoAcceso") as string
        const tipoLabels = {
          qr: "QR Code",
          facial: "Facial",
          documento: "Documento",
        }
        return tipoLabels[tipo as keyof typeof tipoLabels]
      },
    },
    {
      id: "actions",
      cell: ({ row }) => {
        const visitor = row.original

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
                    <QrCode className="mr-2 h-4 w-4" />
                    Ver QR
                  </DropdownMenuItem>
                </DialogTrigger>
                <DialogContent>
                                    <QrPreview
                    open={true}
                    onOpenChange={() => {}}
                    qrCode={visitor.qrCode}
                    title={`Acceso Visitante - ${visitor.nombre}`}
                    subtitle={`${visitor.fechaVisita} | ${visitor.horaEntrada}`}
                  />
                </DialogContent>
              </Dialog>

              {visitor.estado === "esperando" && (
                <>
                  <DropdownMenuItem>
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Autorizar
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-red-600">
                    <XCircle className="mr-2 h-4 w-4" />
                    Rechazar
                  </DropdownMenuItem>
                </>
              )}

              <DropdownMenuItem>
                <Eye className="mr-2 h-4 w-4" />
                Ver Detalles
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  const handleAdd = () => {
    console.log("Registrar nuevo visitante")
  }

  const handleExport = () => {
    console.log("Exportar visitantes")
  }

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-balance">Visitantes</h1>
          <p className="text-muted-foreground">Gestión de visitantes y control de acceso</p>
        </div>

        <DataTable
          columns={columns}
          data={mockVisitors}
          onAdd={handleAdd}
          onExport={handleExport}
          addLabel="Registrar Visitante"
          exportLabel="Exportar Lista"
        />
      </div>
    </AppLayout>
  )
}
