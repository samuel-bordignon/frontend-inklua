export interface EventResponse {
    event: EventData
    enterprise: EnterpriseData
    ticket: TicketData[]
    accessibility: AccessibilityData[]
}
export interface EventData {
    id: string
    nome: string
    data_inicio: string
    data_fim: string
    descricao: string
    imagem: string
    cep: string
    uf: string
    cidade: string
    bairro: string
    logradouro: string
    complemento: string
    numero: string
    destaque: boolean
    slug: string
    fk_empresa_id_empresa: string
    ticket: string[]
}
export interface EnterpriseData {
    id: string
    email: string
    first_name: string
    enterprise_profile: EnterpriseProfile
}

export interface EnterpriseProfile {
    id: string
    cnpj: string
    logo: string
    banner: string
    sobre: string
    slug: string
    telefone: string
    stripe_account_id: string | null
    data_criacao: string
    custom_user: string
}
export interface TicketData {
    id: string
    nome: string
    modalidade: string
    data_inicio: string
    data_fim: string
}
export interface AccessibilityData {
    id: number
    nome: string
    descricao: string
    categoria: "FISICA" | "AUDITIVA" | "VISUAL" | "COGNITIVA" | "COMUNICATIVA"
}
