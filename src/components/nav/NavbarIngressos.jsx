'use client'

import { useAccessibilityContext } from "@/contexts/AccessibilityContext"
import { useEffect, useState, useRef } from "react"

function NavbarIngressos({ActiveAndClosed, disableEncerrados}) {
  const [SelectAtivos, setAtivos] = useState(true)
  const [SelectEncerrados, setEncerrados] = useState(false)
  const {highContrastDark, highContrastLight} = useAccessibilityContext()
  const highContrastClass = highContrastDark ? 'bg-black text-white border-b' : highContrastLight ? 'border-azul-principal-950 border-b' : 'bg-white border-[#E4E6EC]';
  const highContrastClassStatus = highContrastDark ? 'text-[#ffff00]' : highContrastLight ? 'text-black' : 'text-roxo-principal-600';

  const ref = useRef(null);

  useEffect(() => {

    document.title = 'Cliente - Meus Ingressos'

    if(ref.current){

      ref.current.focus()

    }
  
  },[])

  return (
    <div  className={`${highContrastClass} w-full h-[1vh] pb-[13vh]`}>
      <div className="flex flex-col text-center w-[40vw] gap-[1.3vw]">
        <h1 ref={ref} tabIndex={-1} className="font-medium text-[1.7vw] focus:outline-none">Ingressos</h1>
        <ul className="flex w-full justify-center gap-[2.5vw]">
          <li className="flex flex-col gap-[0.5vh]" >
            <button aria-label="Ingressos ativos" onClick={() => {setAtivos(true); setEncerrados(false); ActiveAndClosed('Ativos')}} className={`focus-outline ${SelectAtivos ? 'text-[1.2vw] cursor-pointer' : 'text-[#717582] text-[1.2vw] cursor-pointer'}`}>Ativos</button>
            {SelectAtivos && <hr aria-hidden='true' className={`${highContrastClassStatus} border-[0.2vh]`} />}
          </li>
          <li className="flex flex-col gap-[0.5vh]">
            <button disabled={disableEncerrados} aria-label={disableEncerrados ? 'Ingressos encerrados, você não possui ingressos encerrados' : 'Ingressos encerrados'} onClick={() => {setEncerrados(true); setAtivos(false); ActiveAndClosed('Encerrados')}} className={`focus-outline ${SelectEncerrados ? 'text-[1.2vw] cursor-pointer' : 'text-[#717582] text-[1.2vw] cursor-pointer'}`}>Encerrados</button>
            {SelectEncerrados && <hr aria-hidden='true' className={`${highContrastClassStatus} border-[0.2vh]`} />}
            
          </li>
        </ul>
      </div>
    </div>
  )
}

export default NavbarIngressos

// {setEncerrados(!SelectEncerrados); setAtivos(false); !SelectEncerrados ? setAtivos(false) : setAtivos(true)}}