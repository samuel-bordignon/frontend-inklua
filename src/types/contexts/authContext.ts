import { KeyedMutator } from "swr"

export type AuthContextType = {
    user: UserAuth | null
    isLoading: boolean
    isValidating: boolean
    mutate: KeyedMutator<UserAuth | null>
}
export type UserAuth = {
    client_profile: ClientProfile
    first_name: string
    email: string

}
export type ClientProfile = {
    id: string
    telefone: string | null
    imagem: string | null
    banner: string | null
    biografia: string | null
    inklua_coins: number
    notification: UserNotification[]
    sale_product: SaleProduct[]
    access_registration: AccessRegistration[]
    disability_type: DisabilityType;
}
export interface SaleProduct {
    id: string
    queue_order_id: string

    sale_date: Date
    delivery_forecast: Date

    status: string

    status_start_date: string
    status_finished_date: string | null

    preparation: string | null
    ready: string | null
    delivered: string | null

    product: Product
    notification: SaleNotification
}
export interface Product {
    id: string
    name: string
    color: string
    size: string
    icon: string
    client: string
    phrase: string
    typography: string
}
export interface SaleNotification {
    id: string
    sale: string
}
export interface UserNotification {
    id: string;
    message?: string;
    created_at?: string;
    lida: boolean
}

export interface AccessRegistration {
    id: string;
    accessibility: AccessibilityOption;
}

export interface AccessibilityOption {
    id: number;
    accessibility_name: string;
}
export interface DisabilityType {
  id: string;

  fisica: boolean;
  auditiva: boolean;
  visual: boolean;
  comunicativa: boolean;
  cognitiva: boolean;
  outra: boolean;
  nao_possuo: boolean;
  nao_comentar: boolean;

  outra_texto: string | null;
}