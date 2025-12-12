"use client"
import { useState } from "react"

export default function DisabilitiesSection({ deficiencias = [], deficSelecionadas, editMode, toggleDeficiencia, outraDetalhe, setOutraDetalhe }) {
  console.log(deficiencias)
  console.log(deficSelecionadas)
  const isOutra = deficSelecionadas.outra
  console.log(isOutra)


  return (
    <section className="bg-white rounded-lg border border-[#E4E6EC] p-6 mb-6">
      <header className="mb-4">
        <h2 className="text-xl font-medium text-azul-principal-950">Minhas deficiência</h2>
        <p className="text-sm text-roxo-principal-600">Selecione suas necessidades específicas</p>
      </header>

      <div className="space-y-3">
        {deficiencias.map((deficiencia) => {
          const IconComponent = deficiencia.icon
          const isSelected = deficSelecionadas[deficiencia.id] || false

          return (
            <div
              key={deficiencia.id}
              className={`flex flex-col space-y-1 p-3 rounded-lg border transition-colors 
                ${editMode && "cursor-pointer"}
                ${isSelected
                  ? "bg-roxo-principal-50 border-roxo-principal-500 text-roxo-principal-600"
                  : "bg-white border-gray-200 hover:bg-gray-50"}`}
              onClick={() => editMode && toggleDeficiencia(deficiencia.id)}
            >
              <div className="flex items-center space-x-3">
                <input
                  id={`DEFICIENCIA-${deficiencia.id}`}
                  type="checkbox"
                  checked={isSelected}
                  disabled={!editMode}
                  onChange={() => toggleDeficiencia(deficiencia.id)}
                  className="h-4 w-4 accent-roxo-principal-500 text-roxo-principal-500 focus:ring-roxo-principal-600 rounded"
                />
                <IconComponent className={`h-4 w-4 ${isSelected ? "text-roxo-principal-600" : "text-gray-500"}`} />
                <span className={`text-base ${isSelected ? "font-medium" : ""}`}>{deficiencia.label}</span>
              </div>
              {/* Input aparece abaixo da opção "Outra" marcada */}
              {isOutra && isSelected && deficiencia.id === 'outra' && (
                <input
                  type="text"
                  className="mt-2 border rounded p-2"
                  placeholder="Descreva sua necessidade"
                  value={outraDetalhe}
                  disabled={!editMode}
                  onChange={e => setOutraDetalhe(e.target.value)}
                  onClick={e => e.stopPropagation()}
                />
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
