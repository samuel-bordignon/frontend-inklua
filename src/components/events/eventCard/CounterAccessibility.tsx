import { ClientAccessibility } from "@/types/client";
import { EventAccessibility } from "@/types/event";
import { events } from "@react-three/fiber";

interface CounterAccessibilityProps {
    className?: string
    eventName: string
    eventAccessibilitys: EventAccessibility[]
    clientAccessibilitys: ClientAccessibility[]
}
export default function CounterAccessibility({ className, clientAccessibilitys, eventAccessibilitys, eventName }: CounterAccessibilityProps) {
    const calcMatchAccessibility = (clientAccessibilitys: ClientAccessibility[], eventAccessibilitys: EventAccessibility[]) => {        
        return clientAccessibilitys.filter(client => eventAccessibilitys.some(event => event.id_tipo_acessibilidade === client.accessibility.id)).length;
    }
    return (
        <div
            className={`bg-lime-500 rounded-full flex items-center justify-center p-2 gap-1 w-[50px] h-[28px] ${className}`}
            aria-label={`Evento ${eventName} tem ${calcMatchAccessibility(clientAccessibilitys, eventAccessibilitys)} acessibilidades compatíveis`}
            role="text"
        >
            <img
                src="/icons/accessibility.svg"
                alt="Ícone de acessibilidade"
                draggable={false}
                aria-hidden='true'
                className="h-4 w-4 object-contain"
            />
            <p aria-hidden='true' className='text-white font-medium text-base '>{calcMatchAccessibility(clientAccessibilitys, eventAccessibilitys)}</p>
        </div>
    )
}
