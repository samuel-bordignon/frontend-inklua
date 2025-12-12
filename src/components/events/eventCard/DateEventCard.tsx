import { EventItem } from "@/types/event"
import { transformaData } from '@/utils/auth'
import { ChevronRight } from 'lucide-react'

export interface DateEventCardProps {
    highContrastDark: boolean;
    dataInicio: Date
    dataFim: Date
}

export default function DateEventCard({ highContrastDark, dataInicio, dataFim }: DateEventCardProps) {
    const [transformDataInicio, transformDataFim] = [transformaData(dataInicio), transformaData(dataFim)]
    return (
        <>
            <span className='sr-only'>
                Data do evento: de {transformDataInicio.data_completa} até {transformDataFim.data_completa}
            </span>
            <p
                aria-hidden="true"
                className={`flex items-center text-sm font-semibold h-5 ${highContrastDark ? "text-roxo-principal-300" : 'text-roxo-principal-600'}`}
            >
                <time dateTime={String(dataInicio)}>{transformDataInicio.data_abreviada}</time>
                <ChevronRight className="h-5 mx-1" aria-hidden="true" />
                <time dateTime={String(dataFim)}>{transformDataFim.data_abreviada}</time>
            </p>
        </>
    )
}
