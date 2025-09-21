import type { User, Unit, CondominiumId } from '@/types'

export interface SearchResult {
  id: string
  title: string
  subtitle: string
  category: string
  url: string
  condominio: string
}

// Extended user data for both condominiums
export const allUsers: User[] = [
  // Los Vecinos Ruidosos users
  {
    id: "1",
    condominio: "los-vecinos-ruidosos",
    nombre: "Juan Pérez",
    email: "juan.perez@email.com",
    telefono: "+1 234-567-0001",
    unidad: "A-101",
    rol: "propietario",
    estado: "activo",
    fechaRegistro: "2023-01-15",
    documentoIdentidad: "12345678",
    fechaNacimiento: "1985-05-20",
    profesion: "Ingeniero",
    vehiculos: ["ABC-123", "DEF-456"],
  },
  {
    id: "2",
    condominio: "los-vecinos-ruidosos",
    nombre: "Ana García",
    email: "ana.garcia@email.com",
    telefono: "+1 234-567-0002",
    unidad: "A-102",
    rol: "inquilino",
    estado: "activo",
    fechaRegistro: "2023-02-10",
    documentoIdentidad: "87654321",
    fechaNacimiento: "1990-08-15",
    profesion: "Doctora",
    vehiculos: ["GHI-789"],
  },
  {
    id: "3",
    condominio: "los-vecinos-ruidosos",
    nombre: "Carlos López",
    email: "carlos.lopez@email.com",
    telefono: "+1 234-567-0003",
    unidad: "B-201",
    rol: "propietario",
    estado: "activo",
    fechaRegistro: "2023-03-05",
    documentoIdentidad: "11223344",
    fechaNacimiento: "1978-12-03",
    profesion: "Abogado",
    vehiculos: ["JKL-012"],
  },
  // Villa Verde users
  {
    id: "4",
    condominio: "villa-verde",
    nombre: "María Rodríguez",
    email: "maria.rodriguez@email.com",
    telefono: "+1 234-567-0004",
    unidad: "VV-101",
    rol: "propietario",
    estado: "activo",
    fechaRegistro: "2023-01-20",
    documentoIdentidad: "55667788",
    fechaNacimiento: "1982-04-10",
    profesion: "Arquitecta",
    vehiculos: ["MNO-345"],
  },
  {
    id: "5",
    condominio: "villa-verde",
    nombre: "Pedro Martínez",
    email: "pedro.martinez@email.com",
    telefono: "+1 234-567-0005",
    unidad: "VV-102",
    rol: "inquilino",
    estado: "activo",
    fechaRegistro: "2023-02-15",
    documentoIdentidad: "99887766",
    fechaNacimiento: "1988-09-25",
    profesion: "Contador",
    vehiculos: ["PQR-678"],
  },
]

// Extended unit data for both condominiums
export const allUnits: Unit[] = [
  // Los Vecinos Ruidosos units
  {
    id: "1",
    condominio: "los-vecinos-ruidosos",
    numero: "A-101",
    torre: "A",
    piso: 1,
    tipo: "2 dormitorios",
    area: 85,
    propietario: "Juan Pérez",
    inquilino: null,
    estado: "ocupada",
    valorExpensa: 250,
    fechaUltimoPago: "2024-01-15",
    estadoPago: "al-dia",
    observaciones: "Unidad en excelente estado",
  },
  {
    id: "2",
    condominio: "los-vecinos-ruidosos",
    numero: "A-102",
    torre: "A",
    piso: 1,
    tipo: "3 dormitorios",
    area: 120,
    propietario: "Luis Fernández",
    inquilino: "Ana García",
    estado: "ocupada",
    valorExpensa: 350,
    fechaUltimoPago: "2024-01-10",
    estadoPago: "al-dia",
    observaciones: "Inquilino responsable",
  },
  {
    id: "3",
    condominio: "los-vecinos-ruidosos",
    numero: "B-201",
    torre: "B",
    piso: 2,
    tipo: "2 dormitorios",
    area: 90,
    propietario: "Carlos López",
    inquilino: null,
    estado: "ocupada",
    valorExpensa: 280,
    fechaUltimoPago: "2023-12-15",
    estadoPago: "moroso",
    observaciones: "Pendiente pago diciembre",
  },
  // Villa Verde units
  {
    id: "4",
    condominio: "villa-verde",
    numero: "VV-101",
    torre: "Principal",
    piso: 1,
    tipo: "3 dormitorios",
    area: 110,
    propietario: "María Rodríguez",
    inquilino: null,
    estado: "ocupada",
    valorExpensa: 320,
    fechaUltimoPago: "2024-01-20",
    estadoPago: "al-dia",
    observaciones: "Unidad remodelada recientemente",
  },
  {
    id: "5",
    condominio: "villa-verde",
    numero: "VV-102",
    torre: "Principal",
    piso: 1,
    tipo: "2 dormitorios",
    area: 95,
    propietario: "Roberto Silva",
    inquilino: "Pedro Martínez",
    estado: "ocupada",
    valorExpensa: 290,
    fechaUltimoPago: "2024-01-18",
    estadoPago: "al-dia",
    observaciones: "Contrato de arrendamiento vigente",
  },
]

