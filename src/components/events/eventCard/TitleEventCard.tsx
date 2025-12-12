interface TitleEventCardProps {
    title: string
    idEvent: number
    highContrastDark: boolean
}
export default function TitleEventCard({ title, idEvent, highContrastDark }: TitleEventCardProps) {
    return (
        <h2 
            id={`evento-${idEvent}-titulo`}
            className={`font-medium text-lg ${highContrastDark ? 'text-white' : 'text-black'} line-clamp-2`}
        >
            {title}
        </h2>
    )
}
