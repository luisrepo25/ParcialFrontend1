export interface User {
  id: string
  condominio: string
  nombre: string
  email: string
  telefono: string
  unidad: string
  rol: "admin" | "guardia" | "propietario" | "inquilino"
  estado: "activo" | "inactivo"
  fechaRegistro: string
  documentoIdentidad: string
  fechaNacimiento: string
  profesion: string
  vehiculos: string[]
}

export type UserRole = User["rol"]
export type UserStatus = User["estado"]