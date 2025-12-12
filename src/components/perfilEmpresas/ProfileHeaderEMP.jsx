"use client"

import { Edit3 } from "lucide-react"

export default function ProfileHeaderEMP({ editMode, toggleEdit }) {
  return (
    <header className="flex items-center justify-between mb-6">
      <h1 className="text-3xl font-bold text-black">Perfil Empresarial</h1>
      <button
        onClick={toggleEdit}
        className="flex items-center gap-2 bg-roxo-principal-600 hover:bg-roxo-principal-500 text-white px-4 py-2 rounded-md transition-colors"
      >
        <Edit3 className="h-4 w-4" />
        {editMode ? "Salvar" : "Editar"}
      </button>
    </header>
  )
}
