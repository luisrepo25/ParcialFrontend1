"use client"

import { Button } from "@/components/ui/button"
import { Download, Mail, FileText } from "lucide-react"

interface BulkActionsProps {
  selectedCount: number
  onClearSelection?: () => void
  onExport?: () => void
  onSendEmails?: () => void
  onGenerateReports?: () => void
}

export function BulkActions({ selectedCount, onClearSelection, onExport, onSendEmails, onGenerateReports }: BulkActionsProps) {
  if (selectedCount === 0) return null

  return (
    <div className="flex items-center gap-2 p-4 bg-muted/50 rounded-lg">
      <span className="text-sm text-muted-foreground">
        {selectedCount} elemento(s) seleccionado(s)
      </span>
      <div className="flex items-center gap-2 ml-auto">
        {onExport && (
          <Button variant="outline" size="sm" onClick={onExport}>
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
        )}
        {onSendEmails && (
          <Button variant="outline" size="sm" onClick={onSendEmails}>
            <Mail className="h-4 w-4 mr-2" />
            Enviar Emails
          </Button>
        )}
        {onGenerateReports && (
          <Button variant="outline" size="sm" onClick={onGenerateReports}>
            <FileText className="h-4 w-4 mr-2" />
            Generar Reportes
          </Button>
        )}
      </div>
    </div>
  )
}