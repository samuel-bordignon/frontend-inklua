import { motion } from "framer-motion"
import { OptionProduct } from '@/types/productConfig'
import { Paintbrush, Ruler, Sticker, Type } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import CustomizeOption from './CustomizeOption'

interface OptionRootProps {
    title: string
    options: OptionProduct[]
    subStepId: string
}

export default function Substep({ title, options, subStepId }: OptionRootProps) {
    const iconsById = {
        color: Paintbrush,
        size: Ruler,
        phrase: Type,
        icon: Sticker,
        typography: Type,
    }
    const Icon = iconsById[subStepId]

    return (
        <Card
            id={subStepId}
            className="bg-white border border-gray-100 rounded-xl px-8 shadow-ssm mx-1"
        >
            <CardHeader className="flex items-center mb-4 p-0">
                {Icon && (
                    <div className="h-8 w-8 flex items-center justify-center mr-3 bg-[#FFEDD4] rounded-md">
                        <Icon className="text-[#FD7A4A]" size={20} />
                    </div>
                )}
                <CardTitle className="text-lg font-semibold text-gray-900">
                    {title}
                </CardTitle>
            </CardHeader>

            {/* ⬇️ Faz o conteúdo animar quando muda */}
            <CardContent
                className={`grid ${subStepId === "color" || subStepId === "icon"
                    ? "grid-cols-4"
                    : "grid-cols-1"
                    } gap-4 p-0`}
            >
                {options.map((option, index) => (
                    <CustomizeOption key={index} option={option} subStepId={subStepId} />
                ))}
            </CardContent>
        </Card>
    )
}
