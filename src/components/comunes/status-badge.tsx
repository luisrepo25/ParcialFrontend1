import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface StatusBadgeProps {
  status: string
  variant?: "default" | "secondary" | "destructive" | "outline"
  className?: string
}

export function StatusBadge({ status, variant = "default", className }: StatusBadgeProps) {
  const getVariantByStatus = (status: string) => {
    const lowercaseStatus = status.toLowerCase()

    if (
      lowercaseStatus.includes("pagada") ||
      lowercaseStatus.includes("completada") ||
      lowercaseStatus.includes("cerrado") ||
      lowercaseStatus.includes("al-dia") ||
      lowercaseStatus.includes("activo")
    ) {
      return "default" // green
    }
    if (lowercaseStatus.includes("pendiente") || lowercaseStatus.includes("abierto") || lowercaseStatus.includes("parcial")) {
      return "secondary" // yellow
    }
    if (lowercaseStatus.includes("vencida") || lowercaseStatus.includes("cancelada") || lowercaseStatus.includes("moroso") || lowercaseStatus.includes("inactivo")) {
      return "destructive" // red
    }
    return "outline"
  }

  return (
    <Badge variant={variant === "default" ? getVariantByStatus(status) : variant} className={cn("", className)}>
      {status}
    </Badge>
  )
}