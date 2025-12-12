'use client'
import { useAccessibilityContext } from "@/contexts/AccessibilityContext";

export default function EnderecoEvento({ evento }) {
    const { highContrastDark, highContrastLight } = useAccessibilityContext()
    const highContrastClass = highContrastDark ? 'bg-black text-white border-white' : highContrastLight ? 'border-azul-principal-950' : 'bg-white border-[#E4E6EC] text-[#71717A]';
    function formatarEndereco(endereco) {
        const {
            logradouro,
            numero,
            complemento,
            bairro,
            cidade,
            uf,
            cep
        } = endereco

        // Concatena os pedaços, ignorando os nulos/undefined
        const partes = [
            logradouro,
            numero,
            complemento,
            bairro,
            cidade,
            uf,
            cep ? `CEP: ${cep}` : null,
        ].filter(Boolean)

        return partes.join(", ")
    }
    function gerarLinkGoogleMaps(evento) {
        const enderecoFormatado = formatarEndereco(evento)
        const encoded = encodeURIComponent(enderecoFormatado)
        return `https://www.google.com/maps/search/?api=1&query=${encoded}`
    }

    const enderecoCompleto = formatarEndereco(evento)
    const linkMaps = gerarLinkGoogleMaps(evento)

    return (
        <div className={`flex flex-col gap-6 rounded-lg px-5 py-5 ${highContrastClass} border-2`}>
            <div className=" flex justify-between items-center">
                <h1 className={`${highContrastDark ? 'text-white' : highContrastLight ? '' : 'text-azul-principal-950'} text-lg font-medium`}>Endereço do evento</h1>
                <a
                    href={linkMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-roxo-principal-600 font-medium mt-2 inline-block w-fit text-base focus-outline"
                >
                    Ver no Mapa
                </a>

            </div>
            <p className={`text-base ${highContrastDark ? 'text-gray-400' :'text-gray-600'}`}>{enderecoCompleto}</p>
        </div>
    )
}
