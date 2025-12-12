'use client'

import { useState, useMemo } from 'react'
import { Search, Package, MapPin, Building2, PackageSearch, Barcode, ArrowDownFromLine, ArrowDown01 } from 'lucide-react'

type Status = 'disponível' | 'reservado' | 'indisponível'

type ProductLocation = {
    id: number
    produto: string
    coluna: string
    andar: number
    posicao: string
    status?: Status
}

const productsData: ProductLocation[] = [
    { id: 1, produto: 'GARRAFA INKLUA', coluna: 'A', andar: 1, posicao: 'A1', status: 'disponível' },
    { id: 2, produto: 'GARRAFA INKLUA', coluna: 'A', andar: 2, posicao: 'A2', status: 'disponível' },
    { id: 3, produto: 'GARRAFA INKLUA', coluna: 'B', andar: 1, posicao: 'B1', status: 'reservado' },
    { id: 4, produto: 'BRACELETE INTELIGENTE', coluna: 'C', andar: 3, posicao: 'C3', status: 'disponível' },
    { id: 5, produto: 'BRACELETE INTELIGENTE', coluna: 'A', andar: 1, posicao: 'A1-B', status: 'reservado' },
    { id: 6, produto: 'BRACELETE INTELIGENTE', coluna: 'D', andar: 2, posicao: 'D2', status: 'indisponível' },
]

export default function InventoryTable() {
    const [searchQuery, setSearchQuery] = useState('')

    const filteredProducts = useMemo(() => {
        const q = searchQuery.toLowerCase()
        return productsData.filter((p) =>
            [p.produto, p.posicao, p.status].some((field) =>
                field.toLowerCase().includes(q)
            )
        )
    }, [searchQuery])

    const badge = {
        disponível: 'bg-emerald-100 text-emerald-700 border border-emerald-300',
        reservado: 'bg-amber-100 text-amber-700 border border-amber-300',
        indisponível: 'bg-red-100 text-red-700 border border-red-300'
    }

    return (
        <div className="flex flex-col min-h-screen bg-[#F9FAFB] gap-10 py-10">
            {/* Header geral */}
            <div className="mb-2 ml-25">
                <div className="flex items-center gap-3">
                    <Package className="h-10 w-10 text-roxo-principal-600" />
                    <h1 className="text-3xl font-extrabold tracking-tight">
                        Inventário de Produtos
                    </h1>
                </div>
                <p className="text-base text-neutral-500">
                    Consulte a localização, status e disponibilidade dos produtos.
                </p>
            </div>

            {/* Card principal */}
            <div className="w-[90%] mx-auto bg-white dark:bg-neutral-900 shadow-md rounded-3xl p-8 border border-neutral-200 dark:border-neutral-800">

                {/* Cabeçalho interno */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-2xl font-semibold flex gap-3"><PackageSearch className='w-6 h-6 text-roxo-principal-600' /> Localização de Produtos</h2>
                        <p className="text-base text-neutral-500">
                            Visualize e gerencie as posições de todos os produtos
                        </p>
                    </div>

                    {/* Campo de busca ampliado */}
                    <div className="relative w-96">
                        <Search className="absolute left-4 top-3 h-5 w-5 text-neutral-500" />
                        <input
                            type="text"
                            placeholder="Buscar produto, Posição ou Status..."
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-base"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                {/* Tabela ampliada */}
                <div className="overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-800">
                    <table className="w-full text-base table-auto">
                        <thead className="bg-neutral-100 dark:bg-neutral-800">
                            <tr className="text-left text-neutral-700 dark:text-neutral-400">

                                <th className="py-4 px-5">
                                    <div className="flex items-center gap-2">
                                        <ArrowDown01 className="w-5 h-5" /> #
                                    </div>
                                </th>

                                <th className="py-4 px-5">
                                    <div className="flex items-center gap-2">
                                        <Barcode className="w-5 h-5" /> Produto
                                    </div>
                                </th>

                                <th className="py-4 px-5">Coluna</th>

                                <th className="py-4 px-5">
                                    <div className="flex items-center gap-2">
                                        <Building2 className="w-5 h-5" /> Andar
                                    </div>
                                </th>

                                <th className="py-4 px-5">
                                    <div className="flex items-center gap-2">
                                        <MapPin className="w-5 h-5" /> Posição
                                    </div>
                                </th>

                                <th className="py-4 px-5">Status</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-neutral-200 dark:divide-neutral-700">
                            {filteredProducts.map((p) => (
                                <tr
                                    key={p.id}
                                    className="hover:bg-neutral-50 dark:hover:bg-neutral-800 transition"
                                >
                                    <td className="py-4 px-5 font-medium">{p.id}</td>

                                    <td className="py-4 px-5">{p.produto}</td>

                                    <td className="py-4 px-5">
                                        <span className="px-3 py-1 rounded-lg bg-neutral-200 text-neutral-700 dark:bg-neutral-700 dark:text-neutral-200 font-medium">
                                            {p.coluna}
                                        </span>
                                    </td>

                                    <td className="py-4 px-5">
                                        <div className="flex items-center gap-2">
                                            <Building2 className="w-5 h-5 text-neutral-500" />
                                            {p.andar}°
                                        </div>
                                    </td>

                                    <td className="py-4 px-5">
                                        <span className="px-3 py-1 rounded-lg bg-neutral-200 dark:bg-neutral-700 font-medium">
                                            {p.posicao}
                                        </span>
                                    </td>

                                    <td className="py-4 px-5">
                                        <span
                                            className={`px-3 py-1 rounded-lg font-medium ${badge[p.status ?? 'disponível']
                                                }`}
                                        >
                                            {p.status === 'disponível' && 'Disponível'}
                                            {p.status === 'reservado' && 'Reservado'}
                                            {p.status === 'indisponível' && 'Indisponível'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>

                <p className="mt-4 text-neutral-500 text-sm">
                    Mostrando {filteredProducts.length} de {productsData.length} produtos
                </p>
            </div>
        </div>
    )
}
