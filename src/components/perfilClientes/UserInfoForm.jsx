"use client"

import { User, Mail, Lock, Phone } from "lucide-react"

export default function UserInfoForm({ profile, editMode, handleChange }) {

  const handlePhoneChange = (e) => {
    const rawValue = e.target.value.replace(/\D/g, '').slice(0, 11)
    let formatted = ''

    if (rawValue.length <= 10) {
      formatted = rawValue.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3')
    } else {
      formatted = rawValue.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3')
    }

    handleChange({
      target: {
        name: "telefone",
        value: formatted.trim()
      }
    })
  }

  return (
    <section className="bg-white rounded-lg border border-[#E4E6EC] p-6 mb-6">
      <h2 className="text-xl font-medium text-azul-principal-950 mb-4">Informações de Usuário</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="space-y-2">
          <label htmlFor="nome" className={`flex items-center gap-2 font-medium ${editMode ? 'text-black' : 'text-[#717582]'}`}>
            <User className="h-4 w-4" />
            Nome
          </label>
          <input
            id="nome"
            name="nome"
            value={profile?.first_name || ''}
            disabled={!editMode}
            onChange={handleChange}
            placeholder="Digite seu nome"
            className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-roxo-principal-600 ${editMode ? 'text-black' : 'text-[#717582]'}`}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className={`flex items-center gap-2 font-medium ${editMode ? 'text-black' : 'text-[#717582]'}`}>
            <Mail className="h-4 w-4" />
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={profile?.email || ''}
            disabled={!editMode}
            onChange={handleChange}
            placeholder="Digite seu email"
            className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-roxo-principal-600 ${editMode ? 'text-black' : 'text-[#717582]'}`}
          />
        </div>

        <div className="space-y-2 mb-4">
          <label htmlFor="senha" className={`flex items-center gap-2 font-medium ${editMode ? 'text-black' : 'text-[#717582]'}`}>
            <Lock className="h-4 w-4" />
            Senha
          </label>
          <input
            id="senha"
            name="senha"
            type="password"
            value={profile?.password || 'llllllll'}
            disabled={!editMode}
            onChange={handleChange}
            placeholder="Digite sua senha"
            className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-roxo-principal-600 ${editMode ? 'text-black' : 'text-[#717582]'}`}
          />
        </div>

        <div className="space-y-2 mb-4">
          <label htmlFor="telefone" className={`flex items-center gap-2 font-medium ${editMode ? 'text-black' : 'text-[#717582]'}`}>
            <Phone className="h-4 w-4" />
            Telefone
          </label>
          <input
            id="telefone"
            name="telefone"
            type="tel"
            value={profile?.telefone || "(48) 988288828"}
            disabled={!editMode}
            onChange={handlePhoneChange}
            placeholder="(00) 00000-0000"
            className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-roxo-principal-600 ${editMode ? 'text-black' : 'text-[#717582]'}`}
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="biografia" className="font-medium mb-4 text-[#717582]">
          Sobre você
        </label>
        <textarea
          id="biografia"
          name="biografia"
          value={profile?.biografia || ''}
          disabled={!editMode}
          onChange={handleChange}
          placeholder="Conte um pouco sobre você"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-roxo-principal-600 min-h-24 text-[#717582]"
        />
      </div>
    </section>
  )
}
