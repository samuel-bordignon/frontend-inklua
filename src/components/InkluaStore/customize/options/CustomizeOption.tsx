import { cn } from "@/lib/utils"
import { OptionProduct } from "@/types/productConfig"
import { useStoreContext } from "@/contexts/StoreContext"
import React from "react"
import * as LucideIcons from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

type CustomizeOptionProps = {
    subStepId: string
    option: OptionProduct
}

export default function CustomizeOption({ subStepId, option }: CustomizeOptionProps) {
    const { state, dispatch, setPhraseLabel } = useStoreContext()
    // Obtém o valor selecionado
    const selectedValue = state.completedSteps[state.currentStep] ?? state.completedSteps[state.currentStep][subStepId]
    // Verifica se a opção atual está ativa
    const isActive = selectedValue[subStepId] === option.value || selectedValue[subStepId] === option.hex || selectedValue[subStepId] === option.lucideId
    // Obtém o componente de ícone, se aplicável
    const IconComponent =
        option.lucideId &&
        LucideIcons[
        option.lucideId.charAt(0).toUpperCase() + option.lucideId.slice(1)
        ]
    // Define classes dinâmicas com base no estado ativo
    const className = cn(
        "flex flex-col bg-white border border-gray-200 rounded-lg",
        "transition-colors duration-300 ease-in-out hover:shadow-sm",
        isActive ? subStepId === "color" ? "border-roxo-principal-600" : "border-roxo-principal-600 bg-roxo-principal-100 text-roxo-principal-600" : "",
        subStepId === "icon" ? "justify-center gap-3" : "justify-between",
        subStepId === "typography" || subStepId === "phrase" || subStepId === "size"
            ? "items-start px-4 py-5 h-fit gap-1"
            : "items-center p-3 h-24",
    )
    const setValue = (id) => {
        switch (id) {
            case "color":
                return option.hex
            case "icon":
                return option.lucideId
            case "phrase":
                setPhraseLabel("")
                option.value !== "custom" && setPhraseLabel(option.label)
                return option.value
            default:
                return option.value
        }
    }
    // Ação de clique genérica para todas as opções
    const handleClick = () =>
        dispatch({
            type: "setValue",
            stepId: state.currentStep,
            subStepId,
            value: setValue(subStepId),
        })

    // --- Renderização condicional ---
    switch (subStepId) {
        case "color":
            return (
                <button onClick={handleClick} className={className}>
                    <div
                        className={`w-9 h-9 rounded-full border border-gray-200`}
                        style={{ backgroundColor: option.hex }}
                    />
                    <h4 className={`text-md text-gray-700`}>
                        {option.label}
                    </h4>
                </button>
            )
        case "icon":
            return (
                <button onClick={handleClick} className={className}>
                    {IconComponent && <IconComponent size={24} className={`flex-shrink-0 w-6 h-6 ${isActive ? "text-roxo-principal-600" : "text-gray-700"}`} />}
                    <h4
                        className={`text-md font-medium ${isActive ? "text-roxo-principal-600" : "text-gray-700"}`}>
                        {option.label}
                    </h4>
                </button>
            )
        case "phrase":
            return (
                <div className="flex flex-col gap-3">
                    <button onClick={handleClick} className={className}>
                        <h4
                            className={`text-lg font-medium  ${isActive ? "text-roxo-principal-600" : "text-gray-700"
                                }`}>
                            {option.label}
                        </h4>
                    </button>
                    <AnimatePresence>
                        {option.value === "custom" && isActive && (
                            <motion.input
                                key="custom-input"
                                type="text"
                                placeholder="Digite sua identidade (máximo 30 caracteres)"

                                initial={{
                                    scaleY: 0.8,   // levemente comprimido
                                    opacity: 1,
                                    y: -10         // começa um pouco acima
                                }}
                                animate={{
                                    scaleY: 1,
                                    opacity: 1,
                                    y: 0           // desce até o lugar certo
                                }}
                                exit={{
                                    scaleY: 0.8,
                                    opacity: 1,
                                    y: -10         // sobe e desaparece
                                }}
                                transition={{ duration: 0.3, ease: "easeInOut" }}
                                onChange={(e) => setPhraseLabel(e.target.value)}
                                className="origin-top border border-gray-200 rounded-lg w-full h-12 px-4 text-gray-500 placeholder:text-gray-500 focus:outline-none focus:ring focus:ring-gray-500"
                            />
                        )}
                    </AnimatePresence>
                </div>
            )
        case "size":
            return (
                <button onClick={handleClick} className={className}>
                    <h4
                        className={`text-lg font-medium  ${isActive ? "text-roxo-principal-600" : "text-gray-700"
                            }`}>
                        {option.label}
                    </h4>
                    <p
                        className={`${isActive ? "text-roxo-principal-600" : "text-gray-700"} text-lg`}>
                        {option.observation}
                    </p>
                </button>
            )
        case "typography":
            return (
                <button onClick={handleClick} className={className}>
                    <h4
                        className={`text-lg font-medium  ${isActive ? "text-roxo-principal-600" : "text-gray-700"
                            }`}>
                        {option.label}
                    </h4>
                    <p
                        style={{ fontFamily: option.value, fontSize: option.value === "braille " ? '1px' : option.value === "pixelated" ?'22px':'20px' }}
                        className={`${isActive ? "text-roxo-principal-600" : `text-gray-700 `
                            }`}>
                        Exemplo da frase final
                    </p>
                </button>
            )
        default:
            // Caso o subStepId não corresponda a nenhum tipo conhecido
            return null
    }
}
