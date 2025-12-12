'use client'

import { MoveLeft, Send, ClipboardCheck, Clock, Package, Truck, CalendarRange } from 'lucide-react'
import { useAccessibilityContext } from '@/contexts/AccessibilityContext'
import Link from 'next/link'
import Navbar from '@/components/nav/Navbar'
import { use, useEffect, useMemo } from 'react'
import Image from 'next/image'
import { useAuthContext } from '@/contexts/AuthContext'
import { formatarDataBR } from '@/utils/auth.js'
import { hexColorLabelEN, iconLabel, sizeLabel } from '@/constants/inkluaStore'

interface PageProps {
    params: Promise<{
        idOrder: string
    }>
}

export default function Page({ params }: PageProps) {
    const { idOrder } = use(params)
    const { highContrastDark, highContrastLight } = useAccessibilityContext()
    const { user } = useAuthContext()
    const saleInfo = user.client_profile.sale_product.find(product => product.id === idOrder)

    useEffect(() => {
        const fetchSale = async () => {
            try {
                const res = await fetch(`http://localhost:8000/productAPI/update-sale/${idOrder}/`, {
                    method: "PATCH",
                })

                console.log(res)
                return res
            } catch (err) {
                console.error("Erro ao carregar os dados", err)
            }
        }

        fetchSale()
    }, [])


    const status = [
        {
            title: 'Enviado',
            description: 'Pedido enviado e esperando confirmação',
            completed: 1,
            icon: <Send className="w-12 h-12" />,
        },
        {
            title: 'Em Preparação',
            description: 'Pedido confirmado e em preparação',
            completed: 2,
            icon: <Clock className="w-12 h-12" />,
        },
        {
            title: 'Pronto',
            description: 'Pedido produzido e pronto para entrega',
            completed: 3,
            icon: <Package className="w-12 h-12" />,
        },
        {
            title: 'Entregue',
            description: 'Pedido entregue no endereço fornecido',
            completed: 4,
            icon: <Truck className="w-12 h-12" />,
        },
    ]
    const statusLevel = useMemo(() => {
        switch (saleInfo.status) {
            case "PENDING":
                return 1
            case "PREPARING":
                return 2
            case "FINISHED":
                return 3
            case "DELIVERED":
                return 4
            default:
                return 0
        }
    }, [saleInfo.status])

    return (
        <div
            className={`flex flex-col justify-center items-center font-principal transition-colors duration-300 h-screen
                    ${highContrastDark
                    ? "bg-black text-white"
                    : highContrastLight
                        ? "bg-white text-black border-2 border-azul-principal-950"
                        : "bg-gray-50 text-gray-900"
                }`}>
            <Navbar />
            <div className="w-[80%] max-w-8xl p-6 flex flex-col gap-7 overflow-y-auto h-full">
                {/* Voltar */}
                <Link href="/clientes" className={`flex items-center gap-4 cursor-pointer ${highContrastDark ? 'border text-gray-200' : 'text-gray-700'}`}>
                    <MoveLeft className="w-6 h-6" />
                    <span className="text-lg font-medium">Voltar</span>
                </Link>
                {/* Título */}
                <h1 className={`text-3xl flex items-center gap-3 font-bold ${highContrastDark ? 'text-roxo-principal-600' : 'text-black'}`}>
                    <ClipboardCheck className='w-7 h-7' />
                    Rastreamento de Pedido
                </h1>
                {/* Bloco com dados do produto */}
                <div className={`shadow rounded-lg p-10 flex justify-between items-center gap-8 transition-colors duration-300
                    ${highContrastDark
                        ? "bg-black text-white border"
                        : highContrastLight
                            ? "bg-white border border-azul-principal-950"
                            : "bg-white text-gray-800"
                    }`}>
                    <div className="flex items-center gap-10">
                        <div className="w-48 h-48 object-contain rounded-md relative overflow-hidden">
                            <Image
                                src={`/store/${saleInfo.product.name.toLocaleLowerCase()}.png`}
                                alt={`Imagem do produto ${saleInfo.product.name}`}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="flex flex-col gap-2 text-xl font-medium">
                            <h2 className="text-2xl font-semibold mb-2">{saleInfo.product.name}</h2>
                            <p>Tamanho: {sizeLabel[saleInfo.product.size]}</p>
                            <p>Ícone: {iconLabel[saleInfo.product.icon]}</p>
                            <p>Cor: {hexColorLabelEN[saleInfo.product.color]}</p>
                        </div>
                    </div>
                    {/* Datas */}
                    <div className="flex gap-20 text-base mr-10">
                        <div className="flex gap-3 items-center">
                            <CalendarRange className="w-6 h-6" />
                            <div>
                                <span className="font-semibold">Data do Pedido</span>
                                <p>{formatarDataBR(saleInfo.sale_date)}</p>
                            </div>
                        </div>
                        <div className="flex gap-3 items-center">
                            <Truck className="w-6 h-6" />
                            <div>
                                <span className="font-semibold">Previsão de Entrega</span>
                                <p>{formatarDataBR(saleInfo.delivery_forecast)}</p>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Status de Entrega */}
                <div className={`shadow rounded-lg p-8 transition-colors duration-300
                        ${highContrastDark
                        ? "bg-black border text-white"
                        : highContrastLight
                            ? "bg-white border border-azul-principal-950"
                            : "bg-white text-gray-800"
                    }`}>
                    <h3 className="text-xl font-semibold mb-8">Status de Entrega</h3>
                    <div className="flex justify-between items-start relative">
                        {status.map((step, index) => (
                            <div key={index} className="flex-1 flex flex-col items-center text-center relative">
                                {/* Linha de conexão */}
                                {index !== status.length - 1 && (
                                    <div
                                        className={`absolute top-10 left-90 w-full h-2 -translate-x-1/2 z-0 transition-colors duration-300
                                            ${step.completed <= statusLevel - 1
                                                ? (highContrastDark ? "bg-roxo-principal-400" : "bg-roxo-principal-500")
                                                : (highContrastDark ? "bg-gray-600" : "bg-[#E3E8FC]")
                                            }`}
                                    ></div>
                                )}
                                {/* Círculo */}
                                <div
                                    className={`z-10 w-22 h-22 flex items-center justify-center rounded-full mb-3 transition-colors duration-300
                                        ${step.completed <= statusLevel
                                            ? (highContrastDark ? "bg-roxo-principal-500 text-white" : "bg-roxo-principal-600 text-white")
                                            : (highContrastDark ? "bg-gray-700 text-roxo-principal-400" : "bg-[#E3E8FC] text-roxo-principal-600")
                                        }`}
                                >
                                    {step.icon}
                                </div>
                                {/* Título */}
                                <span
                                    className={`font-semibold transition-colors duration-300 
                                        ${step.completed <= statusLevel
                                            ? (highContrastDark ? "text-roxo-principal-400" : "text-roxo-principal-600")
                                            : (highContrastDark ? "text-white" : "text-black")
                                        }`}
                                >
                                    {step.title}
                                </span>

                                {/* Descrição */}
                                <p className=" text-gray-500 mt-1 max-w-[150px]">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
                {/* Verificação se já foi entregue */}
                {statusLevel >= 4 && (
                    <div className={`flex flex-col shadow rounded-lg p-10 justify-between items-center gap-8 transition-colors duration-300
                    ${highContrastDark
                            ? "bg-black text-white border"
                            : highContrastLight
                                ? "bg-white border border-azul-principal-950"
                                : "bg-white text-gray-800"
                        }`}>
                        <h3 className="text-xl font-semibold mb-2">Já recebeu o produto?</h3>
                        <div className="flex gap-4 w-full text-lg font-medium ">
                            <button className='w-full py-4 rounded-lg bg-roxo-principal-500 text-white'>Já recebi</button>
                            <button className='w-full py-4 rounded-lg border border-roxo-principal-500 text-roxo-principal-500 '>Ainda não</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
