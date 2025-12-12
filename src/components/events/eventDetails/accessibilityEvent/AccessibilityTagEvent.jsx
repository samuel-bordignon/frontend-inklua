'use client'
import { useAccessibilityContext } from "@/contexts/AccessibilityContext"
import { Eye, Ear, Accessibility, MessageSquare, Brain } from "lucide-react"

export default function AccessibilityTagEvent({ nome, descricao, categoria }) {
  const { highContrastDark, highContrastLight } = useAccessibilityContext()
  const assetsAcess = {
    AUDITIVA: {
      icon: Ear,
      class: "bg-blue-50 border-blue-200 text-blue-800 text-blue-600",
      corIcon: "text-blue-600",
    },
    VISUAL: {
      icon: Eye,
      class: "bg-green-50 border-green-200 text-green-800 text-green-600",
      corIcon: "text-green-600",
    },
    FISICA: {
      icon: Accessibility,
      class: "bg-red-50 border-red-200 text-red-800 text-red-600",
      corIcon: "text-red-700",
    },
    COMUNICATIVA: {
      class: "bg-purple-50  text-purple-700 border-purple-200!",
      icon: MessageSquare,
      corIcon: "text-purple-500",
    },
    COGNITIVA: {
      icon: Brain,
      class: "bg-orange-50 border-orange-200 text-orange-500",
      corIcon: "text-orange-400",
    },
  }
  const highContrastClass = highContrastDark ? 'bg-black text-white text-gary-400' : highContrastLight ? 'border-azul-principal-950 text-gary-400' : `${assetsAcess[categoria].class}`;
  const Icon = assetsAcess[categoria].icon
  return (
    <div
      className={` ${highContrastClass} border-1 rounded-lg px-3 py-3 flex gap-3`}
      aria-label={`acessibilidade: ${nome} . ${descricao}`}
      title={`${descricao}`}>
      <Icon className={`h-6 w-6 ${assetsAcess[categoria].corIcon}`} />
      <p>{nome}</p>
    </div>
  )
}
