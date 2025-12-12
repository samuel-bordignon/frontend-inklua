export default function SummarySection({ deficSelecionadas, acessibilidades }) {
  return (
    <section className="bg-white rounded-lg border border-[#E4E6EC] p-6">
      <h2 className="text-xl font-medium text-azul-principal-950 mb-8 pb-4 border-[#E4E6EC] border-b-2">Resumo</h2>

      <div className="space-y-3">
        <div>
          <p className="text-sm font-medium text-gray-700">Deficiências:</p>
          <p className="text-sm text-roxo-principal-600">
            {Object.values(deficSelecionadas).filter((o) => o === true).length} selecionadas
          </p>
        </div>
        <div>
          <p className="text-sm font-medium text-gray-700">Acessibilidades:</p>
          <p className="text-sm text-roxo-principal-600">{acessibilidades.length} selecionadas
          </p>
        </div>
      </div>
    </section>
  )
}
