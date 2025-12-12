'use client'
import { useAccessibilityContext } from "@/contexts/AccessibilityContext"
import { useModalContext } from "@/contexts/ModalContext"
import NotificatinTrackOrder from "./NotificatinTrackOrder"

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogOverlay,
} from "@/components/ui/dialog"

import { useAuthContext } from "@/contexts/AuthContext"
import { BellRing } from "lucide-react"
import AssessmentNotfication from "./AssessmentNotfication"

export default function ModalNotfication() {
    const { user } = useAuthContext()
    const { highContrastLight, highContrastDark } = useAccessibilityContext()
    const { closeModal, modal } = useModalContext()
    const notificacoesLidas = user.client_profile.notification.filter((not) => not.lida === false)
    const totalLidas = notificacoesLidas.length

    return (
        <Dialog open={modal.type === "notification"} onOpenChange={closeModal}>
            <DialogOverlay />
            <DialogContent
                aria-modal="true"
                aria-label="Modal de notificações"
                tabIndex={-1}
                className={`
                   xl:w-23/50 h-9/10 focus-outline rounded-lg z-50 p-1 flex flex-col gap-4 text-gray-500
                    ${highContrastDark ? "bg-black border-white border-2" :
                        highContrastLight ? 'border-azul-principal-950 border-2' :
                            "bg-white border-gray-300 border-1"} 
                    `}
                onInteractOutside={(event) => {
                    event.preventDefault() // impede que feche ao clicar fora
                }}
            >
                <DialogHeader className="flex justify-between items-start p-8 h-24">
                    <DialogTitle className={`flex justify-center items-center gap-3 font-medium ${highContrastDark ? 'text-white' : 'text-gray-900'}`}>
                        <BellRing className="w-8 h-8" />Avaliações Pendentes
                    </DialogTitle>

                    <DialogDescription className="text-gray-500">
                        {`Você tem ${totalLidas} ${totalLidas === 1 ? 'evento' : 'eventos'} aguardando sua avaliação`}
                    </DialogDescription>
                </DialogHeader>
                {(user.client_profile.notification.length > 0 || user.client_profile.sale_product.length > 0) ? <div className="flex flex-col gap-4 px-8 overflow-y-auto">
                    {user.client_profile.notification.map((notificacao) => (
                        <AssessmentNotfication notificacao={notificacao} />
                    ))}
                    {user.client_profile.sale_product.map(product => (
                        <NotificatinTrackOrder key={product.id} saleId={product.id} saleDate={product.sale_date} productName={product.product.name.toLowerCase()} />
                    ))}
                </div>
                    :
                    <div className="flex m-auto">
                        <div className="flex flex-col items-center space-y-[2vh]">
                            <img className="w-[8vw]" src="/icons/notificacao.svg" alt="" />
                            <h2 role="dialog" aria-live="assertive" className="text-[1.5vw] text-azul-principal-950 font-medium">Você ainda não possui notificações!</h2>
                        </div>
                    </div>}
            </DialogContent>
            {closeModal && <p className="sr-only" role="alert">Modal de notificações fechado</p>}
        </Dialog>
    )
}
