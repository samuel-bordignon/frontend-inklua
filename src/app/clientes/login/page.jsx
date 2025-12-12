"use client"

import toast from "react-hot-toast"
import Link from "next/link"
import Image from "next/image"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { useEffect, useState } from "react"
import { useRouter } from 'next/navigation'
import { zodResolver } from "@hookform/resolvers/zod"
import { EyeOff, Eye } from "lucide-react"
import { loginClientes } from "@/services/clientes"
import { useAccessibilityContext } from "@/contexts/AccessibilityContext"
import { deleteCookiesUser } from "@/lib/auth"

const schema = z.object({
    email: z.string().min(1, "O e-mail é obrigatório").email("Digite um e-mail válido"),
    password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres").max(32, "A senha não pode ultrapassar 32 caracteres"),
})

function Page() {
    const { highContrastDark, highContrastLight } = useAccessibilityContext()
    const router = useRouter()
    const [showSenha, setShowSenha] = useState(false)

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(schema),
    })

    useEffect(() => {
        const savedEmail = localStorage.getItem("savedEmail")
        if (savedEmail) setValue("email", savedEmail)
    }, [setValue])

    const onSubmit = async (data) => {
        await deleteCookiesUser()
        try {
            await loginClientes(data)
            localStorage.setItem("savedEmail", data.email)
            localStorage.removeItem('userSettings')
            toast.success('Bem-vindo(a) de volta ao InkluaTicket!')
            router.push("/clientes")
            router.refresh()
        } catch (err) {
            toast.error(err?.message ?? "Erro ao fazer login")
            return
        }
    }



    return (
        <div className={`h-screen flex font-principal 
            ${highContrastDark ? "bg-gray-900 text-white"
                : highContrastLight
                    ? "text-black border-2 border-laranja-principal-400"
                    : " bg-laranja-principal-500"
            }`}>
            <div className={`w-1/2 flex flex-col items-center p-6
            ${highContrastDark ? "bg-black text-white"
                    : highContrastLight
                        ? "text-black border-2 border-laranja-principal-400"
                        : " bg-white "
                }`}>
                <Link href="/clientes" className="w-full flex justify-start items-center">
                    <Image
                        src="/icons/out_icon.svg"
                        alt="Ícone de saída"
                        className="h-8 2xl:h-7 cursor-pointer"
                        width={30}
                        height={32} />
                </Link>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="w-6/10 flex flex-col gap-10 2xl:gap-24 my-auto"
                    aria-labelledby="login-title"
                >
                    <div>
                        <div className="flex justify-start items-center">
                            <h1
                                id="login-title"
                                className='font-semibold text-roxo-principal-600 text-5xl 2xl:text-6xl font-principal flex-nowrap'
                            >
                                É bom te ver Novamente
                            </h1>
                        </div>
                        <h2 className='font-principal font-medium text-[16px]'>
                            Seu lugar está reservado
                        </h2>
                    </div>

                    <div className="flex flex-col gap-10">
                        <div className="container-input">
                            <label htmlFor="email" className='label-crud font-semibold text-xl text-azul-principal-950'>
                                Email
                            </label>
                            <input
                                id="email"
                                type="text"
                                className='input-crud'
                                placeholder="seunome@exemplo.com"
                                {...register("email")}
                                aria-invalid={errors.email ? "true" : "false"}
                                aria-describedby={errors.email ? "email-error" : undefined}
                            />
                            {errors.email && (
                                <span id="email-error" className="text-red-500 text-base">
                                    {errors.email.message}
                                </span>
                            )}
                        </div>

                        <div className="container-input">
                            <label htmlFor="password" className="label-crud font-semibold text-xl text-azul-principal-950">
                                Senha
                            </label>
                            <div className="relative flex items-center">
                                <input
                                    id="password"
                                    type={showSenha ? "text" : "password"}
                                    className="input-crud pr-12"
                                    placeholder="digite a senha (6 caracteres)"
                                    {...register("password")}
                                    aria-invalid={errors.password ? "true" : "false"}
                                    aria-describedby={errors.password ? "senha-error" : undefined}
                                />
                                <button
                                    type="button"
                                    aria-label={showSenha ? "Ocultar senha" : "Mostrar senha"}
                                    onClick={() => setShowSenha(prev => !prev)}
                                    className="absolute right-2 bg-transparent px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-[#6C3EA6] flex items-center"
                                >
                                    {showSenha ? (
                                        <EyeOff color="#6C3EA6" size={24} aria-hidden="true" />
                                    ) : (
                                        <Eye color="#6C3EA6" size={24} aria-hidden="true" />
                                    )}
                                </button>
                            </div>
                            {errors.password && (
                                <span id="senha-error" className="text-red-500 text-base">
                                    {errors.password.message}
                                </span>
                            )}
                        </div>

                        <div className="flex flex-col justify-center items-center gap-3 mt-5">
                            <button type="submit" className='btn-crud'>
                                Continuar
                            </button>
                            <Link href="/clientes/cadastro" className="text-roxo-principal-600 font-semibold text-sm cursor-pointer">
                                Não possui uma conta?
                            </Link>
                        </div>
                    </div>
                </form>
            </div>

            <div className="flex flex-col justify-start items-center px-6 py-11 gap-16 w-1/2">
                <div className="w-full flex justify-end">
                    <Image
                        src="/icons/logo-icon-roxo.svg"
                        alt="Logo InkluaTicket"
                        className='h-6'
                        width={120}
                        height={0}
                    />
                </div>

                {!(highContrastDark || highContrastLight) && (
                    <div className="flex-grow">
                        <Image
                            src="/mulher-vazado.svg"
                            aria-hidden
                            alt=""
                            className='w-full'
                            width={400}
                            height={20}
                            priority
                        />
                    </div>
                )}
            </div>
        </div>
    )
}

export default Page
