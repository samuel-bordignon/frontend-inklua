'use server'

import AccessibilityEvent from "@/components/events/eventDetails/accessibilityEvent/AccessibilityEvent"
import BannerEvent from "@/components/events/eventDetails/BannerEvent"
import Comentarios from "@/components/events/eventDetails/Comentarios"
import DescriptionEvent from "@/components/events/eventDetails/DescriptionEvent"
import EmpresaCard from "@/components/events/eventDetails/EmpresaCard"
import EnderecoEvento from "@/components/events/eventDetails/EnderecoEvento"
import TicketsEvent from "@/components/events/eventDetails/TicketsEvent"
import Navbar from "@/components/nav/Navbar"

import { EventResponse } from "@/components/events/eventDetails/types"
import { getEvent } from "@/services/eventos"

interface PageProps {
    params: {
        evento: string
    }
}

export default async function Page({ params }: PageProps) {
    const { evento } = await params
    const eventPage: EventResponse = await getEvent(evento)
    console.log(eventPage)
    const eventData = eventPage.event
    const enterpriseData = eventPage.enterprise
    const accessibilitysData = eventPage.accessibility
    const ticketsData = eventPage.ticket

    return (
        <div className="relative h-screen w-full bg-cover bg-center">
            <Navbar />
            <div className="relative h-full w-full flex flex-col gap-10 py-18 px-40">
                <BannerEvent imagem={eventData.imagem} data_inicio={eventData.data_inicio} cidade={eventData.cidade} logradouro={eventData.logradouro} numero={eventData.numero} nome={eventData.nome} />
                <div className="flex gap-7 mb-10">
                    <div className="flex flex-col gap-7 w-6/10">
                        <EmpresaCard slug={enterpriseData.enterprise_profile.slug} nome={enterpriseData.first_name} imagem={enterpriseData.enterprise_profile.logo} />
                        <AccessibilityEvent accessibilitys={accessibilitysData} />
                        <EnderecoEvento evento={eventData} />
                        <DescriptionEvent description={eventData.descricao} />
                        <Comentarios fk_evento_id_evento={eventData.id} />
                        {/* eduardo colocar componente comentario */}
                    </div>
                    <div className="w-4/10">
                        <TicketsEvent ingressos={ticketsData} nomeEvento={eventData.nome} empresa_id={enterpriseData.id} />
                    </div>
                </div>
            </div>

        </div>
    )
}
