"use client"

import { useState } from "react"
import Image from "next/image"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Eye, Download } from "lucide-react"

interface EvidenceItem {
  id: string
  type: 'image' | 'video'
  url: string
  thumbnail?: string
  description?: string
  timestamp: Date
}

interface EvidenceGalleryProps {
  evidence: EvidenceItem[]
  title?: string
}

export function EvidenceGallery({ evidence, title = "Evidencia" }: EvidenceGalleryProps) {
  const [selectedEvidence, setSelectedEvidence] = useState<EvidenceItem | null>(null)

  const handleView = (item: EvidenceItem) => {
    setSelectedEvidence(item)
  }

  const handleDownload = (item: EvidenceItem) => {
    // Crear un link temporal para descargar
    const link = document.createElement('a')
    link.href = item.url
    link.download = `evidencia-${item.id}.${item.type === 'image' ? 'jpg' : 'mp4'}`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">{title}</h3>
      
      {evidence.length === 0 ? (
        <p className="text-muted-foreground">No hay evidencia disponible</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {evidence.map((item) => (
            <div key={item.id} className="relative group border rounded-lg overflow-hidden">
              <div className="aspect-square relative">
                {item.type === 'image' ? (
                  <Image
                    src={item.thumbnail || item.url}
                    alt={item.description || `Evidencia ${item.id}`}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                    <span className="text-sm text-gray-500">Video</span>
                  </div>
                )}
                
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-200">
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleView(item)}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleDownload(item)}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
              
              {item.description && (
                <div className="p-2">
                  <p className="text-sm text-muted-foreground truncate">
                    {item.description}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Modal para ver evidencia */}
      <Dialog open={!!selectedEvidence} onOpenChange={() => setSelectedEvidence(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>
              {selectedEvidence?.description || `Evidencia ${selectedEvidence?.id}`}
            </DialogTitle>
          </DialogHeader>
          
          {selectedEvidence && (
            <div className="space-y-4">
              {selectedEvidence.type === 'image' ? (
                <div className="relative aspect-video">
                  <Image
                    src={selectedEvidence.url}
                    alt={selectedEvidence.description || `Evidencia ${selectedEvidence.id}`}
                    fill
                    className="object-contain"
                  />
                </div>
              ) : (
                <video
                  src={selectedEvidence.url}
                  controls
                  className="w-full rounded-lg"
                >
                  Tu navegador no soporta videos.
                </video>
              )}
              
              <div className="flex justify-between items-center">
                <p className="text-sm text-muted-foreground">
                  {selectedEvidence.timestamp.toLocaleString()}
                </p>
                <Button
                  variant="outline"
                  onClick={() => handleDownload(selectedEvidence)}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Descargar
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}