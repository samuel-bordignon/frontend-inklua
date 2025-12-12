"use client"

import React, { useState } from 'react'
import { AccessibilityIcon, CircleDollarSign, Calendar, Blocks, MapPinHouse, ListFilter, ListOrdered } from 'lucide-react'

export default function SearchFilters({ query, events = [], filters, setFilters, opcoesOrdem = [] }) {
  const [openCategoria, setOpenCategoria] = useState(false)
  const [openAcessibilidade, setOpenAcessibilidade] = useState(false)
  const [openLocalizacao, setOpenLocalizacao] = useState(false)
  const [openOrdem, setOpenOrdem] = useState(false)

  const opcoesCategoria = ["terror", "comédia", "música", "infantil", "teatro", "dança", "exposição"]
  const opcoesAcessibilidade = ["Rampas de acesso", "Piso tátil", "Intérprete de Libras", "Legenda em tempo real"]
  const opcoesLocalizacao = ["Rio de Janeiro", "São Paulo", "Belo Horizonte", "Salvador", "Brasília", "Florianópolis"]

  // Adiciona um filtro (evita duplicar) — atualiza o objeto filters do pai
  const addSelecionado = (field, value) => {
    if (!value) return
    setFilters(prev => {
      // se já é igual, não altera
      if (prev[field] === value) return prev
      return { ...prev, [field]: value }
    })
  }

  // remover um filtro específico (quando passa label) ou limpar todos (sem arg)
  const removeSelecionado = (field) => {
    if (!field) {
      setFilters({
        data: "",
        categoria: "",
        precoMin: "",
        precoMax: "",
        acessibilidade: "",
        localizacao: "",
        ordem: ""
      })
      return
    }

    setFilters(prev => ({ ...prev, [field]: "" }))
  }

  // transform filters -> array para renderizar chips
  const selecionados = Object.entries(filters)
    .filter(([k, v]) => v !== "" && v !== null && v !== undefined)
    .map(([k, v]) => ({ key: k, label: v }))

  return (
    <div className="w-full flex justify-center relative bg-white">
      <div className="top-6 z-10 bg-white p-6 mt-4 w-11/12 ">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-gray-700 text-xl">Filtros de Pesquisa</h3>
          {selecionados.length > 0 ? (
            <button
              className="text-roxo-principal-600 text-sm"
              onClick={() => removeSelecionado()}
            >
              ✕ Limpar filtros ({selecionados.length})
            </button>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-3 mb-6 items-center">

          <div className="relative">
            <div className="px-3 py-1 border rounded-md text-gray-600 flex items-center gap-2">
              <Blocks />
              <input
                type="text"
                placeholder="Categoria"
                value={filters.categoria}
                onFocus={() => setOpenCategoria(true)}
                onChange={(e) => setFilters(prev => ({ ...prev, categoria: e.target.value }))}
                className="outline-none bg-transparent"
              />
            </div>
            {openCategoria && filters.categoria && (
              <div className="absolute mt-1 w-44 rounded-md border bg-white shadow-lg z-10">
                {opcoesCategoria
                  .filter((op) => op.toLowerCase().includes(filters.categoria.toLowerCase()))
                  .map((op) => (
                    <button
                      key={op}
                      onClick={() => { addSelecionado("categoria", op); setOpenCategoria(false) }}
                      className="block w-full text-left px-3 py-1 text-gray-600 hover:bg-gray-100"
                    >
                      {op}
                    </button>
                  ))}
              </div>
            )}
          </div>

          <div className="relative flex items-center gap-2">
            <div className="px-3 py-1 border rounded-md text-gray-600 flex items-center gap-2 w-32">
              <CircleDollarSign />
              <input
                type="number"
                placeholder="Mínimo"
                value={filters.precoMin}
                onChange={(e) => setFilters(prev => ({ ...prev, precoMin: e.target.value }))}
                className="text-center w-full bg-transparent outline-none"
              />
            </div>
            <div className="px-3 py-1 border rounded-md text-gray-600 flex items-center gap-2 w-32">
              <CircleDollarSign />
              <input
                type="number"
                placeholder="Máximo"
                value={filters.precoMax}
                onChange={(e) => setFilters(prev => ({ ...prev, precoMax: e.target.value }))}
                className="text-center w-full bg-transparent outline-none"
              />
            </div>
          </div>

          <div className="relative">
            <div className="px-3 py-1 border rounded-md text-gray-600 flex items-center gap-2">
              <AccessibilityIcon />
              <input
                type="text"
                placeholder="Acessibilidades"
                value={filters.acessibilidade}
                onFocus={() => setOpenAcessibilidade(true)}
                onChange={(e) => setFilters(prev => ({ ...prev, acessibilidade: e.target.value }))}
                className="outline-none bg-transparent"
              />
            </div>
            {openAcessibilidade && filters.acessibilidade && (
              <div className="absolute mt-1 w-44 rounded-md border bg-white shadow-lg z-10">
                {opcoesAcessibilidade
                  .filter((op) => op.toLowerCase().includes(filters.acessibilidade.toLowerCase()))
                  .map((op) => (
                    <button
                      key={op}
                      onClick={() => { addSelecionado("acessibilidade", op); setOpenAcessibilidade(false) }}
                      className="block w-full text-left px-3 py-1 text-gray-600 hover:bg-gray-100"
                    >
                      {op}
                    </button>
                  ))}
              </div>
            )}
          </div>

          <div className="relative">
            <div className="px-3 py-1 border rounded-md text-gray-600 flex items-center gap-2 w-[260px]">
              <MapPinHouse />
              <input
                type="text"
                placeholder="Localização"
                value={filters.localizacao}
                onFocus={() => setOpenLocalizacao(true)}
                onChange={(e) => setFilters(prev => ({ ...prev, localizacao: e.target.value }))}
                className="outline-none flex-1 bg-transparent"
              />
            </div>
            {openLocalizacao && filters.localizacao && (
              <div className="absolute mt-1 w-44 rounded-md border bg-white shadow-lg z-10">
                {opcoesLocalizacao
                  .filter((op) => op.toLowerCase().includes(filters.localizacao.toLowerCase()))
                  .map((op) => (
                    <button
                      key={op}
                      onClick={() => { addSelecionado("localizacao", op); setOpenLocalizacao(false) }}
                      className="block w-full text-left px-3 py-1 text-gray-600 hover:bg-gray-100"
                    >
                      {op}
                    </button>
                  ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-between items-start border-t border-cinza-principal-200 pt-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-semibold">
              Resultados para “<span className="text-roxo-principal-500">{query}</span>”
            </h1>
            <h2 className="text-xs text-gray-500">
              {Number(events.length)} eventos encontrados
            </h2>

            <div className="flex gap-2 mt-2 flex-wrap">
              {selecionados.map(s => (
                <button
                  key={s.key}
                  onClick={() => removeSelecionado(s.key)}
                  className="px-2 py-1 text-sm rounded-full border bg-gray-50"
                >
                  {s.label} ✕
                </button>
              ))}
            </div>
          </div>

          <div className="relative flex flex-col gap-2">
            <h2 className="text-1xl text-gray-500 mb-1 flex items-center gap-2">Ordenar por <ListOrdered className='w-6 h-6' /></h2>
            <button
              onClick={() => setOpenOrdem(!openOrdem)}
              className="px-3 w-50 py-1 border rounded-md text-gray-600 flex items-center gap-2"
            >
              <span>{filters.ordem || "sem ordem"}</span>
            </button>
            {openOrdem && (
              <div className="absolute mt-17 w-50 rounded-md border bg-white shadow-lg z-10">
                {opcoesOrdem.map((opcao, idx) => (
                  <button
                    key={opcao.value || idx}
                    onClick={() => {
                      addSelecionado("ordem", opcao.value)
                      setOpenOrdem(false)
                    }}
                    className="block w-full text-center px-3 py-1 text-gray-600 hover:bg-gray-100"
                  >
                    {opcao.label}
                  </button>
                ))}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  )
}
