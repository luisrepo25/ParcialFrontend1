"use client"

import * as React from "react"
import { Search, Command, Bell, User, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { CommandPalette } from "./command-palette"
import { CondominiumId } from "@/types"

interface AppHeaderProps {
  selectedCondominio: CondominiumId
  onCondominioChange: (value: CondominiumId) => void
}

export function AppHeader({ selectedCondominio, onCondominioChange }: AppHeaderProps) {
  const { setTheme, theme } = useTheme()
  const [searchOpen, setSearchOpen] = React.useState(false)

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setSearchOpen(true)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  return (
    <>
      <header className="flex h-14 items-center justify-between border-b bg-background px-6">
        <div className="flex items-center space-x-4">
          <Select value={selectedCondominio} onValueChange={onCondominioChange}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Seleccionar condominio" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="los-vecinos-ruidosos">Los Vecinos Ruidosos</SelectItem>
              <SelectItem value="villa-verde">Villa Verde</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Buscar... (Ctrl+K)"
              className="w-64 pl-9"
              onClick={() => setSearchOpen(true)}
              readOnly
            />
            <Badge variant="outline" className="absolute right-2 top-1/2 -translate-y-1/2 text-xs">
              <Command className="h-3 w-3 mr-1" />K
            </Badge>
          </div>

          <Button variant="ghost" size="icon">
            <Bell className="h-4 w-4" />
          </Button>

          <Button variant="ghost" size="icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <User className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Perfil</DropdownMenuItem>
              <DropdownMenuItem>Configuración</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Cerrar Sesión</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <CommandPalette open={searchOpen} onOpenChange={setSearchOpen} selectedCondominio={selectedCondominio} />
    </>
  )
}
