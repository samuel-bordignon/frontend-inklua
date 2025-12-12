'use client'

import { useState } from 'react'
import { useAccessibilityContext } from "@/contexts/AccessibilityContext";

export default function DescriptionEvent({ description }) {
  const { highContrastDark, highContrastLight } = useAccessibilityContext()
  const highContrastClass = highContrastDark ? 'bg-black text-white border-white' : highContrastLight ? 'border-azul-principal-950' : 'bg-white border-[#E4E6EC] text-[#71717A]';
  const [verMais, setVerMais] = useState(false)
  return (
    <section className={`flex flex-col gap-6 border-2 rounded-lg px-5 py-5 ${highContrastClass}`}>
      <h1 className={`${highContrastDark ? 'text-white' : highContrastLight ? '' : 'text-azul-principal-950'} text-lg font-medium`}>Sobre o Evento</h1>

      <div className={`relative transition-all duration-500 ${verMais ? "max-h-full" : "max-h-24 overflow-hidden"}`}>
        <p className={`${highContrastDark ? 'text-gray-400' :'text-gray-600'}  leading-relaxed`}>
          {description}
        </p>

        {!verMais && !highContrastDark && !highContrastLight &&  (
          <div className="absolute bottom-0 left-0 w-full h-10 bg-gradient-to-t from-white to-transparent"></div>
        )}
      </div>

      <button
        onClick={() => setVerMais(!verMais)}
        className="mt-2 text-roxo-principal-600 font-medium text-base hover:underline mr-auto focus-outline"
      >
        {verMais ? "Ver menos" : "Ver mais"}
      </button>
    </section>
  )
}
