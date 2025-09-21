"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { QrCode, Download, Printer } from "lucide-react"

interface QrPreviewProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  qrCode?: string
  title: string
  subtitle?: string
  validUntil?: string
}

export function QrPreview({ open, onOpenChange, qrCode, title, subtitle, validUntil }: QrPreviewProps) {
  const handleDownload = () => {
    // Simular descarga del código QR
    console.log("Descargando código QR...")
  }

  const handlePrint = () => {
    // Simular impresión del código QR
    console.log("Imprimiendo código QR...")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Código QR de Acceso</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col items-center space-y-4 py-4">
          {/* Placeholder para el código QR */}
          <div className="w-48 h-48 bg-muted rounded-lg flex items-center justify-center">
            {qrCode ? (
              <img src={qrCode} alt="Código QR" className="w-full h-full object-contain" />
            ) : (
              <div className="flex flex-col items-center text-muted-foreground">
                <QrCode className="w-16 h-16 mb-2" />
                <span className="text-sm">Código QR no disponible</span>
              </div>
            )}
          </div>
          
          <div className="text-center space-y-1">
            <h3 className="font-semibold">{title}</h3>
            {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
            {validUntil && (
              <p className="text-xs text-muted-foreground">
                Válido hasta: {validUntil}
              </p>
            )}
          </div>

          <div className="flex space-x-2">
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="w-4 h-4 mr-2" />
              Descargar
            </Button>
            <Button variant="outline" size="sm" onClick={handlePrint}>
              <Printer className="w-4 h-4 mr-2" />
              Imprimir
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}