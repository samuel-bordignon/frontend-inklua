'use client'
import { useRouter } from "next/navigation"
import { useAccessibilityContext } from "@/contexts/AccessibilityContext";

export default function EmpresaCard({ nome, slug, imagem }) {
    const { highContrastDark, highContrastLight } = useAccessibilityContext()
    const highContrastClass = highContrastDark ? 'bg-black text-white border-white' : highContrastLight ? 'border-azul-principal-950' : 'bg-white border-[#E4E6EC] text-[#71717A]';
    const numeroEstrelinhas = 5
    const router = useRouter()
    return (
        <div className={`${highContrastClass} rounded-lg px-5 py-5 flex items-center justify-center gap-5 border-2`}>
            <div className={`h-[60px] w-[60px] rounded-full overflow-hidden border-2 ${highContrastDark ? 'bg-gray-900': highContrastLight && 'bg-gray-500'}`}>
                {!highContrastDark && !highContrastLight &&
                    <img 
                    src={`/empresaImages/1.png`} 
                    alt="Logo da empresa" 
                    aria-hidden='true'
                    className="w-full h-full object-cover" />}
            </div>
            <div className=" flex gap-3">
                <div className="flex items-center justify-center font-medium text-base">
                    <span aria-hidden='true'>Distribuído por <span aria-hidden='true' className="text-roxo-principal-600">{nome}</span></span>
                    <span className="sr-only">Distribuído por {nome}</span>
                </div>
                <div role="img" aria-label={`Empresa ${nome} possui avaliação de ${numeroEstrelinhas} estrelas`} className="flex gap-2 items-center">
                    {Array.from({ length: numeroEstrelinhas }, (_, index) => (
                        <img src="/icons/estrelinha.svg" alt="" className="h-4 w-4" key={index} />
                    ))}
                </div>
            </div>
            <button
                aria-label={`Visitar empresa ${nome}`}
                className="bg-roxo-principal-600 text-white rounded-lg px-4 py-2 ml-auto cursor-pointer hover:bg-roxo-principal-700 transition duration-300 ease-in-out focus-outline"
                onClick={() => router.push('/clientes/' + slug)}>
                visitar
            </button>
        </div>
    )
}
