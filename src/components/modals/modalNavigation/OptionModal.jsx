'use client'

import { useAccessibilityContext } from "@/contexts/AccessibilityContext"
import { useRouter } from "next/navigation"
import { useModalContext } from "@/contexts/ModalContext"
import { deleteCookiesUser } from "@/lib/auth"

export default function OptionModal({ title, icon, invertIcon, path, alt }) {
    const router = useRouter()
    const { highContrastDark } = useAccessibilityContext()
    const { closeModal } = useModalContext()

    const handleOpionClick = async () => {
        if (title === 'Sair da conta') {
            localStorage.clear()
            await deleteCookiesUser()
            closeModal()
            window.location.reload()
        }
        router.push(path)
        closeModal() // Fecha o modal de navegação ao clicar em uma opção
    }
    return (
        <button
            onClick={() => handleOpionClick()}
            className="flex items-center justify-start gap-3 h-12 w-full py-3 px-4 bg-white rounded-lg cursor-pointer hover:bg-[#F4F4F5] transition-all duration-400 ease-in-out font-normal text-azul-principal-950 focus-outline"
            aria-label={title} // Descreve o botão para leitores de tela
            role="menuitem"
            aria-live='assertive'   // Útil se estiver dentro de um menu com role="menu"
        >
            <img
                src={highContrastDark ? invertIcon : icon}
                alt={alt}
                className="w-5 h-5 object-contain"

            />
            <p className="text-nowrap">{title}</p>
        </button>
    )
}

