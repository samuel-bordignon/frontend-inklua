'use client'
import { useAccessibilityContext } from "@/contexts/AccessibilityContext"
import { transformaData } from "@/utils/auth"
import Image from "next/image"
import { useRef, useEffect } from "react"

export default function BannerEvent({ imagem, nome, logradouro, cidade, numero, data_inicio }) {
  const { highContrastDark, highContrastLight } = useAccessibilityContext()
  const ref = useRef(null)

  useEffect(() => {
    if(ref.current) ref.current.focus()
  },[])

  return (
    <div ref={ref} tabIndex={-1} aria-label='Página de evento' className="relative w-full min-h-[300px] md:min-h-[350px]">
      <div className="relative w-full h-full overflow-hidden rounded-lg">
        {!highContrastDark && !highContrastLight &&
          <Image
            src={`/eventImages/${imagem}`}
            alt="Banner do evento"
            className="w-full h-full object-cover blur-sm"
            fill
            aria-hidden='true'
            priority={true} // se estiver acima da dobra da página
          />}
        <div className="absolute inset-0 bg-gray-900/60 "></div>
      </div>
      <div className="absolute inset-0 w-full h-full flex items-center flex-row-reverse px-13  ">
        {!highContrastDark && !highContrastLight && 
        <Image
          src={`/eventImages/${imagem}`}
          alt="Imagem do evento"
          className="w-5/12 h-2/3 object-cover rounded-lg"
          width={500}
          height={500}
          aria-hidden='true'
        />}
        <article  className="flex flex-col gap-10 w-7/12 text-white mr-auto">
          <h1 className="text-5xl font-semibold">{nome}</h1>
          <ul className="flex gap-4">
            <li className="flex gap-1 items-center justify-center">
              <img aria-hidden='true' src="/icons/calendario.svg" alt="Ícone de calendário" />
              <time aria-hidden='true' dateTime="2025-09-15">{transformaData(data_inicio).data_completa}</time>
              <time className="sr-only" dateTime="2025-09-15">Data de início {transformaData(data_inicio).data_completa}</time>
            </li>
            <li className="flex gap-1 items-center justify-center">
              <img aria-hidden='true' src="/icons/alfinete.svg" alt="Ícone de local" />
              <address aria-hidden='true'>{`${cidade && `${cidade}`} - ${logradouro && `${logradouro}`}${numero && `, ${numero}`}`}</address>
              <address className="sr-only">Local do evento {`${cidade && `${cidade}`} - ${logradouro && `${logradouro}`}${numero && `, ${numero}`}`}</address>
            </li>
          </ul>
        </article>
      </div>
    </div>
  )
}
