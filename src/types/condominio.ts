export type CondominiumId = "los-vecinos-ruidosos" | "villa-verde"

export interface Condominium {
  id: CondominiumId
  nombre: string
  direccion: string
  totalUnidades: number
  administrador: string
}

export interface CondominiumContextValue {
  selectedCondominio: CondominiumId
  setSelectedCondominio: (condominio: CondominiumId) => void
  condominios: Condominium[]
}