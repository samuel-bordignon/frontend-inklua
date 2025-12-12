'use client'
import { useAccessibilityContext } from "@/contexts/AccessibilityContext"
import AccessibilityTagEvent from "./AccessibilityTagEvent"

export default function AccessibilityEvent({ accessibilitys }) {
  const { highContrastDark, highContrastLight } = useAccessibilityContext()
  return (
    <div className={`flex flex-col gap-6 ${highContrastDark ? 'bg-black' : highContrastLight ? 'border-azul-principal-950' : 'bg-white border-[#E4E6EC]'} border-2 rounded-lg px-5 py-5 `}>
      <h1 className={`${highContrastDark ? 'text-white' : highContrastLight ? '' : 'text-azul-principal-950'} text-lg font-medium`}>Acessibilidades Disponíveis</h1>
      <div className="grid gap-4 grid-cols-2">
        {accessibilitys.map((item) => (
          <AccessibilityTagEvent key={item.id} nome={item.nome} descricao={item.descricao} categoria={item.categoria} />
        ))}
      </div>
    </div>
  )
}
