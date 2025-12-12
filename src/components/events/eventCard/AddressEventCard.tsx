import { EventItem } from "@/types/event"
import { MapPin } from "lucide-react"

interface AddressEventCardProps {
    highContrastDark: boolean
    data: EventItem
}


export default function AddressEventCard({ highContrastDark, data }: AddressEventCardProps) {
    function formatarEndereco(data: EventItem) {
        const partes = [
            data.logradouro,
            data.numero,
            data.complemento,
            data.bairro,
            data.cidade,
        ].filter(Boolean)
        return partes.join(", ")
    }
    return (
        <>
            <span className='sr-only'>
                Local do evento: {formatarEndereco(data)}
            </span>
            <p
                aria-hidden="true"
                id={`evento-${data.id_evento}-info`}
                className={`flex gap-2 items-start ${highContrastDark ? 'text-white' : 'text-[#717582]'}`}
            >
                <MapPin className="w-4 h-4 mt-[2px] shrink-0" aria-hidden="true" />
                {formatarEndereco(data)}
            </p>
        </>
    )
}
