'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { createData, getData, getDataByIdUnique } from '@/services/genericas'
import toast from 'react-hot-toast'
import Image from 'next/image'
import { useAccessibilityContext } from '@/contexts/AccessibilityContext'

import { Accessibility, Ear, Eye, Brain, MessageSquare, ArrowRight, Search } from "lucide-react";
import { getLocalStorage, setLocalStorage } from '@/utils/storage'
import { useAuthContext } from '@/contexts/AuthContext'
import { deleteCookiesUser } from '@/lib/auth'

function Page() {
  const [selecionados, setSelecionados] = useState([])
  const router = useRouter()
  const [opcoes, setOpcoes] = useState([])
  const { setIdCliente } = useAuthContext()
  const [search, setSearch] = useState("");
  const [linhaRedErr, setLinhaRedErr] = useState(false)

  const toggleSelecao = (nome) => {
    const exclusivas = ['Outra', 'Prefiro não comentar']
    if (exclusivas.includes(nome)) {
      setSelecionados(selecionados.includes(nome) ? [] : [nome])
    } else {
      const filtrado = selecionados.filter(item => !exclusivas.includes(item))
      setSelecionados(
        selecionados.includes(nome)
          ? filtrado.filter(item => item !== nome)
          : [...filtrado, nome]
      )
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      const res = await getData('tipo_acessibilidade')
      setOpcoes(res)
    }
    fetchData()
  }, [])

  const handleContinuar = async () => {
    if (selecionados.length === 0) {
      setLinhaRedErr(true)
      toast.error("Por favor, selecione ao menos uma acessibilidade ou escolha 'pular essa etapa'.");
      return;
    }
    await deleteCookiesUser()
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

      const acessibilidadesSelecionadas = opcoes
        .filter(opcao => selecionados.includes(opcao.nome))
        .map(opcao => ({
          fk_id_cliente: idCliente,
          fk_id_tipo_acessibilidade: opcao.id_tipo_acessibilidade
        }))

      for (const registro of acessibilidadesSelecionadas) {
        await createData('acessibilidade_registro', registro)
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
  }
  const pularEtapa = async () => {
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

      setSelecionados([]);

      const acessibilidadesSelecionadas = []
        .filter(opcao => selecionados.includes(opcao.nome))
        .map(opcao => ({
          fk_id_cliente: idCliente,
          fk_id_tipo_acessibilidade: opcao.id_tipo_acessibilidade
        }))

      for (const registro of acessibilidadesSelecionadas) {
        await createData('acessibilidade_registro', registro)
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
  }
  const categoriaIcons = {
    fisica: <Accessibility className="inline w-6 h-6 ml-2 text-roxo-principal-600" />,
    auditiva: <Ear className="inline w-6 h-6 ml-2 text-roxo-principal-600" />,
    visual: <Eye className="inline w-6 h-6 ml-2 text-roxo-principal-600" />,
    cognitiva: <Brain className="inline w-6 h-6 ml-2 text-roxo-principal-600" />,
    comunicativa: <MessageSquare className="inline w-6 h-6 ml-2 text-roxo-principal-600" />,
  };

  const CalaABoca = () => {
    localStorage.removeItem('cadastroFinalizado')
  }

  const { highContrastDark, highContrastLight } = useAccessibilityContext()

  return (
    <div className='h-screen flex font-principal' role="main" aria-labelledby="page-title">
      <div className={`flex flex-col flex-2/2 justify-start items-center p-6 gap-20 ${highContrastDark
        ? "text-white bg-gray-900"
        : highContrastLight
          ? "text-black"
          : "text-roxo-principal-600"
        }`}>
        <Link onClick={CalaABoca} href="/clientes/cadastroP2" className="w-full flex justify-start items-start">
          <Image
            src="/icons/out_icon.svg"
            alt="Ícone de saída"
            className="h-6 2xl:h-7 cursor-pointer"
            width={30}
            height={32} />
        </Link>

        <div className="flex flex-col gap-11 w-140 h-130">
          <h1 id="page-title" className='font-semibold text-roxo-principal-600 text-4xl 2xl:text-6xl font-principal'>
            Símbolos de acessibilidade
          </h1>
          <h2
            className={`text-cinza-principal-400 font-medium text-3xl leading-relaxed ${linhaRedErr ? "text-cinza-principal-400 font-medium text-3xl leading-relaxed  underline decoration-wavy decoration-red-500 underline-offset-6" : ""
              }`}
          >
            Selecione os símbolos de acessibilidade para indicar quais adaptações você precisa nos eventos, como rampa de acesso, intérprete de Libras, entre outros.
          </h2>
          <div className="flex flex-col" aria-label="Progresso do cadastro">
            <h3 className='font-medium text-[14px] 2xl:text-[16px]'>Etapa 3 de 3</h3>
            <div className="h-4 w-140 bg-cinza-principal-200 rounded-lg" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100">
              <div className="h-4 w-90 bg-laranja-principal-400 rounded-lg" />
            </div>
          </div>
          <button
            onClick={pularEtapa}
            type="button"
            className="flex justify-center items-center text-roxo-principal-600 font-medium text-2xl cursor-pointer"
            aria-label="Pular essa etapa do cadastro"
          >
            Pular essa etapa
            <ArrowRight className='w-9 h-9 ml-2' />
          </button>

        </div>
      </div>
        <div className={`w-full flex flex-col justify-start items-center px-6 py-5 ${highContrastDark
        ? "text-white"
        : highContrastLight
          ? "text-black"
          : "bg-roxo-principal-600"
        }`}>
        <div className="w-full flex justify-end">
          <img src="/icons/logo-icon-amarelo.svg" alt="Logo InkluaTicket" className="h-4 2xl:h-6" />
        </div>
        <div className={`w-170 h-170 mt-8 rounded-2xl px-6 py-8 flex flex-col gap-5 ${highContrastDark
        ? "text-white"
        : highContrastLight
          ? "text-black border-2 border-laranja-principal-400"
          : " bg-white "
        }`}>
          <input
            id="search"
            htmlFor="search"
            type="text"
            placeholder="Pesquise a deficiência que você tem para facilitar a busca pela acessibilidade"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="text-base mb-2 p-2 border rounded-lg placeholder:text-black"
          />
          <div className="flex flex-col gap-8 overflow-auto h-130 border-4 border-cinza-principal-200 rounded-2xl jusstify-start p-4" aria-label="Lista de opções de acessibilidade">
            <label htmlFor="search" className="sr-only">Buscar acessibilidade</label>
            {Object.entries(
              opcoes.reduce((acc, opcao) => {
                const categoria = opcao.categoria
                if (!acc[categoria]) acc[categoria] = []
                acc[categoria].push(opcao)
                return acc
              }, {})
            )
              .filter(([categoria, opcoesDaCategoria]) =>
                categoria.toLowerCase().includes(search.toLowerCase()) ||
                opcoesDaCategoria.some(opcao =>
                  opcao.nome.toLowerCase().includes(search.toLowerCase())
                )
              )
              .map(([categoria, opcoesDaCategoria]) => (
                <section key={categoria} aria-labelledby={`cat-${categoria}`}>
                  <h2 id={`cat-${categoria}`} className="text-xl font-medium mb-4 capitalize flex items-center">
                    {categoria.toLowerCase()}
                    {categoriaIcons[categoria.toLowerCase()]}
                  </h2>
                  <div className="flex flex-wrap gap-4">
                    {opcoesDaCategoria
                      .filter(opcao =>
                        categoria.toLowerCase().includes(search.toLowerCase()) ||
                        opcao.nome.toLowerCase().includes(search.toLowerCase())
                      )
                      .map((opcao) => (
                        <button
                          key={opcao.id_tipo_acessibilidade}
                          onClick={() => toggleSelecao(opcao.nome)}
                          className={`flex flex-col items-center px-2 py-3 border rounded-lg cursor-pointer transition-all text-base ${selecionados.includes(opcao.nome)
                            ? "border-laranja-principal-400 bg-laranja-principal-100 text-laranja-principal-800"
                            : "border-gray-300"
                            }`}
                          aria-pressed={selecionados.includes(opcao.nome)}
                          aria-label={`${opcao.nome}. ${opcao.descricao}`}
                          title={opcao.descricao}
                        >
                          {opcao.nome}
                        </button>
                      ))}
                  </div>
                </section>
              ))}
          </div>
          <div className="flex gap-5 justify-center items-center">
            <Link
              href='/clientes/cadastroP2'
              className="text-base bg-white text-roxo-principal-600 border-roxo-principal-600 border-2 text-principal-4 2xl:text-principal-5 font-medium rounded-lg p-2 w-full h-11 2xl:h-14 text-center flex items-center justify-center hover:bg-roxo-principal-700 hover:text-white transition duration-400 hover:scale-102"
              aria-label="Voltar para a etapa anterior"
            >
              Voltar
            </Link>
            <button
              onClick={handleContinuar}
              type="submit"
              className='text-base bg-laranja-principal-400 text-white border-laranja-principal-400 border-2 text-principal-4 2xl:text-principal-5 font-semibold rounded-lg p-2 w-full h-11 2xl:h-14 cursor-pointer hover:scale-102 transition duration-200'
              aria-label="Continuar para finalizar cadastro"
            >
              Continuar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Page
