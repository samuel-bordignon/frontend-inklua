"use client"

import { getLocalStorage, setLocalStorage } from "@/utils/storage"
import { verifyEmailExist } from '@/services/clientes'
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from 'next/navigation'
import { useForm } from "react-hook-form"
import { z } from "zod"
import Link from "next/link"
import Image from "next/image"
import toast from "react-hot-toast"
import { useState } from "react"
import { EyeOff, Eye } from "lucide-react" // Importando ícones de olho aberto e fechado
import { useAccessibilityContext } from '@/contexts/AccessibilityContext'

function Page() {
  const router = useRouter()
  const [showSenha, setShowSenha] = useState(false)
  const [showConfirmarSenha, setShowConfirmarSenha] = useState(false)
  const { updateSetting, userSettings, highContrastDark, highContrastLight, setSidebarActive, sidebarActive } = useAccessibilityContext()


  const storedUserLocal = getLocalStorage("clientesProvisor") || {}

  const schema = z
    .object({
      email: z.string().email("E-mail inválido"),
      nome: z.string().min(2, "Nome muito curto"),
      sobrenome: z.string().min(2, "Sobrenome muito curto"),
      senha: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
      confirmarSenha: z.string(),
      aceitaTermos: z.literal(true, {
        errorMap: () => ({ message: "Você deve aceitar os termos para continuar." })
      }),
    })
    .superRefine(async (data, ctx) => {
      const emailExists = await verifyEmailExist(data.email)
      if (emailExists) {
        ctx.addIssue({
          path: ["email"],
          code: z.ZodIssueCode.custom,
          message: "E-mail já cadastrado",
        })
      }

      if (data.senha !== data.confirmarSenha) {
        ctx.addIssue({
          path: ["confirmarSenha"],
          code: z.ZodIssueCode.custom,
          message: "As senhas não coincidem",
        })
      }
    })

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: storedUserLocal || {
      nome: "",
      sobrenome: "",
      email: "",
      senha: "",
      confirmarSenha: "",
      aceitaTermos: false,
    },
  })

  const onSubmit = (data) => {
    const dadosFinal = {
      ...data,
      nome: `${data.nome} ${data.sobrenome}`,
    }

    setLocalStorage("clientesProvisor", dadosFinal)
    toast.success('Primeira etapa feita! Vamos seguir para a próxima.')
    router.push('/clientes/cadastroP2')
  }

  const CleanStorage = () => {

    localStorage.removeItem('clientesProvisor')
    localStorage.removeItem('DeficienciasClientesProvisor')

  }

  return (
    <div className={`h-screen flex font-principal ${highContrastDark
      ? "bg-gray-900 text-white"
      : highContrastLight
        ? "bg-white text-black border-2 border-azul-principal-950"
        : "bg-laranja-principal-500"
      }`}>
      <div className={` w-1/2 flex flex-col items-center p-6 overflow-auto ${highContrastDark
        ? "bg-black text-white "
        : highContrastLight
          ? "bg-white text-black border-2 border-azul-principal-950"
          : "bg-white text-black"
        }`}>
        <Link onClick={CleanStorage} href="/clientes" className="w-full flex justify-start items-center">
          <Image
            src="/icons/out_icon.svg"
            alt="Ícone de saída"
            className="h-6 2xl:h-7 cursor-pointer"
            width={30}
            height={32} />
        </Link>
        <form onSubmit={handleSubmit(onSubmit)} className={'w-6/10 flex flex-col gap-10 2xl:gap-12 my-auto'}>

          <div>
            <div className="flex justify-start items-center">

              <h1 className="font-semibold text-roxo-principal-600 text-4xl 2xl:text-6xl">
                Cadastre-se
              </h1>
              <img src="/icons/ticket-vazado.svg" alt="Ícone de ticket" className="h-16" />
            </div>
            <p className="font-medium text-[14px] 2xl:text-[16px]">
              Todos merecem viver grandes eventos
            </p>
          </div>

          <div className="flex flex-col gap-2">

            <div className="container-input">
              <label htmlFor="email" className="label-crud">E-mail</label>
              <input
                id="email"
                type="text"
                placeholder="seunome@exemplo.com"
                className="input-crud "
                {...register("email")}
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="container-input">
                <label htmlFor="nome" className="label-crud">Nome</label>
                <input id="nome" type="text" className="input-crud" placeholder="Digite seu primeiro nome" {...register("nome")} />
                {errors.nome && <p className="text-red-500 text-sm">{errors.nome.message}</p>}
              </div>
              <div className="container-input">
                <label htmlFor="sobrenome" className="label-crud">Sobrenome</label>
                <input id="sobrenome" type="text" className="input-crud" placeholder="Digite seu sobrenome" {...register("sobrenome")} />
                {errors.sobrenome && <p className="text-red-500 text-sm">{errors.sobrenome.message}</p>}
              </div>
            </div>

            <div className="container-input">
              <label htmlFor="senha" className="label-crud">Senha</label>
              <div className="relative flex items-center">
                <input
                  id="senha"
                  type={showSenha ? "text" : "password"}
                  className="input-crud pr-12"
                  placeholder="Crie uma senha (mínimo 6 caracteres)"
                  {...register("senha")}
                />
                <button
                  type="button"
                  tabIndex={0}
                  aria-label={showSenha ? "Ocultar senha" : "Mostrar senha"}
                  onClick={() => setShowSenha((prev) => !prev)}
                  className="absolute right-2 bg-transparent px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-[#6C3EA6] flex items-center"
                >
                  {showSenha ? (
                    <EyeOff className="text-roxo-principal-600" size={24} aria-hidden="true" />
                  ) : (
                    <Eye className="text-roxo-principal-600" size={24} aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors.senha && <p className="text-red-500 text-sm">{errors.senha.message}</p>}
            </div>

            <div className="container-input">
              <label htmlFor="confirmarSenha" className="label-crud">Confirmar Senha</label>
              <div className="relative flex items-center">
                <input
                  id="confirmarSenha"
                  type={showConfirmarSenha ? "text" : "password"}
                  className="input-crud pr-12"
                  placeholder="Repita a senha para confirmar"
                  {...register("confirmarSenha")}
                />
                <button
                  type="button"
                  tabIndex={0}
                  aria-label={showConfirmarSenha ? "Ocultar senha" : "Mostrar senha"}
                  onClick={() => setShowConfirmarSenha((prev) => !prev)}
                  className="absolute right-2 bg-transparent px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-[#6C3EA6] flex items-center"
                >
                  {showConfirmarSenha ? (
                    <EyeOff className="text-roxo-principal-600" size={24} aria-hidden="true" />
                  ) : (
                    <Eye className="text-roxo-principal-600" size={24} aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors.confirmarSenha && <p className="text-red-500 text-sm">{errors.confirmarSenha.message}</p>}
            </div>

            {/* Campo Aceito os Termos */}
            <div className="flex items-center gap-2 mt-2">
              <input
                id="aceitaTermos"
                type="checkbox"
                {...register("aceitaTermos")}
                className="text-base accent-roxo-principal-600 w-4 h-4"
              />
              <label htmlFor="aceitaTermos" className=" text-sm cursor-pointer select-none">
                Li e aceito os <a href="/termos" target="_blank" className="text-base text-roxo-principal-600 underline">termos de uso</a>
              </label>
            </div>
            {errors.aceitaTermos && <p className="text-red-500 text-sm">{errors.aceitaTermos.message}</p>}

            <div className="flex flex-col justify-center items-center gap-3 mt-5">
              <button type="submit" className="btn-crud" aria-label="Continuar cadastro">
                Continuar
              </button>
              <Link href="/clientes/login" className="text-roxo-principal-600 font-semibold text-sm 2xl:text-base">
                Já possui uma conta?
              </Link>
            </div>
          </div>
        </form>
      </div>

      <div className="flex flex-col justify-start items-center px-6 py-5 w-1/2">
        <div className="w-full h-1/16 flex justify-end">
          <Image
            src="/icons/logo-icon-roxo.svg"
            alt="Logo"
            className='h-6'
            width={120}
            height={0}
          />
        </div>
        {!(highContrastDark || highContrastLight) && (
          <div className="flex justify-center items-center w-4/5 h-15/16">
            <Image
              src="/mulher-vazado.svg"
              alt="Imagem de mulher"
              className='w-full'
              width={400}
              height={20}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default Page
