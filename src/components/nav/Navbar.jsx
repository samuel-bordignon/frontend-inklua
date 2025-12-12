'use client'

import { useAccessibilityContext } from '@/contexts/AccessibilityContext'
import { useModalContext } from '@/contexts/ModalContext'
import { useAuthContext } from '@/contexts/AuthContext'
import { separaIniciais } from '@/utils/auth'
import Link from 'next/link'
import Image from 'next/image'
import Searchbar from './Searchbar'
import NotificationTriger from './NotificationTriger'
import { ModalManager } from '../modals/ModalManager'


export default function Navbar() {
    const { highContrastDark, highContrastLight } = useAccessibilityContext()
    const { user } = useAuthContext()
    const { modal, openModal } = useModalContext()
    return (
        <nav
            className={`${highContrastDark ? 'bg-black border-none' : 'bg-white border-[#E4E6EC]'
                } w-full h-20 flex justify-center items-center `}
        >
            <div className="flex justify-between items-center w-full h-full max-w-1/2 px-6">
                <Link href="/clientes" className="h-full flex items-center focus-outline" aria-label='Acesse a página inicial da InkluaTicket'>
                    <Image src="/logo-roxo-cinza.svg" alt="logo" width={100} height={32} className="h-8 w-auto cursor-pointer" priority />
                </Link>
                <Searchbar />
            </div>
            <div className="flex justify-end items-center gap-10 w-full h-full max-w-1/2 px-6">
                {user ? (
                    <>
                        <button
                            onClick={() => openModal({ type: 'store' })}
                            className="flex justify-center h-full items-center gap-2 text-azul-principal-950 text-base font-semibold cursor-pointer focus-outline" aria-label={`InkluaCoins, você tem ${user.inklua_coins} InkluaCoins, utilize as para receber descontos em eventos!`}>
                            <img src="/icons/inklua-coin.svg" alt="" className="h-5" />
                            <p>{user.client_profile.inklua_coins}</p>
                        </button>
                        <NotificationTriger
                            conterNotificacoes={user.client_profile.notification.filter((not) => not.lida === false)?.length || user.client_profile.sale_product.length}
                            onClick={() => openModal({ type: 'notification' })}
                        />
                        <button
                            aria-label={!modal.type == "nav" ? 'Menu de usuário recolhido' : 'Expandido, para fechar pessione Esc'}
                            className={`flex gap-3 justify-center items-center cursor-pointer h-full focus-outline ${highContrastDark ? '' : highContrastLight ? '' : ''
                                }`}
                            onClick={() => openModal({ type: 'nav' })}
                        >
                            <div className="flex justify-center items-center bg-roxo-principal-600 rounded-full h-9 w-9 text-white font-medium text-base">
                                <p>{separaIniciais(user.first_name)}</p>
                            </div>
                            <div className="flex justify-center items-center text-azul-principal-950 text-base font-medium">
                                <img src="/icons/drop-arrow.svg" alt="" className="h-2" />
                            </div>
                        </button>
                        <ModalManager />
                    </>
                ) : (
                    <div className="text-roxo-principal-500 font-medium text-lg flex gap-5 h-full">
                        <Link className="cursor-pointer h-full flex items-center focus-outline" href="/clientes/login">
                            Acesse sua conta
                        </Link>
                        <Link className="cursor-pointer h-full flex items-center focus-outline" href="/clientes/cadastro">
                            Cadastre-se
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    )
}