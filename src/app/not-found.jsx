import React from 'react'
import Link from 'next/link'
import AnimatedBackgroundNOT from './AnimatedBackgroundNOT'

export default function NotFound() {
    return (
        <div className="flex h-screen items-center justify-center text-white text-center p-6">
            <AnimatedBackgroundNOT />
            <div className="flex flex-col mb-25 items-center h-90 z-10 relative">
                <div className="w-full flex justify-start mr-18 mb-10">
                    <h1 className="h-20 2xl:h-30 flex flex-col text-5xl font-bold bg-gradient-to-r from-[#574cd5] via-[#f3f4f6] to-[#ffa500] text-transparent bg-clip-text mb-5">
                        INKLUA
                        <span className="text-3xl block ml-35">TICKET</span>
                    </h1>
                </div>

                {/* Título com gradiente */}
                <h1 className="text-5xl font-bold bg-gradient-to-r from-[#ffa500] via-[#574cd5] to-[#f3f4f6] text-transparent bg-clip-text mb-5">
                    Página não encontrada (404)
                </h1>

                {/* Subtítulo com gradiente mais sutil */}
                <p className="text-lg font-medium bg-gradient-to-r from-[#f3f4f6] via-[#ffa500] to-[#574cd5] text-transparent bg-clip-text mb-7">
                    A página que você está procurando não existe.
                </p>

                {/* Botão com hover animado */}
                <Link href="/">
                    <span className="relative px-6 py-3 bg-[#574cd5] text-white font-semibold rounded-lg shadow-md hover:bg-[#ffa500] transition-colors cursor-pointer">
                        Voltar para Home
                    </span>
                </Link>
            </div>
        </div>
    )
}
