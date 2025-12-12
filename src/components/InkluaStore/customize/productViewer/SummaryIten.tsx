import { hexColorLabel, phraseLabel, sizeLabel } from "@/constants/inkluaStore"
import * as LucideIcons from "lucide-react"

export function SummaryIten({ id, value }) {
    switch (id) {
        case "color":
            return (
                <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span>Cor:</span>
                    {value && (
                        <span className="text-gray-900 flex items-center gap-2">
                            <span
                                className="w-4 h-4 rounded-full border border-gray-200"
                                style={{ backgroundColor: value }}
                            ></span>
                            {hexColorLabel[value] || value}
                        </span>
                    )}
                </div>
            )

        case "size":
            return (
                <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span>Tamanho:</span>
                    <span className="text-gray-900">{sizeLabel[value]}</span>
                </div>
            )

        case "icon": {
            const IconComponent =
                LucideIcons[value?.charAt(0).toUpperCase() + value?.slice(1)]
            return (
                <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span>Ícone:</span>
                    {IconComponent && <IconComponent className="text-gray-900" />}
                </div>
            )
        }

        case "phrase":
            return (
                <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span>Frase:</span>
                    <span className="text-gray-900">{phraseLabel[value]}</span>
                </div>
            )

        case "typography":
            return (
                <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span>Fonte:</span>
                    <span className="text-gray-900">{value}</span>
                </div>
            )

        default:
            return null
    }
}
