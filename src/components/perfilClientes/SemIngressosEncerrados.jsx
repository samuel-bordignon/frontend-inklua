'use client'

import { useRouter } from "next/navigation";
import { useAccessibilityContext } from "@/contexts/AccessibilityContext";

function SemIngressosEncerrados() {
  const router = useRouter()
      const { highContrastDark, highContrastLight } = useAccessibilityContext()
      const highContrastText = highContrastDark ? 'font-bold text-[#ffff00]' : highContrastLight ? 'font-bold text-roxo-principal-600' : 'font-bold text-roxo-principal-600';
      const highContrastModal = highContrastDark ? 'border bg-black' : highContrastLight ? 'border' : 'bg-white'
  
    return (
      <div className={`flex flex-col justify-center text-center items-center h-[70vh]`}>
        
        <div className={`${highContrastModal} pt-[5vh] pb-[5vh] shadow-[0px_4px_10px_rgba(0,0,0,0.2)] rounded-[0.5vw]`}>
          <div className="space-y-2 px-8"> 
          <h1 role="alert" className="text-[1.5vw] font-medium">
              
              Você não possui <span className={`${highContrastText}`}> ingressos encerrados</span></h1>
  
          </div>
        </div>
  
      </div>
    )
  }

export default SemIngressosEncerrados
