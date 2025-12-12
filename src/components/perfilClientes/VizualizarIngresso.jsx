'use client'

import { useEffect, useState, useRef } from "react"
import { CodQrcode } from "@/utils/qrcode"
import { useAccessibilityContext } from "@/contexts/AccessibilityContext"
import { FocusTrap } from "focus-trap-react"

function VizualizarIngresso({ data, closeIngresso }) {
    const [closeModal, setClose] = useState(false)
    const [qrcode, setQR] = useState(null)
    const { highContrastDark, highContrastLight } = useAccessibilityContext()
    const highContrastClass = highContrastDark ? 'bg-black text-white border border-white' : highContrastLight ? 'border-azul-principal-950 bg-white border' : 'bg-white';
    const highContrastText = highContrastDark ? 'text-white' : highContrastLight ? 'text-black' : 'text-[#717582]';
    const ref = useRef(null)
    useEffect(() => {

        if (ref.current) { ref.current.focus() }

        const CreateQRcode = async () => {

            const QrCodeUrl = await CodQrcode(data.codigo)

            setQR(QrCodeUrl)

        }

        CreateQRcode()

        function handleKeydown(event) {

            if (event.key === 'Escape') {
                setClose(true)
                setTimeout(() => {
                    closeIngresso()
                }, 100)
            }
        }

        window.addEventListener('keydown', handleKeydown)


    }, [])

    const handleClose = () => {

        setClose(true) 
        setTimeout(() => { closeIngresso() }, 100)

    }

    return (
        <div className="fixed inset-0 bg-black/50 z-3">

            <div className="flex justify-center items-center h-screen">
                <FocusTrap>
                    <div ref={ref} tabIndex={-1} role='dialog' aria-label="Modal de visualização do ingresso, para fechar pressione Esc" className={`flex flex-col shadow-[0px_4px_10px_rgba(0,0,0,0.2)] w-full max-w-[500px] h-full max-h-[97vh] p-6 ${highContrastClass} rounded-md overflow-y-auto focus-outline`}>

                        <div className="flex justify-between">
                            <h1 className="font-medium">Detalhes do ingresso</h1>
                            <button className="focus-outline" aria-label="Fechar modal" onClick={handleClose}>
                                <img aria-hidden='true' src="/icons/perfilCliente/Xcinza.svg" className="h-[15px] cursor-pointer" />
                            </button>
                        </div>

                        <div className="relative flex flex-col-reverse mt-2">
                            {highContrastLight || highContrastDark ? (
                                <div aria-hidden='true' className={`w-full h-[17vh] object-cover ${highContrastDark ? 'bg-gray-900' : 'bg-gray-300'} rounded-lg`}></div>
                            ) : <img aria-hidden='true' className="rounded-lg" src={`/eventImages/${data.fk_id_ingresso.fk_id_evento.imagem}`} alt="" />}
                            {/* <img className="rounded-lg" src={`/${data.ingresso.evento.imagem}`} alt="" /> */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/30 to-transparent rounded-lg" />
                            <p aria-hidden='true' className={`absolute text-white font-medium ml-5 mb-2`}>{data.fk_id_ingresso.fk_id_evento.nome}</p>
                            <p className='sr-only'>Ingresso do evento {data.fk_id_ingresso.fk_id_evento.nome}</p>
                        </div>

                        <div className="mt-5 w-full rounded-lg border border-[#E4E6EC] p-5 font-medium">
                            <div className="flex flex-col items-center">
                                <img className="w-40 m-0" src={qrcode} aria-hidden='true' />
                                <p aria-hidden='true'>Código:</p>
                                <button aria-label="Código identificador do ingresso, clique para copiar na área de transferência" className="cursor-pointer focus-outline" onClick={() => { navigator.clipboard.writeText(data.codigo); alert('Copiado para sua área de transferência!') }}>{data.codigo}</button>
                            </div>
                        </div>

                        <div className=" mt-5 w-full rounded-lg border border-[#E4E6EC] ">
                            <div className="flex flex-col justify-start px-5 py-5">
                                <h2 className="font-medium">Informações do evento</h2>

                                <hr aria-hidden='true' className="text-[#E4E6EC] w-full mx-auto my-5 border-1" />

                                <div className="flex flex-col gap-2">
                                    <div className="flex gap-1">
                                        <img aria-hidden='true' className="w-4" src="/icons/perfilCliente/calendarioCinza.svg" alt="" />
                                        <p aria-hidden='true' className={`text-[14px] ${highContrastText}`}>{data.data_inicio_evento}</p>
                                        <p className="sr-only">Data de início {data.data_inicio_evento}</p>
                                    </div>
                                    <div className="flex gap-1">
                                        <img aria-hidden='true' className="w-4" src="/icons/perfilCliente/Relogio.svg" alt="" />
                                        <p aria-hidden='true' className={`text-[14px] ${highContrastText}`}>{data.horario_inicioE}</p>
                                        <p className="sr-only">Horário de início {data.horario_inicioE}</p>
                                    </div>

                                    <div className='flex gap-1'>
                                        <img aria-hidden='true' src="/icons/perfilCliente/Localizacao.svg" alt="" />
                                        <p aria-hidden='true' className={`text-[14px] ${highContrastText}`}> {`${data.fk_id_ingresso.fk_id_evento.logradouro}, ${data.fk_id_ingresso.fk_id_evento.cidade} - ${data.fk_id_ingresso.fk_id_evento.uf} `} </p>
                                        <p className="sr-only">Local do evento {`${data.fk_id_ingresso.fk_id_evento.logradouro}, ${data.fk_id_ingresso.fk_id_evento.cidade} - ${data.fk_id_ingresso.fk_id_evento.uf} `}</p>
                                    </div>

                                    <div className="flex gap-1">
                                        <img aria-hidden='true' className="w-3" src="/icons/perfilCliente/Person.svg" alt="" />
                                        <p aria-hidden='true' className={`text-[14px] ${highContrastText}`}>Comprado em {data.data_criacao_bilhete}</p>
                                        <p className="sr-only">Ingresso comprado em {data.data_criacao_bilhete}</p>
                                    </div>


                                </div>

                            </div>

                        </div>

                        <button aria-label="Baixar ingresso" onClick={() => { navigator.clipboard.writeText(data.codigo); alert('Copiado para sua área de transferência!') }} className="mt-3 bg-roxo-principal-600 rounded-md py-1 text-white font-medium cursor-pointer focus-outline">Baixar</button>

                    </div>
                </FocusTrap>
            </div>
            {closeModal && <p role="alert">Modal fechado</p>}
        </div>
    )
}

export default VizualizarIngresso

{/* <img aria-hidden='true' className='w-4' src="/icons/perfilCliente/calendarioCinza.svg" alt="" /> */ }

{/* <img className='w-4' src="/icons/perfilCliente/Relogio.svg" alt="" /> */ }