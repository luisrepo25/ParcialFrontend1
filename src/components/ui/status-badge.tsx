import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface StatusBadgeProps {
  status: string | undefined
  variant?: "default" | "secondary" | "destructive" | "outline"
  className?: string
}

export function StatusBadge({ status, variant = "default", className }: StatusBadgeProps) {
  if (!status) {
    return <Badge variant="outline" className={className}>Sin estado</Badge>
  }

  const getVariantByStatus = (status: string) => {
    const lowercaseStatus = status.toLowerCase()

    if (
      lowercaseStatus.includes("pagada") ||
      lowercaseStatus.includes("completada") ||
      lowercaseStatus.includes("cerrado")
    ) {
      return "default" // green
    }
    if (lowercaseStatus.includes("pendiente") || lowercaseStatus.includes("abierto")) {
      return "secondary" // yellow
    }
    if (lowercaseStatus.includes("vencida") || lowercaseStatus.includes("cancelada")) {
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
