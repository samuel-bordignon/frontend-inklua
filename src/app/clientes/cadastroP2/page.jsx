'use client'

import CardCadastroP2 from '@/components/cardCadastrosEPerfil/CardCadastroP2'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createData, getDataByIdUnique } from '@/services/genericas'
import React, { useState, useEffect } from 'react'
import { getLocalStorage, setLocalStorage } from "@/utils/storage"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import toast from 'react-hot-toast'
import { useAuthContext } from '@/contexts/AuthContext'
import Image from 'next/image'
import { useAccessibilityContext } from '@/contexts/AccessibilityContext'

function Page() {

  const router = useRouter()
  const { setIdCliente } = useAuthContext()
  const { highContrastDark, highContrastLight } = useAccessibilityContext()

  const [outraDescricao, setOutraDescricao] = useState("")
  const [linhaRedErr, setLinhaRedErr] = useState(false)
  const [selecionados, setSelecionados] = useState([])
  const [opcoes, setOpcoes] = useState([
    { label: "Física", icon: "/icons/cadastroP2/fisica.svg", iconAmarelo: "/icons/cadastroP2/fisica-amarelo.svg", id: "fisica", selecionado: false },
    { label: "Auditiva", icon: "/icons/cadastroP2/auditiva.svg", iconAmarelo: "/icons/cadastroP2/auditiva-amarelo.svg", id: "auditiva", selecionado: false },
    { label: "Visual", icon: "/icons/cadastroP2/visao.svg", iconAmarelo: "/icons/cadastroP2/visao-amarelo.svg", id: "visual", selecionado: false },
    { label: "Comunicativa", icon: "/icons/cadastroP2/comunicativa.svg", iconAmarelo: "/icons/cadastroP2/comunicativa-amarelo.svg", id: "comunicativa", selecionado: false },
    { label: "Cognitiva", icon: "/icons/cadastroP2/cognitiva.svg", iconAmarelo: "/icons/cadastroP2/cognitiva-amarelo.svg", id: "cognitiva", selecionado: false },
    { label: "Outra", id: "outra", selecionado: false },
    { label: "Prefiro não comentar", id: "naoComentar", selecionado: false },
    { label: "Não possuo", id: "naoPossuo", selecionado: false },
  ])

  const schema = z.object({
    biografia: z.string().max(1000, "Máximo de 1000 caracteres").optional(),
    outraDescricao: z.string().max(1000, "Máximo de 1000 caracteres").optional(),
  });

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(schema)
  })

  useEffect(() => {
    const storedData = getLocalStorage("clientesProvisor")
    const deficienciaSalva = getLocalStorage("DeficienciasClientesProvisor") || {}

    if (storedData) {
      reset({ biografia: storedData.biografia || '' })
      reset({ outraDescricao: deficienciaSalva.outra_texto || '' })
    }

    if (deficienciaSalva) {
      const selecionadas = []
      const novasOpcoes = opcoes.map(opcao => {
        const marcado = deficienciaSalva[opcao.id] || false
        if (marcado) selecionadas.push(opcao.id)
        return { ...opcao, selecionado: marcado }
      })
      setSelecionados(selecionadas)
      setOpcoes(novasOpcoes)
    }
  }, [])

  const toggleSelecao = (id) => {
    const exclusivas = ['naoPossuo', 'naoComentar']
    const ehExclusiva = exclusivas.includes(id)

    let novosSelecionados = []

    if (selecionados.includes(id)) {
      novosSelecionados = selecionados.filter(item => item !== id)
      if (id === 'outra') setOutraDescricao("")
    } else {
      if (ehExclusiva) {
        novosSelecionados = [id]
      } else {
        novosSelecionados = [
          ...selecionados.filter(item => !exclusivas.includes(item)),
          id
        ]
      }
    }

    setSelecionados(novosSelecionados)

    const novasOpcoes = opcoes.map(opcao => {
      if (opcao.id === id) {
        return { ...opcao, selecionado: !opcao.selecionado }
      } else if (ehExclusiva || exclusivas.includes(opcao.id)) {
        return { ...opcao, selecionado: false }
      }
      return {
        ...opcao,
        selecionado: novosSelecionados.includes(opcao.id),
      }
    })

    setOpcoes(novasOpcoes)
  }

  const handleContinuar = async (data) => {
    if (selecionados.length === 0) {
      setLinhaRedErr(true);
      toast.error("Por favor, selecione ao menos uma deficiência ou escolha 'Prefiro não comentar' ou 'Não possuo'.");
      return;
    }

    const texto = data.biografia ? data.biografia.trim() : "";
    const clienteExistente = getLocalStorage("clientesProvisor") || {};
    const clienteAtualizado = { ...clienteExistente, biografia: texto };
    setLocalStorage("clientesProvisor", clienteAtualizado);

    const deficienciaObj = {
      fisica: selecionados.includes('fisica'),
      auditiva: selecionados.includes('auditiva'),
      visual: selecionados.includes('visual'),
      comunicativa: selecionados.includes('comunicativa'),
      cognitiva: selecionados.includes('cognitiva'),
      outra: selecionados.includes('outra'),
      nao_possuo: selecionados.includes('naoPossuo'),
      nao_comentar: selecionados.includes('naoComentar'),
      outra_texto: selecionados.includes('outra') ? data.outraDescricao : null,
    };
    setLocalStorage("DeficienciasClientesProvisor", deficienciaObj);
    toast.success('Você completou a segunda etapa com sucesso!')

    if (selecionados.includes('naoPossuo') === true) {
      try {
        const dados = getLocalStorage('clientesProvisor')
        if (!dados) {
          toast.error("Dados do cliente não encontrados. Por favor, refaça o cadastro.");
          return;
        }
        delete dados.sobrenome
        delete dados.confirmarSenha
        const deficiencia_cliente = getLocalStorage('DeficienciasClientesProvisor') || null

        await createData('cliente', dados)
        toast.success('Cadastro concluído com sucesso! Bem-vindo ao InkluaTicket!')

        const clienteBack = await getDataByIdUnique('cliente', 'email', dados.email)
        const idCliente = clienteBack.id_cliente

        const deficiencia_clienteFinal = {
          ...deficiencia_cliente,
          fk_id_cliente: idCliente,
        }
        if (deficiencia_cliente) {
          await createData('tipo_deficiencia', deficiencia_clienteFinal)
        }

        localStorage.clear()
        setLocalStorage('id_cliente', idCliente)
        setIdCliente(idCliente)
        setLocalStorage('cadastroFinalizado', true)
        localStorage.removeItem('cadastroFinalizado')

        const resToken = await fetch("http://localhost:3001/clientes/gerar-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id_cliente: idCliente,
            email: dados.email,
          })
        });
        const tokenData = await resToken.json();
        setLocalStorage("user_token", tokenData.token);
        setLocalStorage("id_cliente", idCliente);
        router.push('/clientes')
      } catch (error) {
        toast.error('Erro ao criar cliente!')
        console.error(error)
      }
      return;
    }
    router.push('/clientes/cadastroP3');
  }

  const CalaABoca = () => {
    localStorage.removeItem('DeficienciasClientesProvisor')
  }

  return (
    <div className="h-screen flex font-principal">
      <div className={`w-2/2 flex flex-col justify-start p-6 ${highContrastDark
        ? "bg-gray-900 text-white"
        : highContrastLight
          ? "bg-white text-black border-2 border-azul-principal-950"
          : "bg-white text-black"
        }`}>
        <div className="flex flex-col justify-center items-center gap-14">
          <Link onClick={CalaABoca} href="/clientes/cadastro" className="w-full flex justify-start items-start">
            <Image
              src="/icons/out_icon.svg"
              alt="Ícone de saída"
              className="h-6 2xl:h-7 cursor-pointer"
              width={30}
              height={32} />
          </Link>
          <div className="flex flex-col justify-center items-center gap-14 w-140 h-130">
            <h1
              className={`font-semibold text-4xl 2xl:text-6xl ${highContrastDark
                  ? "text-white"
                  : highContrastLight
                    ? "text-black"
                    : "text-roxo-principal-600"
                }`}
            >
              Fale mais sobre você
            </h1>
            <h2
              className={`font-medium text-3xl 2xl:text-3xl ${highContrastDark
                  ? "text-white"
                  : highContrastLight
                    ? "text-black"
                    : "text-cinza-principal-400"
                }`}
            >
              Um perfil completo ajuda a construir essa confiança, tornando seus comentários mais relevantes e autênticos para a comunidade
            </h2>

            <div className="flex flex-col">
              <h3 className='text-base font-medium text-[14px] 2xl:text-[16px]'>Etapa 2 de 3</h3>
              <div className="h-4 w-140 bg-cinza-principal-200 rounded-lg">
                <div className="h-4 w-50 bg-laranja-principal-400 rounded-lg" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={` w-full flex flex-col justify-start items-center px-6 py-5" ${highContrastDark
        ? "bg-black text-white"
        : highContrastLight
          ? "bg-white text-black border-2 border-azul-principal-950"
          : "bg-roxo-principal-600 text-black"
        }`}>
        <div className="w-full flex justify-end">
          <img src="/icons/logo-icon-amarelo.svg" alt="Logo da InkluaTicket" className="h-4 2xl:h-6" />
        </div>

        <div className={`w-179 mt-20 rounded-lg py-10 px-8 flex flex-col items-center gap-6 ${highContrastDark
          ? "bg-black text-white border-2 border-laranja-principal-400"
          : highContrastLight
            ? "bg-white text-black border-2 border-amarelo-principal-500"
            : "bg-white text-black"
          }`}>
          <div className="flex items-start justify-start w-full h-15">
            <h1
              className={`font-semibold text-2xl ${highContrastDark
                ? "text-white"
                : highContrastLight
                  ? "text-black"
                  : "text-azul-principal-950"
                } ${linhaRedErr ? "underline decoration-wavy decoration-red-500 underline-offset-6" : ""}`}
            >
              Você possui algum tipo de deficiência?
            </h1>
          </div>

          <div className="flex flex-wrap gap-4">
            {opcoes.map((item) => (
              <CardCadastroP2
                key={item.id}
                nome={item.label}
                imagem={item.icon}
                imagemAmarela={item.iconAmarelo}
                onClick={() => toggleSelecao(item.id)}
                selecionado={item.selecionado}
                alt={`Ícone de ${item.label}`}
              />
            ))}

            {selecionados.includes('outra') && (
              <div className="w-full flex flex-col gap-2 mt-2 mb-2">
                <label
                  htmlFor="outraDescricao"
                  className={`font-medium text-xl ${highContrastDark
                    ? "text-white"
                    : highContrastLight
                      ? "text-black"
                      : "text-azul-principal-950"
                    }`}
                >
                  Descreva sua deficiência <span aria-hidden="true">*</span>
                </label>

                <input
                  type="text"
                  id="outraDescricao"
                  aria-required="true"
                  aria-invalid={errors.outraDescricao ? "true" : "false"}
                  aria-describedby={errors.outraDescricao ? "outraDescricao-error" : undefined}
                  placeholder="Descreva aqui..."
                  className="w-full p-4 border border-cinza-principal-300 rounded-lg"
                  {...register("outraDescricao")}
                />
                {errors.outraDescricao && <p id="outraDescricao-error" className="text-red-500 text-sm">{errors.outraDescricao.message}</p>}
              </div>
            )}
          </div>

          <div className="w-full flex flex-col gap-6 ">
            <label htmlFor="biografia" className="font-medium text-xl text-azul-principal-950">
              Sobre você
            </label>
            <textarea
              id="biografia"
              aria-invalid={errors.biografia ? "true" : "false"}
              aria-describedby={errors.biografia ? "biografia-error" : undefined}
              className="w-full h-32 p-4 border-2 border-borda-input rounded-lg resize-none"
              placeholder="Fale sobre você, suas experiências e, se quiser, detalhes sobre sua deficiência"
              {...register("biografia")}
            />
            {errors.biografia && <p id="biografia-error" className="text-red-500 text-sm">{errors.biografia.message}</p>}
            <div className="flex gap-5 justify-center items-center">
              <Link
                type='submit'
                href='/clientes/cadastro'
                className="text-base bg-white text-roxo-principal-600 border-roxo-principal-600 border-2 text-principal-4 2xl:text-principal-5 font-medium rounded-lg p-2 w-full h-11 2xl:h-14 text-center flex items-center justify-center hover:bg-roxo-principal-700 hover:text-roxo-principal-50 transition duration-200"
              >
                Voltar
              </Link>

              <button
                type='submit'
                onClick={handleSubmit(handleContinuar)}
                className='text-base bg-laranja-principal-400 text-white border-laranja-principal-400 border-2 text-principal-4 2xl:text-principal-5 font-medium rounded-lg p-2 w-full h-11 2xl:h-14 hover:bg-roxo-principal-700 hover:text-laranja-principal-50 hover:border-laranja-principal-50 transition duration-200'
              >
                Continuar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div >
  )
}

export default Page
