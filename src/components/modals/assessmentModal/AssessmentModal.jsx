'use client'

import { useAccessibilityContext } from "@/contexts/AccessibilityContext"
import { Eye, Ear, Accessibility, MessageSquare, Brain } from "lucide-react"
import { useAuthContext } from "@/contexts/AuthContext"
import { useModalContext } from "@/contexts/ModalContext"
import { submitAvaliacaoEvento } from "@/services/clientes"
import { getEventByAvaliacao } from "@/services/eventos"
import { useState, useEffect } from "react"
import toast from "react-hot-toast"
import { useKeyPress } from "@/hooks/useKeyPress"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogOverlay,
} from "@/components/ui/dialog"

export default function ModalAvaliacao() {
    const { highContrastLight, highContrastDark } = useAccessibilityContext()
    const { modal, openModal, closeModal } = useModalContext()
    const { idCliente, setUser } = useAuthContext()
    const [eventoDB, setEventoDB] = useState(null)
    const [erros, setErros] = useState([])
    const [avaliacoesAcessibilidade, setAvaliacoesAcessibilidade] = useState([])
    const [success, setSuccess] = useState(false)
    const [notaConfianca, setNotaConfianca] = useState(0)
    const [comentarioGeral, setComentarioGeral] = useState("")

    const idEvento = modal?.data?.idEvento
    const idNotificacao = modal?.data?.idNotificacao
    const minNota = 1
    const maxNota = 10
    const percentage = ((notaConfianca - minNota) / (maxNota - minNota)) * 100

    const opcoesCondicao = [
        { valor: "EXCELENTE", label: "Excelente" },
        { valor: "RAZOAVEL", label: "Razoável" },
        { valor: "PRECARIA", label: "Precária" },
        { valor: "NAO_UTILIZEI", label: "Não utilizei / Não sei" },
    ]
    const assetsAcess = {
        AUDITIVA: {
            icon: Ear,
        },
        VISUAL: {
            icon: Eye,
        },
        FISICA: {
            icon: Accessibility,
        },
        COMUNICATIVA: {
            icon: MessageSquare,
        },
        COGNITIVA: {
            icon: Brain,
        },
    }

    const handleDisponibilidade = (index, value) => {
        setAvaliacoesAcessibilidade(prev => {
            const copia = [...prev]
            copia[index].estava_presente = value
            copia[index].condicao = !value ? null : copia[index].condicao // Reseta a condição se a disponibilidade for false
            return copia
        })
    }

    const validarCampos = ({ avaliacoesAcessibilidade, eventoDB, notaConfianca, comentarioGeral }) => {
        const erros = []

        avaliacoesAcessibilidade.forEach((item, i) => {
            const nomeAcess = eventoDB?.acessibilidades?.[i]?.nome || `Acessibilidade ${i + 1}`
            if (item.estava_presente === null) {
                erros.push({ index: i, message: `Você não respondeu se "${nomeAcess}" estava presente.`, campo: `disponibilidade` })
            } else if (item.estava_presente && item.condicao === null) {
                erros.push({ index: i, message: `Você não avaliou a condição de "${nomeAcess}".`, campo: `condicao` })
            }
        })

        if (!notaConfianca) {
            erros.push({ campo: "notaConfianca", message: "Nota de confiança não preenchida." })
        }

        if (!comentarioGeral.trim()) {
            erros.push({ campo: "comentarioGeral", message: "Comentário geral está vazio." })
        }

        return erros
    }

    const focarPrimeiroErro = (erro) => {
        setTimeout(() => {
            if (!erro) return;
            switch (erro.campo) {
                case "comentarioGeral":
                    document.querySelector("textarea")?.focus()
                    break
                case "notaConfianca":
                    document.querySelector("input[type='range']")?.focus()
                    break
                case "disponibilidade":
                case "condicao":
                    document.getElementById(`sim-${erro.index}`)?.focus()
                    break
                default:
                    break
            }
        }, 100)
    }

    const submitAvaliacao = async () => {
        const errosValidacao = validarCampos({
            avaliacoesAcessibilidade,
            eventoDB,
            notaConfianca,
            comentarioGeral,
        })

        if (errosValidacao.length > 0) {
            setErros(errosValidacao)
            toast.error("Por favor, preencha todos os campos obrigatórios.")
            focarPrimeiroErro(errosValidacao[0])
            return
        }

        const avaliacaoEvento = {
            id_notificacao: idNotificacao,
            fk_id_evento: idEvento,
            fk_id_cliente: idCliente,
            fk_id_empresa: eventoDB?.fk_empresa_id_empresa,
            confianca_empresa: notaConfianca,
            comentario_geral: comentarioGeral,
            avaliacoes_acessibilidade: avaliacoesAcessibilidade,
            inklua_coins: 50,
        }

        submitAvaliacaoEvento(avaliacaoEvento)
        setUser(prev => ({
            ...prev,
            inklua_coins: prev.inklua_coins + 50,
            notificacao: prev.notificacao.map((not) =>
                not.id_notificacao === idNotificacao
                    ? { ...not, lida: true }
                    : not
            )
        }))
        toast.success("Avaliação enviada com sucesso!")
        setSuccess(true)
        closeModal()

    }

    useEffect(() => {
        document.getElementById("modal-titulo")?.focus()
    }, [])


    useKeyPress("Escape", () => setClose(true))
    useKeyPress("s", submitAvaliacao, { alt: true })
    useKeyPress("c", () => setClose(true), { alt: true })

    useEffect(() => {
        const fetchAvaliacao = async () => {
            const eventData = await getEventByAvaliacao(idEvento)
            setEventoDB(eventData)

            const avaliacaoInicialAcessibilidade = eventData.acessibilidades.map(acc => ({
                estava_presente: null,
                condicao: null,
                fk_id_tipo_acessibilidade: acc.id_tipo_acessibilidade,
                fk_id_evento: idEvento
            }))
            setAvaliacoesAcessibilidade(avaliacaoInicialAcessibilidade)
        }

        if (idEvento) fetchAvaliacao()
    }, [idEvento])

    return (
        <Dialog open={modal?.type === "avaliacao"} onOpenChange={closeModal}>
            <DialogOverlay />
            {/* 🔊 Aria-live para leitores de tela */}
            <div aria-live="assertive" className="sr-only">
                {erros.length > 0 && erros[0]?.message}
            </div>
            <DialogContent
                aria-labelledby="modal-titulo"
                className={`w-180 h-[90vh] ${highContrastDark ? "bg-black" : "bg-white"}  rounded-lg border-[#E4E6EC] border-1 z-50 py-10 pl-10 pr-5  flex flex-col text-gray-500`}
                onInteractOutside={(event) => {
                    event.preventDefault() // impede que feche ao clicar fora
                }}
            >
                <DialogHeader className="flex flex-col items-start h-20">
                    <DialogTitle className={`text-2xl font-medium ${highContrastDark ? 'text-white' : 'text-azul-principal-950 focus-outline'}`}>
                        Avaliar evento
                    </DialogTitle>
                    <DialogDescription className="text-lg text-[#717582]">{eventoDB?.nome}</DialogDescription>
                </DialogHeader>
                <div className="flex flex-col flex-1 gap-5 overflow-y-auto pr-4 py-4">
                    <article className={`select-none rounded-lg border-1 ${highContrastDark ? "border-roxo-principal-400 text-roxo-principal-400" : "border-roxo-principal-600 bg-[#DDE1FA] text-roxo-principal-600"} p-6 flex flex-col gap-5`}>
                        <ul >
                            <li><h2 className="text-xl font-medium">Avaliação de Acessibilidades</h2></li>
                            <li><p>Por favor, avalie cada item de acessibilidade disponível no evento. Sua avaliação ajudará outros usuários a conhecerem melhor as condições de acessibilidade.</p></li>
                        </ul>
                        <article className={`select-none rounded-lg border-1  ${highContrastDark ? "border-laranja-principal-500 text-laranja-principal-600" : "border-laranja-principal-500 text-laranja-principal-600 bg-[#FFF2DB]"} p-4`}>
                            <ul role="alert" className="flex flex-col gap-2">
                                <li className="flex gap-3 items-center jus"><img src="/icons/inklua-coin.svg" alt="" className='h-5' /><h3 className="text-[18px] font-medium">Avaliação Completa</h3></li>
                                <li><p>Ao completar esta avaliação detalhada, você ganhará 50 Inklua Coins!</p></li>
                            </ul>
                        </article>
                    </article>
                    {eventoDB?.acessibilidades && eventoDB?.acessibilidades.length > 0 && (
                        eventoDB.acessibilidades.map((acessibilidade, index) => {
                            const Icon = assetsAcess[acessibilidade.categoria].icon
                            return (
                                <div key={index} className="flex flex-col gap-8 px-5 py-6 rounded-lg border-1 border-gray-300">
                                    <div className="flex flex-col gap-2">
                                        <div className=" flex items-center gap-3">
                                            <Icon className='text-azul-principal-950' />
                                            <h1
                                                aria-label={`Acessibilidade ${acessibilidade.nome}`}
                                                className={`text-xl font-medium
                                                    ${highContrastDark ? 'text-white' : 'text-azul-principal-950'}
                                                    ${erros.find(err => err.index === index) && "underline decoration-wavy decoration-red-500 underline-offset-2"}`}
                                            >
                                                {acessibilidade.nome}
                                            </h1>

                                        </div>
                                        <p className="text-[#717582] text-base">
                                            {acessibilidade.descricao}</p>
                                    </div>
                                    <div className="flex flex-col gap-3">
                                        <h2
                                            className={`text-lg ${highContrastDark ? 'text-white' : 'text-azul-principal-950'} ${erros.find(err => err.index === index && err.campo === 'disponibilidade') && "underline decoration-wavy decoration-red-500 underline-offset-2"}`}
                                            aria-describedby={`erro-${index}`}

                                        >
                                            Essa acessibilidade estava disponível no local?
                                        </h2>                                    <ul role={erros.length > 0 ? 'alert' : 'text'} aria-hidden={erros.filter(err => err.index == index) ? 'false' : 'true'} aria-label={erros.length > 1 ? 'Alguns campos obrigatórios não foram preenchidos' : erros.length == 1 ? `Acessibilidade ${acessibilidade.nome} tem campos obrigatórios não preenchidos` : ''} className="flex gap-6">
                                            <li className="text-[#717582] text-base">
                                                <label
                                                    htmlFor={`sim-${index}`}
                                                    className={`flex items-center justify-center gap-4 focus-outline`}
                                                >
                                                    <input
                                                        type="radio"
                                                        name={`acessibilidade-${index}-disponivel`}
                                                        id={`sim-${index}`}
                                                        onChange={() => { handleDisponibilidade(index, true); setErros(prev => prev.filter(err => err.index !== index)) }} // Limpa o erro se a opção for selecionada

                                                    />
                                                    Sim
                                                </label>
                                            </li>
                                            <li className="flex items-center gap-4 text-[#717582] text-base">
                                                <label
                                                    htmlFor={`nao-${index}`}
                                                    className={`flex items-center justify-center gap-4`}
                                                >
                                                    <input
                                                        type="radio"
                                                        name={`acessibilidade-${index}-disponivel`}
                                                        id={`nao-${index}`}
                                                        onChange={() => { handleDisponibilidade(index, false); setErros(prev => prev.filter(err => err.index !== index)) }}
                                                    />
                                                    Não
                                                </label>
                                            </li>
                                        </ul>
                                    </div>
                                    <div aria-hidden={!avaliacoesAcessibilidade[index].estava_presente ? 'true' : 'false'} className="flex flex-col gap-3">
                                        <h3
                                            className={`text-lg ${!avaliacoesAcessibilidade[index].estava_presente
                                                ? "text-[#717582]"
                                                : highContrastDark ? 'text-white' : "text-azul-principal-950"}      
                                                    ${erros.find(err => err.index === index && err.campo === 'condicao') && "underline decoration-wavy decoration-red-500 underline-offset-2"}`}
                                            aria-describedby={`erro-${index}`}


                                        >
                                            Condição da acessibilidade (se presente)
                                        </h3>
                                        <ul className="grid grid-cols-2 gap-4">
                                            {opcoesCondicao.map(({ label, valor }, i) => (
                                                <li aria-hidden={!avaliacoesAcessibilidade[index].estava_presente ? 'true' : 'false'} key={i}>
                                                    <label
                                                        htmlFor={`${valor}-${index}`}
                                                        className={`
                                                        select-none cursor-pointer flex gap-4 items-center p-2 
                                                        text-base border-1 rounded-lg 
                                                        [&:has(input:checked)]:bg-roxo-principal-100 
                                                        [&:has(input:checked)]:border-roxo-principal-600 
                                                        [&:has(input:checked)]:text-roxo-principal-600
                                                        ${avaliacoesAcessibilidade[index].condicao !== valor && !avaliacoesAcessibilidade[index].estava_presente ? 'text-[#717582] border-[#CDD1DB]' : highContrastDark ? "bg-black border-yellow-300" : highContrastLight ? "bg-white text-azul-principal-950 border-azul-principal-950" : "text-[#717582] border-[#CDD1DB]"}`}
                                                    >
                                                        <input
                                                            type="radio"
                                                            aria-label={`Acessibilidade ${label}`}
                                                            name={`acessibilidade-${index}-condicao`}
                                                            id={`${valor}-${index}`}
                                                            value={valor}
                                                            checked={avaliacoesAcessibilidade[index].condicao === valor && avaliacoesAcessibilidade[index].estava_presente}
                                                            onChange={() => {
                                                                setAvaliacoesAcessibilidade(prev => {
                                                                    const copia = [...prev]
                                                                    copia[index].condicao = valor
                                                                    return copia
                                                                })
                                                                setErros(prev => prev.filter(err => err.index !== index))
                                                            }}
                                                            disabled={!avaliacoesAcessibilidade[index].estava_presente}
                                                        />
                                                        <span aria-hidden='true'>{label}</span>
                                                    </label>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            )
                        })
                    )}
                    <div className="flex flex-col gap-8 px-5 py-6 rounded-lg border-1 border-[#E4E6EC]">
                        <div className="flex flex-col gap-2">
                            <h3 className={`text-xl font-medium ${highContrastDark ? 'text-white' : 'text-azul-principal-950'} ${erros.find(err => err.campo === 'notaConfianca' || err.campo === 'comentarioGeral') && 'underline decoration-wavy decoration-red-500 underline-offset-2'}`}>Confiança na Empresa</h3>
                            <p className="text-[#717582] text-base">Com base neste evento, qual a sua confiança nesta empresa entregar acessibilidade em eventos futuros?</p>
                        </div>
                        <div className="flex flex-col gap-4">
                            <input
                                type="range"
                                min={minNota}
                                max={maxNota}
                                value={notaConfianca}
                                onChange={(e) => { setNotaConfianca(Number(e.target.value)); setErros(prev => prev.filter(err => err.campo !== 'notaConfianca')) }}
                                className={`w-full h-4 rounded-lg appearance-none cursor-pointer slider-thumb border-2 border-[#CDD1DB]  `}
                                style={{
                                    background: `linear-gradient(to right,  ${highContrastDark ? "#3a357a" : "#7170e4"} ${percentage}%, ${highContrastDark ? "#1a1a1a" : "#EFEFEF"} ${percentage}%)`,
                                }}
                                aria-label={erros.find(err => err.campo == 'notaConfianca') ? 'Avaliação obrigatória da empresa não foi feita, use as setas para aumentar ou diminuir a nota.' : 'Dê uma nota par a empresa de 1 a 10, use as setas para aumentar ou diminuir a nota.'}
                            />
                            <div aria-hidden='true' className={`flex justify-between  font-medium ${highContrastDark ? "text-roxo-principal-400" : "text-roxo-principal-600"}`}>
                                <span>1 - Muito baixo</span>
                                <span>Nota: {notaConfianca}/10</span>
                                <span>10 - Muito alta</span>
                            </div>
                            {erros.find(err => err.campo === 'notaConfianca') && (
                                <p className="text-red-600 text-base mt-1" id="erro-notaConfianca">
                                    {erros.find(err => err.campo === 'notaConfianca').message}
                                </p>
                            )}

                        </div>
                        <div className="">
                            <label className={`flex flex-col gap-3 ${highContrastDark ? "text-white" : "text-[#717582]"} text-lg`}>
                                Comentário geral sobre o evento
                            </label>
                            <textarea
                                className={`w-full h-32 p-4 border-1 rounded-lg outline-none ${highContrastDark ? "bg-black text-white" : "bg-white text-azul-principal-950"} border-[#CDD1DB]`}
                                placeholder="Deixe um comentário geral sobre o evento"
                                aria-label={erros.find(err => err.campo === 'comentarioGeral') && 'Comentário obrigatório não feito alerta.'}
                                value={comentarioGeral}
                                onChange={(e) => { setComentarioGeral(e.target.value); setErros(prev => prev.filter(err => err.campo !== 'comentarioGeral')) }}
                            />
                            {erros.find(err => err.campo === 'comentarioGeral') && (
                                <p aria-hidden='true' className="text-red-600 text-base mt-1" id="erro-comentarioGeral">
                                    {erros.find(err => err.campo === 'comentarioGeral').message}
                                </p>
                            )}
                        </div>
                    </div>
                </div>

                <div className="flex justify-between pt-7">
                    <button
                        className={`py-3 px-7 cursor-pointer border-1 border-[#CDD1DB] text-lg text-azul-principal-950 rounded-lg ${highContrastDark || highContrastLight && "font-medium"}`}
                        onClick={() => openModal({ type: "notification" })}>Cancelar</button>
                    <button
                        className="py-3 px-7 cursor-pointer bg-roxo-principal-600 font-medium text-lg rounded-lg text-white"
                        onClick={() => submitAvaliacao()}
                    >
                        Finalizar
                    </button>
                </div>
            </DialogContent>
            {success == true && <p role="alert" className="sr-only">avaliação completada com sucesso</p>}
            {closeModal && <p role="alert" className="sr-only">modal de avaliação fechado</p>}
        </Dialog>
    )
}
