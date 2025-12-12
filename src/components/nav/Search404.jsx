'use client'

import { useEffect } from "react"
import normalizeString from "@/utils/normalizeString"
import { useRouter } from "next/navigation"

export default function Search404(query) {
    const router = useRouter()

    return (
        <div className="w-full h-screen flex flex-col items-center justify-center space-y-[6vh]">
            <div className="relative w-[10vw] h-[10vw] rounded-full bg-roxo-principal-600/30 flex items-center justify-center">
                <img className="w-[50%] h-[50%]" src="/icons/search.svg" alt="Buscar" />
            </div>
            <div className="text-center space-y-[1.5vh]">
                <h1 className="font-semibold text-[1.5vw] text-azul-principal-950">Nenhum evento encontrado</h1>
                <p className="w-[40vw] text-[1vw]">
                    Não encontramos eventos para "{query.query}". Tente pesquisar por outros termos ou explore nossas sugestões abaixo.
                </p>
            </div>


            <button onClick={() => router.push('/clientes/search')} className="bg-roxo-principal-600 text-white font-normal rounded-[0.4vw] p-2 w-[12vw] h-9 2xl:h-14 hover:bg-roxo-principal-700 cursor-pointer transition duration-200 ease-in-out">
                <div className="flex gap-4 justify-center">
                    <img className="w-[1.2vw] h-[3vh]" src="/icons/searchWhite.svg" alt="" />
                    <p className="text-white text-[0.9vw]">Limpar pesquisa</p>
                </div>
            </button>
        </div>

    )

}