"use client"

import { User, Mail, Lock, Phone, Link } from "lucide-react"

export default function UserInfoFormEMP({ profile, editMode, handleChange, handleChange2 }) {

  function formatarTelefone(numero) {
    const raw = numero.replace(/\D/g, '').slice(0, 11)
    if (raw.length <= 10) {
      return raw.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3')
    }
    return raw.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3')
  }


  function formatarCNPJ(cnpj) {
    const raw = cnpj.replace(/\D/g, '').slice(0, 14)
    return raw
      .replace(/^(\d{2})(\d)/, "$1.$2")
      .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/\.(\d{3})(\d)/, ".$1/$2")
      .replace(/(\d{4})(\d)/, "$1-$2")
  }

  const handlePhoneChange = (e) => {
    const rawValue = e.target.value.replace(/\D/g, '').slice(0, 11) // Limite de 11 dígitos
    let formatted = ''

    if (rawValue.length <= 10) {
      formatted = rawValue.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3')
    } else {
      formatted = rawValue.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3')
    }

    handleChange2({
      target: {
        name: "telefone",
        value: formatted.trim()
      }
    })
  }

  const handleCnpjChange = (e) => {
    const rawValue = e.target.value.replace(/\D/g, '').slice(0, 14)
    const formatted = rawValue
      .replace(/^(\d{2})(\d)/, "$1.$2")
      .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/\.(\d{3})(\d)/, ".$1/$2")
      .replace(/(\d{4})(\d)/, "$1-$2")

    handleChange({
      target: {
        name: "cnpj",
        value: formatted
      }
    })
  }

  return (
    <section className="bg-white rounded-lg border border-cinza-principal-300 p-6 mb-6">
      <h2 className="text-xl font-semibold text-black mb-4">Informações de empresa</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="space-y-2">
          <label htmlFor="nome" className="flex items-center gap-2 font-medium">
            <User className="h-4 w-4" />
            Nome
          </label>
          <input
            id="nome"
            name="nome"
            value={profile?.nome || ''}
            disabled={!editMode}
            onChange={handleChange}
            placeholder="Digite seu nome"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="cnpj" className="flex items-center gap-2 font-medium">
            <Mail className="h-4 w-4" />
            CNPJ
          </label>
          <input
            id="cnpj"
            name="cnpj"
            type="text"
            value={
              profile?.cnpj && editMode === false
                ? formatarCNPJ(profile.cnpj)
                : profile?.cnpj || ''
            }
            disabled={!editMode}
            onChange={handleCnpjChange}
            placeholder="00.000.000/0000-00"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="flex items-center gap-2 font-medium">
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
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div className="space-y-2 mb-4">
          <label htmlFor="senha" className="flex items-center gap-2 font-medium">
            <Lock className="h-4 w-4" />
            Senha
          </label>
          <input
            id="senha"
            name="senha"
            type="password"
            value={profile?.senha || ''}
            disabled={!editMode}
            onChange={handleChange}
            placeholder="Digite sua senha"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>

        <div className="space-y-2 mb-4">
          <label htmlFor="telefone" className="flex items-center gap-2 font-medium">
            <Phone className="h-4 w-4" />
            Telefone
          </label>
          <input
            id="telefone"
            name="telefone"
            type="tel"
            value={
              profile?.telefone && !editMode
                ? formatarTelefone(profile.telefone)
                : profile?.telefone || ''
            }
            disabled={!editMode}
            onChange={handlePhoneChange}
            placeholder="(00) 00000-0000"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-roxo-principal-600"
          />

        </div>

      </div>

      <div className="space-y-2">
        <label htmlFor="sobre" className="font-medium">
          Sobre você
        </label>
        <textarea
          id="sobre"
          name="sobre"
          value={profile?.sobre || ''}
          disabled={!editMode}
          onChange={handleChange}
          placeholder="Conte um pouco sobre você"
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 min-h-24"
        />
      </div>
    </section>
  )
}
