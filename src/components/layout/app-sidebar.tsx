"use client"

import * as React from "react"
import {
  Building2,
  Users,
  Home,
  DollarSign,
  MessageSquare,
  Calendar,
  Wrench,
  Shield,
  Car,
  FileText,
  History,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: Building2,
  },
  {
    name: "Usuarios",
    href: "/usuarios",
    icon: Users,
  },
  {
    name: "Unidades",
    href: "/unidades",
    icon: Home,
  },
  {
    name: "Finanzas",
    icon: DollarSign,
    children: [
      { name: "Expensas", href: "/finanzas/expensas" },
      { name: "Pagos", href: "/finanzas/pagos" },
    ],
  },
  {
    name: "Comunicados",
    href: "/comunicados",
    icon: MessageSquare,
  },
  {
    name: "Reservas",
    href: "/reservas",
    icon: Calendar,
  },
  {
    name: "Mantenimiento",
    icon: Wrench,
    children: [
      { name: "Solicitudes", href: "/mantenimiento/solicitudes" },
      { name: "Tareas", href: "/mantenimiento/tareas" },
    ],
  },
  {
    name: "Seguridad",
    icon: Shield,
    children: [
      { name: "Visitantes", href: "/seguridad/visitantes" },
      { name: "Accesos", href: "/seguridad/accesos" },
      { name: "Anomalías", href: "/seguridad/anomalias" },
    ],
  },
  {
    name: "Vehículos",
    href: "/vehiculos",
    icon: Car,
  },
  {
    name: "Reportes",
    icon: FileText,
    children: [
      { name: "Financieros", href: "/reportes/financieros" },
      { name: "Seguridad", href: "/reportes/seguridad" },
    ],
  },
  {
    name: "Historial",
    href: "/historial",
    icon: History,
  },
  {
    name: "Configuración",
    href: "/config",
    icon: Settings,
  },
]

interface AppSidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export function AppSidebar({ collapsed, onToggle }: AppSidebarProps) {
  const pathname = usePathname()
  const [expandedItems, setExpandedItems] = React.useState<string[]>([])

  const toggleExpanded = (name: string) => {
    setExpandedItems((prev) => (prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]))
  }

  return (
    <div
      className={cn(
        "flex h-full flex-col border-r bg-sidebar transition-all duration-300",
        collapsed ? "w-16" : "w-64",
      )}
    >
      <div className="flex h-14 items-center justify-between px-4 border-b">
        {!collapsed && <h2 className="text-lg font-semibold text-sidebar-foreground">Los Vecinos Ruidosos</h2>}
        <Button variant="ghost" size="icon" onClick={onToggle} className="h-8 w-8">
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <ScrollArea className="flex-1 px-2 py-4">
        <nav className="space-y-1">
          {navigation.map((item) => {
            const isActive =
              pathname === item.href || (item.children && item.children.some((child) => pathname === child.href))
            const isExpanded = expandedItems.includes(item.name)

            if (item.children) {
              return (
                <div key={item.name}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-start h-9",
                      isActive && "bg-sidebar-accent text-sidebar-accent-foreground",
                    )}
                    onClick={() => !collapsed && toggleExpanded(item.name)}
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    {!collapsed && (
                      <>
                        <span className="ml-3 text-sm">{item.name}</span>
                        <ChevronRight
                          className={cn("ml-auto h-4 w-4 transition-transform", isExpanded && "rotate-90")}
                        />
                      </>
                    )}
                  </Button>
                  {!collapsed && isExpanded && (
                    <div className="ml-6 mt-1 space-y-1">
                      {item.children.map((child) => (
                        <Link key={child.href} href={child.href}>
                          <Button
                            variant="ghost"
                            className={cn(
                              "w-full justify-start h-8 text-sm",
                              pathname === child.href && "bg-sidebar-accent text-sidebar-accent-foreground",
                            )}
                          >
                            {child.name}
                          </Button>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            }

            return (
              <Link key={item.name} href={item.href}>
                <Button
                  variant="ghost"
                  className={cn(
                    "w-full justify-start h-9",
                    isActive && "bg-sidebar-accent text-sidebar-accent-foreground",
                  )}
                >
                  <item.icon className="h-4 w-4 shrink-0" />
                  {!collapsed && <span className="ml-3 text-sm">{item.name}</span>}
                </Button>
              </Link>
            )
          })}
        </nav>
      </ScrollArea>
    </div>
  )
}
