'use client'

import React, { useEffect, useState, useContext, useRef } from 'react'
import { getBilhetes } from '@/services/clientes'
import { getLocalStorage } from '@/utils/storage'
import { transformaDataArray } from '@/utils/auth'
import { CodQrcode } from '@/utils/qrcode'
import VizualizarIngresso from './VizualizarIngresso'
import Image from 'next/image'
import SemIngressos from './SemIngressos'
import { useAccessibilityContext } from '@/contexts/AccessibilityContext'

function IngressosAtivos({closeIngresso, noTickets}) {

  const [ingressosAtivos, setAtivos] = useState([])
  const [urlQrcode, setQRcode] = useState('')
  const [isHovered, setIsHovered] = useState(false)
  const cardRef = useRef(null)
  const [ingressoSelecionado, setSelect] = useState(null)
  const [semIngressos, setSem] = useState(true)
  const { highContrastDark, highContrastLight } = useAccessibilityContext()
  const highContrastClass = highContrastDark ? 'bg-black text-white border-white' : highContrastLight ? 'border-azul-principal-950' : 'border-[#E4E6EC] text-[#71717A]';
  const highBgCard = highContrastDark ? 'bg-black' : highContrastLight ? 'bg-[#fff]' : 'bg-white'


  useEffect(() => {

    const idCliente = getLocalStorage('id_cliente') || null

    console.log('==============ID CLIENTE============');
    console.log(idCliente);
    
    

    const fetchData = async () => {
      let response = await getBilhetes(idCliente)
      // console.log('===================RESPONSE TICKETS===============');
      
      // console.log(response)
      const responseWithTransformerData = transformaDataArray(response)

      const data = response.map((data, i) => ({
        ...data,
        data_criacao_bilhete: responseWithTransformerData.dataBilhete[i].data_completa,
        data_inicio_evento: responseWithTransformerData.dataInicioEvento[i].data_completa,
        horario_inicioE: responseWithTransformerData.dataInicioEvento[i].horario
      }))

      console.log("=====================DATA=================");
      console.log(data);
      
      

      setAtivos(data)
      console.log(data)
      if(data.length > 0){
        setSem(false)
      }else{
        noTickets(true)
      }
      // setQRcode(await CodQrcode(data.codigo))
    }

    fetchData()
  
  }, [])

  console.log(ingressosAtivos)
  return (
   <> 
   {semIngressos ? <SemIngressos/> :

    <main className={`${highContrastClass} flex justify-center h-screen overflow-y-auto py-[10vh]`}>
      <div className="grid grid-cols-3 gap-x-6 gap-y-12 h-fit">
        {ingressosAtivos.map((ingressos, index) => (
          <div
            key={index}
            className={`focus-outline relative max-w-[100vw] max-h-[30vh]
             rounded-[0.5vw] hover:shadow-lg transition-all duration-300 ease-in-out overflow-hidden ${highContrastLight && 'border'}`}
             tabIndex={0}
          >
            
            {highContrastLight || highContrastDark ? (
            <div className={`w-full h-[13vh] object-cover ${highContrastDark ? 'bg-gray-900' : 'bg-gray-300'}`}></div>
          ) : <img
              src={`/eventImages/${ingressos.fk_id_ingresso.fk_id_evento.imagem}`}
              alt=""
              className="w-full max-h-[13vh] object-cover"
              aria-hidden='true'
            />}

            <div className={`relative z-2 -mt-[6vh] flex flex-col sm:gap-0 sm:p-1 md:p-3 ${highBgCard} border border-[#E4E6EC] rounded-lg`}>
              <p aria-hidden='true' className={`font-medium text-[1.2vw] ${highContrastDark ? 'text-white' : 'text-black'} px-1`}>{ingressos.fk_id_ingresso.nome}</p>
              <p className='sr-only'>Ingresso {ingressos.fk_id_ingresso.nome} do fk_id_evento {ingressos.fk_id_ingresso.fk_id_evento.nome}</p>

              <div className='flex gap-3 mt-[1vh] px-1'>

                <div className='flex gap-2 items-center'>
                  <img aria-hidden='true' className='w-[1.2vw]' src="/icons/perfilCliente/calendarioCinza.svg" alt="" />
                  <p aria-hidden='true' className={`text-[0.9vw] ${highContrastDark ? 'text-white' : 'text-[#717582]'} `}>{ingressos.data_inicio_evento}</p>
                  <p className='sr-only'>Data de início {ingressos.data_inicio_evento}</p>
                </div>

                <div className='flex gap-2 items-center'>
                  <img aria-hidden='true' className='w-[1.2vw]' src="/icons/perfilCliente/Relogio.svg" alt="" />
                  <p aria-hidden='true' className={`text-[0.9vw] ${highContrastDark ? 'text-white' : 'text-[#717582]'} `}>{ingressos.horario_inicioE}</p>
                  <p className='sr-only'>Horário de início {ingressos.horario_inicioE}</p>
                </div>

              </div>

              <div className='flex gap-3 mt-[1vh] px-1'>
                <img aria-hidden='true' src="/icons/perfilCliente/Localizacao.svg" className='w-[1.05vw]' alt="" />
                <p aria-hidden='true' className={`text-[0.9vw] ${highContrastDark ? 'text-white' : 'text-[#717582]'} `}> {`${ingressos.fk_id_ingresso.fk_id_evento.logradouro}, ${ingressos.fk_id_ingresso.fk_id_evento.cidade} - ${ingressos.fk_id_ingresso.fk_id_evento.uf} `} </p>
                <p className='sr-only'>Local do evento {`${ingressos.fk_id_ingresso.fk_id_evento.logradouro}, ${ingressos.fk_id_ingresso.fk_id_evento.cidade} - ${ingressos.fk_id_ingresso.fk_id_evento.uf} `} </p>
              </div>

              <div className='flex justify-between py-[0.5]'>
                <button
                  className="flex items-center justify-center border border-[#E4E6EC] w-[9vw] hover:bg-gray-100 transition mt-2 p-[0.5vh] gap-[0.3vw] rounded-[0.4vw] focus-outline"
                  onClick={() => setSelect(ingressos)}
                >
                  <img aria-hidden='true' src="/eyeTicket.svg" alt="" className="w-[1.3vw] h-[2.5vh]" />
                  <span className="text-[0.9vw] font-medium">Ver ingresso</span>
                </button>

                <button
                className="flex items-center justify-center border border-[#E4E6EC] w-[9vw] hover:bg-gray-100 transition mt-2 p-[0.5vh] gap-[0.2vw] rounded-[0.4vw] focus-outline"
                onClick={() => alert('Avaliar o evento')}
              >
                <img aria-hidden='true' src="/icons/perfilCliente/EstrelaAv.svg" alt="" className="w-[1.3vw] h-[2.5vh]" />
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

export default IngressosAtivos