// Filter data by condominium
export function filterByCondominio<T extends { condominio: string }>(data: T[], selectedCondominio: string): T[] {
  return data.filter((item) => item.condominio === selectedCondominio)
}

// Get filtered users
export function getMockUsers(selectedCondominio: string): User[] {
  return filterByCondominio(allUsers, selectedCondominio)
}

// Get filtered units
export function getMockUnits(selectedCondominio: string): Unit[] {
  return filterByCondominio(allUnits, selectedCondominio)
}

// Global search functionality
export function searchGlobal(query: string, selectedCondominio: string): SearchResult[] {
  if (!query.trim()) return []

  const results: SearchResult[] = []
  const searchTerm = query.toLowerCase()

  // Search users
  const filteredUsers = allUsers.filter(
    (user) =>
      user.condominio === selectedCondominio &&
      (user.nombre.toLowerCase().includes(searchTerm) ||
        user.email.toLowerCase().includes(searchTerm) ||
        user.unidad.toLowerCase().includes(searchTerm)),
  )

  filteredUsers.forEach((user) => {
    results.push({
      id: `user-${user.id}`,
      title: user.nombre,
      subtitle: `${user.unidad} - ${user.email}`,
      category: "Usuarios",
      url: "/usuarios",
      condominio: user.condominio,
    })
  })

  // Search units
  const filteredUnits = allUnits.filter(
    (unit) =>
      unit.condominio === selectedCondominio &&
      (unit.numero.toLowerCase().includes(searchTerm) ||
        unit.propietario?.toLowerCase().includes(searchTerm) ||
        unit.inquilino?.toLowerCase().includes(searchTerm)),
  )

  filteredUnits.forEach((unit) => {
    results.push({
      id: `unit-${unit.id}`,
      title: `Unidad ${unit.numero}`,
      subtitle: `${unit.tipo} - ${unit.area}m² - ${unit.propietario}`,
      category: "Unidades",
      url: "/unidades",
      condominio: unit.condominio,
    })
  })

  // Add navigation results
  const navigationItems = [
    { title: "Dashboard", url: "/dashboard", category: "Navegación" },
    { title: "Usuarios", url: "/usuarios", category: "Navegación" },
    { title: "Unidades", url: "/unidades", category: "Navegación" },
    { title: "Expensas", url: "/finanzas/expensas", category: "Navegación" },
    { title: "Pagos", url: "/finanzas/pagos", category: "Navegación" },
    { title: "Visitantes", url: "/seguridad/visitantes", category: "Navegación" },
    { title: "Accesos", url: "/seguridad/accesos", category: "Navegación" },
    { title: "Anomalías", url: "/seguridad/anomalias", category: "Navegación" },
    { title: "Solicitudes de Mantenimiento", url: "/mantenimiento/solicitudes", category: "Navegación" },
    { title: "Tareas de Mantenimiento", url: "/mantenimiento/tareas", category: "Navegación" },
    { title: "Reservas", url: "/reservas", category: "Navegación" },
  ]

  navigationItems
    .filter((item) => item.title.toLowerCase().includes(searchTerm))
    .forEach((item) => {
      results.push({
        id: `nav-${item.url}`,
        title: item.title,
        subtitle: "Ir a sección",
        category: item.category,
        url: item.url,
        condominio: selectedCondominio,
      })
    })

  return results.slice(0, 10) // Limit to 10 results
}