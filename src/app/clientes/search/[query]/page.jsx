"use client"

import { useEffect, useState } from "react"
import { searchEvents } from "@/services/eventos"
import { use } from "react"
import Navbar from "@/components/nav/Navbar"
import Search404 from "@/components/nav/Search404"
import SearchFilters from "@/components/nav/SearchFilters"
import RootEventCard from "@/components/events/eventCard/RootEventCard"

export default function Page({ params }) {
  const { query } = use(params) || { query: "" }

  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({
    data: "",
    categoria: "",
    precoMin: "",
    precoMax: "",
    acessibilidade: "",
    localizacao: "",
    ordem: ""
  })

  const opcoesOrdem = [
    { label: "Nome (A–Z)", value: "nome_asc" },
    { label: "Nome (Z–A)", value: "nome_desc" },
    { label: "Mais recentes", value: "recente" },
    { label: "Mais antigos", value: "antigo" },
    { label: "Preço (maior primeiro)", value: "preco_desc" },
    { label: "Preço (menor primeiro)", value: "preco_asc" }
  ]

  const filterLocally = (list, flt) => {
    return list
      .filter(ev => {
        if (
          flt.categoria &&
          (!ev.categoria || !ev.categoria.toLowerCase().includes(flt.categoria.toLowerCase()))
        )
          return false

        if (
          flt.localizacao &&
          (!ev.local || !ev.local.toLowerCase().includes(flt.localizacao.toLowerCase()))
        )
          return false

        const preco = Number(ev.preco ?? ev.valor ?? 0)
        if (flt.precoMin && preco < Number(flt.precoMin)) return false
        if (flt.precoMax && preco > Number(flt.precoMax)) return false

        if (flt.acessibilidade) {
          const accField = ev.acessibilidades ?? ev.acessibilidade ?? ""
          const accText = Array.isArray(accField)
            ? accField.join(" ").toLowerCase()
            : String(accField).toLowerCase()
          if (!accText.includes(flt.acessibilidade.toLowerCase())) return false
        }

        return true
      })
      .sort((a, b) => {
        switch (filters.ordem) {
          case "nome_asc":
            return (a.nome || "").localeCompare(b.nome || "")
          case "nome_desc":
            return (b.nome || "").localeCompare(a.nome || "")
          case "preco_desc":
            return (Number(b.preco ?? b.valor ?? 0) - Number(a.preco ?? a.valor ?? 0))
          case "preco_asc":
            return (Number(a.preco ?? a.valor ?? 0) - Number(b.preco ?? b.valor ?? 0))
          case "recente":
            return new Date(b.data) - new Date(a.data)
          case "antigo":
            return new Date(a.data) - new Date(b.data)
          default:
            return 0
        }
      })
  }

  useEffect(() => {
    let mounted = true
    async function load() {
      setLoading(true)
      try {
        const result = await searchEvents(query, filters)
        if (!mounted) return
        const finalList = Array.isArray(result) ? filterLocally(result, filters) : []
        setEvents(finalList)
      } catch (err) {
        try {
          const fallback = await searchEvents(query)
          if (!mounted) return
          setEvents(filterLocally(fallback, filters))
        } catch (e) {
          console.error("Erro ao buscar eventos:", e)
          setEvents([])
        }
      } finally {
        if (mounted) setLoading(false)
      }
    }

    load()
    return () => {
      mounted = false
    }
  }, [query, filters])

  return (
    <div className="flex flex-col min-h-screen bg-[#F9FAFB]">
      <Navbar />
      <SearchFilters
        query={query}
        events={events}
        filters={filters}
        setFilters={setFilters}
        opcoesOrdem={opcoesOrdem} 
      />

      <main className="p-6 w-full">
        {loading ? (
          <div className="text-center text-2xl text-roxo-principal-600 py-20">
            Carregando eventos...
          </div>
        ) : events.length > 0 ? (
          <div>
            <h1 className="text-3xl font-bold text-center mb-6">
              Resultados para:{" "}
              <span className="text-roxo-principal-500">{query}</span>
            </h1>
            <div className="grid grid-cols-4 gap-6">
              {events.map((event) => (
                <RootEventCard
                  data={event}
                  key={event.id_evento ?? event.id ?? event._id}
                />
              ))}
            </div>
          </div>
        ) : (
          <Search404 query={query} />
        )}
      </main>
    </div>
  )
}