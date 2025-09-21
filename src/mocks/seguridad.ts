import { Visitor, AccessLog, Anomaly, EvidenceItem } from "@/types/seguridad"

export const mockVisitors: Visitor[] = [
  {
    id: "1",
    condominio: "villa-verde",
    nombre: "Juan Pérez",
    documento: "12345678",
    telefono: "+1 234-567-8900",
    vehiculo: "ABC-123",
    unidadVisita: "301",
    unidadDestino: "301",
    fechaVisita: "2024-12-20",
    horaEntrada: "14:30",
    horaSalida: "18:45",
    estado: "completado",
    autorizadoPor: "María García",
    observaciones: "Visita familiar",
    qrCode: "/qr-code-for-visitor-access.jpg"
  },
  {
    id: "2",
    condominio: "las-palmas",
    nombre: "Ana López",
    documento: "87654321",
    telefono: "+1 234-567-8901",
    unidadVisita: "102",
    unidadDestino: "102",
    fechaVisita: "2024-12-20",
    horaEntrada: "16:00",
    estado: "dentro",
    autorizadoPor: "Carlos Ruiz",
    observaciones: "Técnico de reparaciones",
    qrCode: "/qr-code-for-technician.jpg"
  }
]

export const mockAccessLogs: AccessLog[] = [
  {
    id: "1",
    condominio: "villa-verde",
    tipo: "entrada",
    metodo: "reconocimiento",
    usuario: "María García",
    unidad: "301",
    ubicacion: "Principal",
    fecha: "2024-12-20",
    hora: "8:30:00",
    estado: "exitoso",
    dispositivo: "Lector Principal",
    evidencia: ["Foto de entrada", "Log del sistema"]
  },
  {
    id: "2",
    condominio: "villa-verde",
    tipo: "entrada",
    metodo: "codigo",
    usuario: "",
    unidad: "",
    ubicacion: "Principal",
    fecha: "2024-12-20",
    hora: "14:30:00",
    estado: "exitoso",
    dispositivo: "Terminal Principal",
    visitante: "Carlos Visitante",
    evidencia: ["QR Code escaneado"]
  },
  {
    id: "3",
    condominio: "villa-verde",
    tipo: "entrada",
    metodo: "tarjeta",
    usuario: "",
    unidad: "",
    ubicacion: "Garaje",
    fecha: "2024-12-20",
    hora: "19:45:00",
    estado: "denegado",
    dispositivo: "Lector Garaje",
    vehiculo: "ABC-123",
    evidencia: ["Foto de placa", "Log del sistema"]
  },
  {
    id: "4",
    condominio: "villa-verde",
    tipo: "entrada",
    metodo: "tarjeta",
    usuario: "Ana López",
    unidad: "205",
    ubicacion: "Piscina",
    fecha: "2024-12-20",
    hora: "22:15:00",
    estado: "denegado",
    dispositivo: "Terminal Piscina",
    evidencia: ["Tarjeta escaneada"]
  }
]

export const mockAnomalies: Anomaly[] = [
  {
    id: "1",
    condominio: "villa-verde",
    tipo: "ruido",
    titulo: "Música alta en horario nocturno",
    descripcion: "Reporte de música excesivamente alta después de las 22:00",
    ubicacion: "Unidad 205",
    fecha: "2024-12-19",
    hora: "23:30",
    fechaReporte: new Date("2024-12-19T23:30:00"),
    reportadoPor: "Vecino Unidad 206",
    estado: "investigando",
    prioridad: "media",
    asignadoA: "Guardia de Turno",
    evidencia: [
      {
        id: "ev1",
        type: "image",
        url: "/security-camera-footage.png",
        description: "Captura de cámara de seguridad",
        timestamp: new Date("2024-12-19T23:30:00")
      }
    ]
  },
  {
    id: "2",
    condominio: "las-palmas",
    tipo: "parqueo",
    titulo: "Vehículo mal estacionado",
    descripcion: "Auto parqueado en espacio reservado para visitantes",
    ubicacion: "Estacionamiento B",
    fecha: "2024-12-20",
    hora: "14:15",
    fechaReporte: new Date("2024-12-20T14:15:00"),
    fechaCierre: new Date("2024-12-20T16:30:00"),
    resolucion: "Se contactó al propietario y el vehículo fue reubicado",
    reportadoPor: "Administración",
    estado: "resuelto",
    prioridad: "baja",
    evidencia: [
      {
        id: "ev2",
        type: "image",
        url: "/illegally-parked-car.jpg",
        description: "Vehículo mal estacionado",
        timestamp: new Date("2024-12-20T14:15:00")
      }
    ]
  }
]