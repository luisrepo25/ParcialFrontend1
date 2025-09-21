"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { FileText, Users, Building, CreditCard, Shield, Wrench, Calendar } from "lucide-react"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import { searchGlobal, type SearchResult } from "@/mocks"

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  selectedCondominio: string
}

const categoryIcons = {
  Usuarios: Users,
  Unidades: Building,
  Navegación: FileText,
  Finanzas: CreditCard,
  Seguridad: Shield,
  Mantenimiento: Wrench,
  Reservas: Calendar,
}

export function CommandPalette({ open, onOpenChange, selectedCondominio }: CommandPaletteProps) {
  const router = useRouter()
  const [query, setQuery] = React.useState("")
  const [results, setResults] = React.useState<SearchResult[]>([])

  React.useEffect(() => {
    if (query.length > 0) {
      const searchResults = searchGlobal(query, selectedCondominio)
      setResults(searchResults)
    } else {
      setResults([])
    }
  }, [query, selectedCondominio])

  const handleSelect = (result: SearchResult) => {
    router.push(result.url)
    onOpenChange(false)
    setQuery("")
  }

  const groupedResults = results.reduce(
    (acc, result) => {
      if (!acc[result.category]) {
        acc[result.category] = []
      }
      acc[result.category].push(result)
      return acc
    },
    {} as Record<string, SearchResult[]>,
  )

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Buscar usuarios, unidades, secciones..." value={query} onValueChange={setQuery} />
      <CommandList>
        <CommandEmpty>No se encontraron resultados.</CommandEmpty>
        {Object.entries(groupedResults).map(([category, categoryResults]) => {
          const Icon = categoryIcons[category as keyof typeof categoryIcons] || FileText
          return (
            <CommandGroup key={category} heading={category}>
              {categoryResults.map((result) => (
                <CommandItem
                  key={result.id}
                  value={result.title}
                  onSelect={() => handleSelect(result)}
                  className="flex items-center gap-2"
                >
                  <Icon className="h-4 w-4" />
                  <div className="flex flex-col">
                    <span>{result.title}</span>
                    <span className="text-xs text-muted-foreground">{result.subtitle}</span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          )
        })}
      </CommandList>
    </CommandDialog>
  )
}
