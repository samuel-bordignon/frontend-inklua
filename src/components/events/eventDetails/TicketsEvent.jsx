'use client'
import { useState } from 'react'
import { useAccessibilityContext } from "@/contexts/AccessibilityContext";
import React from 'react'
import ModalWarning from './ModalWarning'
import { buyTickets } from '@/services/eventos'
import { useAuthContext } from '@/contexts/AuthContext';


export default function TicketsEvent({ ingressos, nomeEvento, empresa_id }) {
    const { highContrastDark, highContrastLight } = useAccessibilityContext()
    const [noTickets, setNo] = useState(false)
    const highContrastClass = highContrastDark ? 'bg-black text-white border-white' : highContrastLight ? 'border-azul-principal-950' : 'bg-white border-[#E4E6EC] text-[#71717A]';

    // Estado que guarda a quantidade de cada ingresso
    const { user } = useAuthContext()
    const [modalActive, setModalActive] = useState(false)

    const [quantidades, setQuantidades] = useState(() => {
        const inicial = {}
        ingressos.forEach((ing) => {
            inicial[ing.id] = 0
        })
        return inicial
    })

    // Atualiza uma quantidade
    const atualizarQuantidade = (id, valor, max) => {
        console.log('==============INGRESSOS=============');
        console.log(ingressos);


        setQuantidades((prev) => {
            const novaQuantidade = Math.min(Math.max(prev[id] + valor, 0), max)

            // Validação para ocultar aviso "Selecione pelo menos 1 ingresso"
            if (quantidades[id] == 0 && valor != -1) {
                setNo(false)
            }

            return { ...prev, [id]: novaQuantidade }
        })
    }

    // Calcula o total geral
    const total = ingressos.reduce((acc, ingresso) => {
        const qtd = quantidades[ingresso.id] || 0
        return acc + qtd * ingresso.valor_comprador
    }, 0)

    // Simulação de ação de compra
    const handleComprar = async () => {
        console.log(user)
        if (!user) {
            setModalActive(true)
            return
        }
        const selecionados = ingressos
            .filter((ing) => quantidades[ing.id] > 0)
            .map((ing) => ({
                id: ing.id,
                quantity: quantidades[ing.id],
            }))

        // Validação para barrar a compra e exibir aviso "Selecione pelo menos 1 ingresso"
        if (selecionados.length == 0) {
            setNo(true)
            return
        }

        //Buscando a porta do frontend para a URL de retorno após a compra
        const PORT_FRONT = window.location.port;
        //Path para compor URL de retorno caso haja falha na compra
        const PATHNAME = window.location.pathname;
        console.log(PATHNAME)
        const urlSession = await buyTickets(selecionados, empresa_id, user.client_profile.id, PORT_FRONT, PATHNAME)

        if (!urlSession) { return console.log('deu ruim') }

        window.location.href = urlSession

    }

    return (
        <>
            <div className={`${highContrastClass} border-2 rounded-lg sticky top-[-4.5rem] flex flex-col gap-10 p-6`}>
                <h1 aria-hidden='true' className={`${highContrastDark ? 'text-white' : highContrastLight ? '' : 'text-azul-principal-950'} text-lg font-medium`}>{nomeEvento}</h1>
                <h1 className='sr-only'>Ingressos disponíveis para evento {nomeEvento}</h1>
                {ingressos.map((ingresso, index) => (
                    <div key={index}>
                        <TicketEvent
                            key={ingresso.id}
                            nome={ingresso.nome}
                            preco={ingresso.valor_comprador}
                            max={ingresso.quantidade_max_venda}
                            quantidade={quantidades[ingresso.id]}
                            onIncrement={() => atualizarQuantidade(ingresso.id, 1, ingresso.quantidade_max_venda)}
                            onDecrement={() => atualizarQuantidade(ingresso.id, -1, ingresso.quantidade_max_venda)}
                        />
                        {noTickets && <p role='alert' className='text-red-500 text-sm'>Selecione pelo menos 1 ingresso</p>}
                    </div>
                ))}
                <div className="w-full flex justify-between text-lg font-medium">
                    <p aria-hidden='true'>Total:</p>
                    <p aria-hidden='true'>R$ {`${total},00`}</p>
                    <p className='sr-only'>Valor total R${total}</p>
                </div>
                <button
                    aria-label={`Comprar ingressos agora`}
                    onClick={handleComprar}
                    className='bg-roxo-principal-600 rounded-lg h-13 text-white font-medium text-lg focus-outline'
                >
                    Comprar agora
                </button>
            </div>
            {modalActive && <ModalWarning isOpen={modalActive} onClose={() => setModalActive(false)} />}


        </>

    )
}

function TicketEvent({ nome, preco, quantidade, onIncrement, onDecrement }) {
    const { highContrastDark, highContrastLight } = useAccessibilityContext()

    const [mensagem, setMensagem] = useState(null)

    const handleAdd = () => {
        onIncrement()
        setMensagem(`1 ingresso ${nome} adicionado.`)
        setTimeout(() => { setMensagem(null) }, 200)

    }

    const handleRemove = () => {
        onDecrement()
        if (quantidade > 0) {
            setMensagem(`1 ingresso ${nome} removido.`)
            setTimeout(() => { setMensagem(null) }, 200)

        }
    }



    return (
        <div className='flex gap-5 items-center justify-between'>
            <div className="w-8/10 flex gap-10 items-center text-lg mt-1">
                <p aria-hidden='true' className={`${highContrastDark ? "text-white" : "text-azul-principal-950"}  line-clamp-2`}>
                    {nome}
                </p>
                <p className='sr-only'>Ingresso {nome}</p>
            </div>

            <div className="flex items-center gap-5">
                <p aria-hidden='true' className={`${highContrastDark ? 'text-gray-400' : 'text-gray-600'} text-nowrap text-lg`}>
                    R$ {`${preco},00`}
                </p>
                <p className='sr-only'>Custa R$ {preco}</p>

                <div className="flex items-center justify-between border-2 border-borda-input rounded-lg w-[120px] h-9 px-2 text-lg font-medium">
                    <button
                        aria-label={`Remover 1 ingresso ${nome}`}
                        onClick={handleRemove}
                        className='flex items-center justify-center w-6 h-6 focus-outline'
                    >
                        <img aria-hidden='true' src='/icons/menos-zinho.svg' alt="" className='w-[20px] h-[20px]' />
                    </button>

                    <span aria-hidden='true' className='w-6 text-center select-none'>{quantidade}</span>
                    <span className='sr-only'>{quantidade} ingressos {nome} adicionados</span>

                    <button
                        onClick={handleAdd}
                        aria-label={`Adicionar 1 ingresso ${nome}`}
                        className='flex items-center justify-center w-6 h-6 focus-outline'
                    >
                        <img aria-hidden='true' src='/icons/mais-zinho.svg' alt="" className='w-[20px] h-[20px]' />
                    </button>
                </div>
            </div>

            {mensagem && <p role='alert' className='sr-only'>{mensagem}</p>}
        </div>
    )
}