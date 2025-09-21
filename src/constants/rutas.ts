export const RUTAS = {
  DASHBOARD: '/dashboard',
  USUARIOS: '/usuarios',
  UNIDADES: '/unidades',
  FINANZAS: {
    EXPENSAS: '/finanzas/expensas',
    PAGOS: '/finanzas/pagos'
  },
  RESERVAS: '/reservas',
  SEGURIDAD: {
    ACCESOS: '/seguridad/accesos',
    VISITANTES: '/seguridad/visitantes',
    ANOMALIAS: '/seguridad/anomalias'
  },
  MANTENIMIENTO: {
    SOLICITUDES: '/mantenimiento/solicitudes',
    TAREAS: '/mantenimiento/tareas'
  }
} as const