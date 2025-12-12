import { ClientAccessibility } from "./client";

export interface EventAccessibility {
  id_tipo_acessibilidade: number;
  nome: string;
  categoria: string;
}

export interface EventItem {
  acessibilidades: EventAccessibility[]; 
  bairro?: string;
  cep?: number | string;
  cidade?: string;
  complemento?: string;
  data_fim: string | Date;
  data_inicio: string | Date;
  destaque?: boolean;
  fk_empresa_id_empresa?: number;
  hashtags?: string[];
  id_evento: number;
  imagem?: string;
  logradouro?: string;
  nome: string;
  numero?: number | string;
  slug?: string;
  uf?: string;
}

