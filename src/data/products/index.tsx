import { ProductConfig } from "@/types/productConfig";
import bottleJson from './inklua-bottle.json'
import braceletJson from './inklua-bracelet.json'

// Lista de produtos para fácil iteração em UIs
export const products: ProductConfig[] = [
    bottleJson as unknown as ProductConfig,
    braceletJson as unknown as ProductConfig,
]

// (Opcional) Mapa por id para acessos diretos sem percorrer o array
export const productsById: Record<string, ProductConfig> = Object.fromEntries(
    products.map(p => [p.id, p as ProductConfig])
)