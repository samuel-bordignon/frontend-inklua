'use client'

import { useAccessibilityContext } from "@/contexts/AccessibilityContext"

export default function NotificationTriger({ conterNotificacoes, onClick }) {
    const { highContrastDark } = useAccessibilityContext()
    return (
        <button
            aria-label={`${conterNotificacoes} notificações, clique para acessar modal de notificações`}
            onClick={onClick}
            className={`relative cursor-pointer w-10 h-full flex items-center justify-center focus-outline`}>
            <img src={`${highContrastDark ? '/icons/notificacao-branco.svg' : '/icons/notificacao.svg'}`} alt="ícone de notificações"/>

            {conterNotificacoes > 0 && (
                <div className="absolute top-5 right-1 bg-roxo-principal-600 text-white text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center pt-[2px]">
                    {conterNotificacoes}
                </div>
            )}
        </button>
)
}
