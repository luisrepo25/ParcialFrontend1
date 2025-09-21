import { MaintenanceRequest, MaintenanceTask } from "@/types/mantenimiento"

export const mockMaintenanceRequests: MaintenanceRequest[] = [
  {
    id: "1",
    condominio: "villa-verde",
    tipo: "plomeria",
    categoria: "plomeria",
    titulo: "Fuga de agua en baño principal",
    descripcion: "Se detectó una fuga de agua en el baño principal de la unidad 301. El agua está goteando del techo hacia el departamento de abajo.",
    ubicacion: "Unidad 301 - Baño principal",
    unidad: "301",
    prioridad: "alta",
    estado: "pendiente",
    fechaSolicitud: new Date("2024-12-18T09:30:00"),
    fechaAsignacion: new Date("2024-12-18T11:00:00"),
    solicitante: "María García",
    asignadoA: "Juan Fontanero",
    costoEstimado: 150000,
    evidencia: [
      {
        id: "ev1",
        type: "image",
        url: "/placeholder.jpg",
        description: "Fuga en el techo del baño",
        timestamp: new Date("2024-12-18T09:30:00")
      }
    ],
    observaciones: "Requiere atención urgente para evitar daños mayores"
  },
  {
    id: "2",
    condominio: "villa-verde",
    tipo: "electricidad",
    categoria: "electricidad",
    titulo: "Problema con la iluminación del pasillo",
    descripcion: "Las luces del pasillo del segundo piso se apagan y encienden intermitentemente.",
    ubicacion: "Pasillo segundo piso",
    unidad: "Área Común",
    prioridad: "media",
    estado: "pendiente",
    fechaSolicitud: new Date("2024-12-19T14:20:00"),
    solicitante: "Administración",
    costoEstimado: 80000,
    observaciones: "Posible problema en el cableado"
  },
  {
    id: "3",
    condominio: "las-palmas",
    tipo: "jardineria",
    categoria: "jardineria",
    titulo: "Mantenimiento de jardines comunes",
    descripcion: "Poda de árboles y plantas, riego y limpieza general de las áreas verdes.",
    ubicacion: "Jardines comunes",
    unidad: "Área Común",
    prioridad: "baja",
    estado: "pendiente",
    fechaSolicitud: new Date("2024-12-15T08:00:00"),
    fechaAsignacion: new Date("2024-12-16T07:00:00"),
    fechaCompletado: new Date("2024-12-17T16:00:00"),
    solicitante: "Comité de jardines",
    asignadoA: "Empresa Jardines SA",
    costoEstimado: 200000,
    costoReal: 180000,
    evidencia: [
      {
        id: "ev2",
        type: "image",
        url: "/placeholder.jpg",
        description: "Jardines después del mantenimiento",
        timestamp: new Date("2024-12-17T16:00:00")
      }
    ],
    observaciones: "Trabajo completado satisfactoriamente"
  }
]

export const mockMaintenanceTasks: MaintenanceTask[] = [
  {
    id: "1",
    condominio: "villa-verde",
    tipo: "preventivo",
    titulo: "Revisión mensual de ascensores",
    descripcion: "Inspección y mantenimiento preventivo de todos los ascensores del edificio.",
    ubicacion: "Ascensores A y B",
    frecuencia: "mensual",
    prioridad: "alta",
    estado: "completado",
    fechaCreacion: new Date("2024-12-01T00:00:00"),
    fechaAsignacion: new Date("2024-12-18T08:00:00"),
    fechaVencimiento: new Date("2024-12-20T00:00:00"),
    fechaCompletado: new Date("2024-12-19T14:30:00"),
    asignadoA: "Técnico Ascensores",
    tecnico: "Técnico Ascensores",
    costoEstimado: 120000,
    costoReal: 115000,
    costo: 115000,
    horasEstimadas: 4,
    horasReales: 3.5,
    materiales: ["Aceite para motor", "Filtros", "Cable de acero"],
    instrucciones: "Revisar cables, frenos, puertas y sistema de emergencia",
    observaciones: "Mantenimiento completado sin novedad. Próxima revisión: Enero 2025"
  },
  {
    id: "2",
    condominio: "villa-verde",
    tipo: "preventivo",
    titulo: "Limpieza de tanques de agua",
    descripcion: "Limpieza y desinfección de todos los tanques de agua del edificio.",
    ubicacion: "Tanques de agua - Azotea",
    frecuencia: "trimestral",
    prioridad: "alta",
    estado: "pendiente",
    fechaCreacion: new Date("2024-12-10T00:00:00"),
    fechaVencimiento: new Date("2024-12-25T00:00:00"),
    asignadoA: "Empresa Limpieza",
    costoEstimado: 300000,
    instrucciones: "Vaciar, limpiar, desinfectar y llenar nuevamente los tanques",
    observaciones: "Coordinar con administración para corte de agua"
  },
  {
    id: "3",
    condominio: "las-palmas",
    tipo: "correctivo",
    titulo: "Reparación de portón principal",
    descripcion: "El portón automático principal presenta fallas en el motor de apertura.",
    ubicacion: "Entrada principal",
    prioridad: "media",
    estado: "en-progreso",
    fechaCreacion: new Date("2024-12-18T12:00:00"),
    fechaVencimiento: new Date("2024-12-22T00:00:00"),
    asignadoA: "Técnico Automatización",
    costoEstimado: 250000,
    evidencia: [
      {
        id: "ev3",
        type: "image",
        url: "/placeholder.jpg",
        description: "Motor del portón dañado",
        timestamp: new Date("2024-12-18T12:00:00")
      }
    ],
    instrucciones: "Revisar motor, sensores y sistema de control",
    observaciones: "Portón funcionando en modo manual mientras se repara"
  }
]