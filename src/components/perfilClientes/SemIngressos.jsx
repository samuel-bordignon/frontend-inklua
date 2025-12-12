'use client'

import { useRouter } from "next/navigation";
import { useAccessibilityContext } from "@/contexts/AccessibilityContext";
import { useEffect, useState } from "react";

function SemIngressos() {

    const router = useRouter()
    const { highContrastDark, highContrastLight } = useAccessibilityContext()
    const highContrastText = highContrastDark ? 'font-bold text-[#ffff00]' : highContrastLight ? 'font-bold text-roxo-principal-600' : 'font-bold text-roxo-principal-600';
    const highContrastModal = highContrastDark ? 'border bg-black' : highContrastLight ? 'border' : 'bg-white'
    const [timeout, setTimeout] = useState(false)

    useEffect(() => {

      setTimeout(() => {
        setTimeout(true)
      }, 100);

    }, [])

  return (
    <div  className={`flex flex-col justify-center text-center items-center h-[70vh]`}>
      
      <div className={`${highContrastModal} pt-[5vh] pb-[5vh] shadow-[0px_4px_10px_rgba(0,0,0,0.2)] rounded-[0.5vw]`}>
        <section className="space-y-2 px-8"> 
        <h1 role={timeout ? 'alert' : ''} className="text-[2vw] font-medium">
            
            Você <span className={`${highContrastText}`}>ainda</span> não possui <span className={`${highContrastText}`}>ingressos</span> :(</h1>

        
        <div className="mt-[5vh]"> 
        <span className="sr-only">Mas tudo bem, nossa homepage está cheia de eventos acessíveis, corra para adquirir seu ingresso!</span>
        <h2 aria-hidden='true' className="text-[1.5vw] font-medium">Mas tudo bem!</h2>
        <p aria-hidden='true' className="text-[1.2vw]">Nossa homepage está cheia de eventos acessíveis.</p>
        <p aria-hidden='true' className="text-[1.2vw]">Corra para adquirir seu ingresso!</p>
        </div>
        <button onClick={() => router.push('/clientes') } className="bg-roxo-principal-600 text-white text-base 2xl:text-xl font-medium rounded-[0.5vw] p-2 w-[30vw] h-11 2xl:h-14 hover:bg-roxo-principal-700 cursor-pointer transition duration-200 ease-in-out 
        mt-[5vh]">Voltar para a homepage</button>
        </section>
      </div>

    </div>
  )
}

export default SemIngressos
