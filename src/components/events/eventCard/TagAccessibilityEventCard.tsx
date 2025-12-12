interface TagAccessibilityProps {
    name: string
    category: string
}

export default function TagAccessibilityEventCard({ name, category }: TagAccessibilityProps) {
    return (
        <div
            aria-label={`Acessibilidade tipo ${category}: ${name}`}
            className="inline-block bg-laranja-principal-100 border border-laranja-principal-500 text-laranja-principal-700 text-sm rounded-full px-3 py-1">
            <p aria-hidden='true'>
                {name}
            </p>
        </div>
    )
}
