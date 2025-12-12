import { useAccessibilityContext } from '@/contexts/AccessibilityContext'
import { useModalContext } from '@/contexts/ModalContext'
import { transformaData } from "@/utils/auth"
import { Building2, Calendar, MapPin } from 'lucide-react'
import React from 'react'


export default function AssessmentNotfication({ notificacao }) {
    const { highContrastLight, highContrastDark } = useAccessibilityContext()
    const { openModal } = useModalContext()
    return (
        <div role="list" aria-label={`Notificação`} className={`flex flex-col gap-4 p-4 rounded-lg border-1 ${highContrastLight ? 'border-azul-principal-950' : highContrastDark ? 'border-white' : 'border-gray-200'}`}>
            <div className=" flex justify-between">
                <h3 aria-label={`Nome do evento, ${notificacao.nome_evento}`} className={`text-xl font-medium ${highContrastDark ? 'text-white' : 'text-gray-700'}`}>{notificacao.nome_evento}</h3>
                {notificacao.lida && (
                    <div className={`flex items-center justify-center ${highContrastDark ? "text-roxo-principal-400 border-roxo-principal-400 border-2" : "bg-roxo-principal-100 text-roxo-principal-600 border-roxo-principal-600 border-1"} select-none rounded-full px-3 py-1 text-center`}><p >Já valiado</p></div>
                )}
            </div>
            <div className="flex justify-between items-end pl-2">
                <ul role="list" aria-label="informações do evento" className="text-gray-500 font-normal flex flex-col gap-2">
                    <li role="listitem" className="flex gap-3 justify-start items-center">
                        <Calendar className="text-gray-500" size={20} />
                        <span className="sr-only">Data completa</span>
                        <p>{transformaData(notificacao.data_evento).data_completa}</p>
                    </li>
                    <li role="listitem" aria-label="Endereço do evento" className="flex gap-3 justify-start items-center">
                        <MapPin className="text-gray-500" size={20} />
                        <span className="sr-only">Endereço</span>
                        <p>{notificacao.local_evento}</p>
                    </li>
                    <li aria-label="Empresa criadora do evento" className="flex gap-3 justify-start items-center">
                        <Building2 className="text-gray-500" size={20} />
                        <span className="sr-only">Empresa criadora do evento</span>
                        <p>{notificacao.nome_empresa}</p>
                    </li>
                </ul>
                {notificacao.lida && (
                    <button
                        className={`bg-gray-300 text-gray-500 flex-shrink-0 flex items-center justify-cente border-1 border-gray-400 text-base rounded-lg px-4 py-1 cursor-pointer focus-outline`}
                        onClick={() => openModal({ type: "avaliacao", data: { idEvento: notificacao.fk_id_evento, idNotificacao: notificacao.id_notificacao } })}
                    >
                        Editar Avaliação
                    </button>
                )}
            </div>
            {!notificacao.lida && (
                <div className={`flex justify-between gap-6`}>
                    <div className="border-laranja-principal-500 bg-[#FFF2DB] rounded-lg text-laranja-principal-600 text-base px-3 py-2 border-1 flex-1 text-center ">
                        <p>Sua opinião melhora a acessibilidade!</p>
                    </div>
                    <button aria-label={`Avaliar evento ${notificacao.nome_evento}`}
                        className={`cursor-pointer bg-roxo-principal-600 text-white cursor-pointer" flex-shrink-0 flex items-center justify-cente font-medium text-base rounded-lg px-5 py-2 `}
                        onClick={() => openModal({ type: "avaliacao", data: { idEvento: notificacao.fk_id_evento, idNotificacao: notificacao.id_notificacao } })}
                    >
                        Avaliar
                    </button>
                </div>
            )}
        </div>
    )
}
