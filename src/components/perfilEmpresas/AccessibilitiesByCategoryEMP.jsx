"use client"

export default function AccessibilitiesByCategoryEMP({
  acessibilidadesPorCategoria,
  acessibilidadesArray,
  editMode,
  toggleAcessibilidade,
}) {
  return (
    <section className="bg-white rounded-lg border border-cinza-principal-300 p-6 mb-6">
      <header className="mb-4">
        <h2 className="text-xl font-semibold text-black">Acessibilidade que a empresa disponibilizar nos seus eventos</h2>
        <p className="text-sm text-roxo-principal-600">Selecione as acessibilidades que você disponibilizar nos seus eventos</p>
      </header>

      <div className="space-y-6">
        {Object.entries(acessibilidadesPorCategoria).map(([categoria, dados]) => {
          const IconComponent = dados.icon
          const itensSelecionados = dados.itens.filter((item) => acessibilidadesArray.includes(item))

          return (
            <article key={categoria} className="space-y-3">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${dados.cor}`}>
                  <IconComponent className={`h-5 w-5 ${dados.corIcon}`} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{dados.nome}</h3>
                  <p className="text-sm text-gray-600">
                    {itensSelecionados.length} de {dados.itens.length} selecionados
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 ml-14">
                {dados.itens.map((item) => {
                  const isSelected = acessibilidadesArray.includes(item)
                  return (
                    <div
                      key={item}
                      className={`flex items-center space-x-2 p-2 rounded-md border transition-colors ${editMode ? "cursor-pointer" : ""
                        } ${isSelected ? `${dados.cor} border-current` : "bg-white border-gray-200 hover:bg-gray-50"}`}
                      onClick={() => editMode && toggleAcessibilidade(item)}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected}
                        disabled={!editMode}
                        onChange={() => toggleAcessibilidade(item)}
                        className="h-4 w-4 bg-roxo-principal-50 border-roxo-principal-500 text-roxo-principal-600 rounded"
                      />
                      <span className={`text-sm ${isSelected ? "font-medium" : ""}`}>{item}</span>
                    </div>
                  )
                })}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
