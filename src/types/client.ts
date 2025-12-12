// export interface ClientAccessibility {
//   id_tipo_acessibilidade: number;
//   nome: string;
// }

export interface ClientAccessibility {
  id: string;
  accessibility: {
    id: number;
    accessibility_name: string;
  };
}