import { EventAccessibility, EventItem } from "@/types/event";
import { EventCard } from ".";

interface AccessibilitysEventCardProps {
    data: EventItem
}

export default function AccessibilitysEventCard({ data }: AccessibilitysEventCardProps) {
    return (
        <div>
            <ul
                className="flex items-center gap-2 flex-wrap text-base"
                aria-label={`Recursos de acessibilidade — ${data.acessibilidades.length} itens`}
            >
                {data.acessibilidades.slice(0, 2).map((item: EventAccessibility, index: number) => (
                    <li key={index}>
                        <EventCard.TagAccessibility name={item.nome} category={item.categoria} />
                    </li>
                ))}
            </ul>
        </div>
    )
}
