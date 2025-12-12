"use client"
import { Eye, Ear, Accessibility, MessageSquare, Brain } from "lucide-react"

export default function AccessibilitiesByCategory({ acessibilidades, editMode, toggleAcessibilidade }) {
  // agrupa em array por categoria
  function agruparPorCategoria(arr) {
    const grupos = []
    arr.forEach(item => {
      const existe = grupos.find(g => g.categoria === item.categoria)
      if (existe) {
        existe.itens.push(item)
      } else if (item.categoria) {
        grupos.push({ categoria: item.categoria, itens: [item] })
      }
    })
    return grupos
  }

  const porCategoria = agruparPorCategoria(acessibilidades)

  const assetsAcess = {
    AUDITIVA: {
      nome: "Auditiva",
      icon: Ear,
      class: "bg-blue-50 border-blue-100 text-blue-800",
      corIcon: "text-blue-600",
    },
    VISUAL: {
      nome: "Visual",
      icon: Eye,
      class: "bg-green-50 border-green-200 text-green-800",
      corIcon: "text-green-600",
    },
    FISICA: {
      nome: "Física",
      icon: Accessibility,
      class: "bg-red-50 border-red-200 text-red-800",
      corIcon: "text-red-600",
    },
    COMUNICATIVA: {
      nome: "Comunicativa",
      icon: MessageSquare,
      class: "bg-purple-50 border-purple-200 text-purple-800",
      corIcon: "text-purple-600",
    },
    COGNITIVA: {
      nome: "Cognitiva",
      icon: Brain,
      class: "bg-orange-50 border-orange-200 text-orange-800",
      corIcon: "text-orange-800",
    },
  }


  return (
    <section className="bg-white rounded-lg border border-[#E4E6EC] p-6 mb-6">
      <header className="mb-4">
        <h2 className="text-xl font-medium text-azul-principal-950">Acessibilidades</h2>
        <p className="text-sm text-roxo-principal-600">Selecione as acessibilidades desejadas</p>
      </header>

      <div className="space-y-6">
        {porCategoria.map(({ categoria, itens }) => {
          // dados visuais, ajuste conforme seu mapa de cores
          const dados = assetsAcess[categoria]
          const Icon = dados.icon
          const selecionados = itens.filter(i => i.ativa)

          return (
            <article key={categoria} className="space-y-3">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${dados.class}`}><Icon className={`h-5 w-5 ${dados.corIcon}`} /></div>
                <div>
                  <h3 className="font-semibold text-gray-900">{dados.nome}</h3>
                  <p className="text-sm text-gray-600">{selecionados.length} de {itens.length} selecionados</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 ml-14">
                {itens.map(item => (
                  <div
                    key={item.id}
                    className={`flex items-center space-x-2 p-2 rounded-md border transition-colors ${editMode && !item.ativa && 'cursor-pointer hover:bg-gray-50'} ${item.ativa ? `${dados.class} border-current` : 'bg-white border-gray-200'}`}
                    onClick={() => editMode && toggleAcessibilidade(item)}
                  >
                    <input
                      id={`acess-${item.categoria}`}
                      type="checkbox"
                      checked={item.ativa}
                      disabled={!editMode}
                    />
                    <span className={`text-base ${item.ativa ? 'font-medium' : ''}`}>{item.nome}</span>
                  </div>
                ))}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
