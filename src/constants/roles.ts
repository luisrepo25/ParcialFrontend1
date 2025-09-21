export const USER_ROLES = {
  admin: 'Administrador',
  guardia: 'Guardia',
  propietario: 'Propietario',
  inquilino: 'Inquilino'
} as const

export const USER_ROLES_LIST = ['admin', 'guardia', 'propietario', 'inquilino'] as const

export type UserRole = keyof typeof USER_ROLES