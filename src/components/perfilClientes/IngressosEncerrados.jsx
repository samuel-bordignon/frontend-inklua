'use client'

import React, { useEffect, useState, useContext, useRef } from 'react'
import { getBilhetes } from '@/services/clientes'
import { getLocalStorage } from '@/utils/storage'
import { transformaDataArray } from '@/utils/auth'
import SemIngressosEncerrados from './SemIngressosEncerrados'
import { useAccessibilityContext } from '@/contexts/AccessibilityContext'
import VizualizarIngresso from './VizualizarIngresso'

function IngressosEncerrados() {
    const [IngressosEncerrados, setEncerrados] = useState([])
    const [ingressoSelecionado, setSelect] = useState(null)
      const [semIngressos, setSem] = useState(true)
      const { highContrastDark, highContrastLight } = useAccessibilityContext()
      const highContrastClass = highContrastDark ? 'bg-black text-white border-white' : highContrastLight ? 'border-azul-principal-950' : 'border-[#E4E6EC] text-[#71717A]';
      const highBgCard = highContrastDark ? 'bg-black' : highContrastLight ? 'bg-[#fff]' : 'bg-white'
  return (

   <> 

   {semIngressos ? <SemIngressosEncerrados/> :

    <main className={`${highContrastClass} flex justify-center h-screen overflow-y-auto py-[10vh]`}>
      <div className="grid grid-cols-3 gap-x-6 gap-y-12 h-fit">
        {IngressosEncerrados.map((ingressos, index) => (
          <div
            key={index}
            className={` relative max-w-[100vw] max-h-[30vh]
             rounded-[0.5vw] hover:shadow-lg transition-all duration-300 ease-in-out overflow-hidden ${highContrastLight && 'border'}`}
          >
            
            {highContrastLight || highContrastDark ? (
            <div className={`w-full h-[13vh] object-cover ${highContrastDark ? 'bg-gray-900' : 'bg-gray-300'}`}></div>
          ) : <img
              src={`/${ingressos.ingresso.evento.imagem}`}
              alt=""
              className="w-full max-h-[13vh] object-cover"
            />}
            

            <div className={`relative z-2 -mt-[6vh] flex flex-col sm:gap-0 sm:p-1 md:p-3 ${highBgCard} border border-[#E4E6EC] rounded-lg`}>
              <p className={`font-medium text-[1.2vw] ${highContrastDark ? 'text-white' : 'text-black'} px-1`}>{ingressos.ingresso.nome}</p>

              <div className='flex gap-3 mt-[1vh] px-1'>

                <div className='flex gap-2 items-center'>
                  <img className='w-[1.2vw]' src="/icons/perfilCliente/calendarioCinza.svg" alt="" />
                  <p className={`text-[0.9vw] ${highContrastDark ? 'text-white' : 'text-[#717582]'} `}>{ingressos.data_inicio_evento}</p>
                </div>

                <div className='flex gap-2 items-center'>
                  <img className='w-[1.2vw]' src="/icons/perfilCliente/Relogio.svg" alt="" />
                  <p className={`text-[0.9vw] ${highContrastDark ? 'text-white' : 'text-[#717582]'} `}>{ingressos.horario_inicioE}</p>
                </div>

              </div>

              <div className='flex gap-3 mt-[1vh] px-1'>
                <img src="/icons/perfilCliente/Localizacao.svg" className='w-[1.05vw]' alt="" />
                <p className={`text-[0.9vw] ${highContrastDark ? 'text-white' : 'text-[#717582]'} `}> {`${ingressos.ingresso.evento.logradouro}, ${ingressos.ingresso.evento.cidade} - ${ingressos.ingresso.evento.uf} `} </p>
              </div>

              <div className='flex justify-between py-[0.5]'>
                <button
                  className="flex items-center justify-center border border-[#E4E6EC] w-[9vw] hover:bg-gray-100 transition mt-2 p-[0.5vh] gap-[0.3vw] rounded-[0.4vw]"
                  onClick={() => setSelect(ingressos)}
                >
                  <img src="/eyeTicket.svg" alt="" className="w-[1.3vw] h-[2.5vh]" />
                  <span className="text-[0.9vw] font-medium">Ver ingresso</span>
                </button>

                <button
                className="flex items-center justify-center border border-[#E4E6EC] w-[9vw] hover:bg-gray-100 transition mt-2 p-[0.5vh] gap-[0.2vw] rounded-[0.4vw]"
                onClick={() => alert('Avaliar o evento')}
              >
                <img src="/icons/perfilCliente/EstrelaAv.svg" alt="" className="w-[1.3vw] h-[2.5vh]" />
                <span className="text-[0.9vw] font-medium">Avaliar evento</span>
              </button>
              </div>
            </div>
            
          </div>
        ))}
      </div>
      {ingressoSelecionado && <><VizualizarIngresso data={ingressoSelecionado} closeIngresso={() => setSelect(null)}/></>}
    </main>}

    

</>
  )
}

export default IngressosEncerrados
