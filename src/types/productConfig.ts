// Representa um produto configurável
export interface ProductConfig {
  id: string
  name: string
  basePrice: number 
  description: string
  assets?: {
    preview2d?: string
    preview3d?: string
  }
  affects?: string[] // partes afetadas globalmente (ex.: corpo, tampa)
  checklist: string[] // resumo das funcionalidades do produto
  steps?: Step[]
}

// Cada passo (ex.: "Impressão", "Cor e tamanho", "Ícones e Frases")
export interface Step {
  id: number
  title: string
  substeps: Substep[]
}

// Cada etapa dentro do passo (ex.: cor, tamanho, ícone, frase, tipografia)
export interface Substep {
  id: string
  title?: string
  layout?: LayoutType
  options?: OptionProduct[]
  // Campo opcional para quando for input direto (ex.: texto customizado)
  maxLength?: number
}

// Tipos possíveis de etapas
export type SubstepType =
  | "color"
  | "select"
  | "text"
  | "icons"
  | "preview"

// Layouts de UI possíveis
export type LayoutType = "list" | "grid" | "swatches" | "icons"

// Opções disponíveis dentro de uma etapa
export interface  OptionProduct {
  value: string
  label: string
  priceDelta?: number
  hex?: string // usado em cores
  affects?: string[] // quais partes do produto essa opção altera
  category?: string | null // ex.: Visual, Auditiva, Geral
  lucideId?: string | null // referência ao ícone
  maxLength?: number // usado em frases personalizadas
  observation?: string // observações adicionais sobre a opção
}
