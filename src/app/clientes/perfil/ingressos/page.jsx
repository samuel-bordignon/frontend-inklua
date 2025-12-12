'use client'

import IngressosAtivos from "@/components/perfilClientes/IngressosAtivos"
import Navbar from "@/components/nav/Navbar"
import NavbarIngressos from "@/components/nav/NavbarIngressos"
import { useState } from "react"
import IngressosEncerrados from "@/components/perfilClientes/IngressosEncerrados"
import { useAccessibilityContext } from "@/contexts/AccessibilityContext"

export default function page() {
  const [selected, setSelected] = useState('Ativos')
  const [disableEncerrados, setEncerrados] = useState(false)
  const { highContrastDark, highContrastLight } = useAccessibilityContext()
    const highContrastClass = highContrastDark ? 'bg-black' : highContrastLight ? 'border-azul-principal-950' : 'bg-gray-100';

  const response = (status) => {
    setSelected(status)
  }

  const responseEncerrados = (disable) => {

    setEncerrados(disable)

  }

  return (
    <div className={`${highContrastClass} overflow-y-auto h-screen`}>
      <Navbar/>
      <NavbarIngressos ActiveAndClosed={response} disableEncerrados={disableEncerrados}/>
      {selected === 'Ativos' ? <IngressosAtivos noTickets={responseEncerrados}/> : <IngressosEncerrados/>}
      
    </div>
  )
}
