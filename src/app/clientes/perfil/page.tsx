"use client"

import { useState, useEffect, useCallback } from "react"
import toast from "react-hot-toast"
import { User, Eye, Ear, Accessibility, MessageSquare, Brain, CircleX, Settings, Pencil, Save } from "lucide-react"
import ProfileBanner from "@/components/perfilClientes/ProfileBanner"
import AccessibilitiesByCategory from "@/components/perfilClientes/AccessibilitiesByCategory"
import DisabilitiesSection from "@/components/perfilClientes/DisabilitiesSection"
import SummarySection from "@/components/perfilClientes/SummarySection"
import UserInfoForm from "@/components/perfilClientes/UserInfoForm"
import ConfigCliente from "@/components/perfilClientes/ConfigCliente"
import { deleteAcessibilidade } from "@/services/clientes"
import Navbar from "@/components/nav/Navbar"
import { createData, getData, updateData } from "@/services/genericas"
import { useAuthContext } from "@/contexts/AuthContext"

const deficiencias = [
  { id: "fisica", label: "Física", icon: Accessibility },
  { id: "auditiva", label: "Auditiva", icon: Ear },
  { id: "visual", label: "Visual", icon: Eye },
  { id: "comunicativa", label: "Comunicativa", icon: MessageSquare },
  { id: "cognitiva", label: "Cognitiva", icon: Brain },
  { id: "outra", label: "Outra", icon: User },
  { id: "nao_comentar", label: "Prefiro Não Comentar", icon: MessageSquare },
  { id: "nao_possuo", label: "Não Possuo", icon: CircleX },
]

export default function Perfil() {
  const [editMode, setEditMode] = useState(false)
  const { user } = useAuthContext()
  const [activeTab, setActiveTab] = useState("info") // "info", "acessibilidade", "config"
  const [profile, setProfile] = useState(null)
  const [originalAccessRegistrations, setOriginalAccessRegistrations] = useState([])

  useEffect(() => {
    const buscaPerfil = async () => {
      if (!user?.client_profile) return

      try {
        // Buscar lista completa de acessibilidades disponíveis
        const acessDB = await getData('accessibility_accessibility_type')

        // Criar Set com IDs das acessibilidades já registradas pelo usuário
        const registradas = user.client_profile.access_registration || []
        const idsRegistrados = new Set(registradas.map(r => r.accessibility.id))

        // Guardar registros originais para calcular diferenças depois
        setOriginalAccessRegistrations(registradas)

        // Mesclar lista completa com as registradas (marcar como ativa)
        const merged = acessDB.map(item => {
          const registro = registradas.find(r => r.accessibility.id === item.id)
          return {
            ...item,
            id_registro: registro?.id || null,
            ativa: idsRegistrados.has(item.id),
          }
        })

        // Montar profile a partir de user.client_profile
        setProfile({
          id: user.client_profile.id,
          first_name: user.first_name,
          email: user.email,
          telefone: user.client_profile.telefone,
          imagem: user.client_profile.imagem,
          banner: user.client_profile.banner,
          biografia: user.client_profile.biografia,
          inklua_coins: user.client_profile.inklua_coins,
          tipo_deficiencia: user.client_profile.disability_type,
          acessibilidades: merged,
        })

      } catch (error) {
        console.error(error)
        toast.error(error?.message || "Erro ao carregar perfil")
      }
    }

    buscaPerfil()
  }, [user])

  const toggleEdit = async () => {
    if (editMode) {
      if (!profile || !user?.client_profile) return

      try {
        const clientId = user.client_profile.id

        // Atualizar deficiências
        await updateData('tipo_deficiencia', 'fk_id_cliente', clientId, profile.tipo_deficiencia)

        // Calcular diferenças nas acessibilidades
        const { paraCriar, paraApagar } = calcularDiferencas(
          originalAccessRegistrations,
          profile.acessibilidades.filter(a => a.ativa)
        )

        // Atualizar acessibilidades
        await updateAcessibilidades(paraCriar, paraApagar)

        // Atualizar dados do perfil (sem acessibilidades e deficiências)
        const perfil = {
          telefone: profile.telefone,
          biografia: profile.biografia,
          imagem: profile.imagem,
          banner: profile.banner,
        }
        await updateData('cliente', 'id_cliente', clientId, perfil)

        toast.success("Dados atualizados com sucesso!")
        setTimeout(() => {
          location.reload()
        }, 1500)
      } catch (error) {
        console.error(error)
        toast.error("Erro ao atualizar perfil")
      }
    }
    setEditMode(prev => !prev)
  }


  const handleCancelEdit = () => {
    setEditMode(false);
    toast.success("Modo de edição cancelado");
  }
  const updateAcessibilidades = useCallback(async (paraCriar, paraApagar) => {
    if (!user?.client_profile) return

    console.log('paraApagar no update:', paraApagar)
    console.log('paraCriar no update:', paraCriar)
    try {
      const clientId = user.client_profile.id

      // Apagar acessibilidades (usar o id do registro)
      const deletePromises = paraApagar.map(item =>
        deleteAcessibilidade(item.id)
      )
      await Promise.all(deletePromises)

      // Criar novas acessibilidades (usar accessibility.id)
      const createPromises = paraCriar.map(item =>
        createData('acessibilidade_registro', {
          fk_id_cliente: clientId,
          fk_id_tipo_acessibilidade: item.id_tipo_acessibilidade
        })
      )
      await Promise.all(createPromises)

    } catch (error) {
      console.error(error)
      throw error
    }
  }, [user])


  function calcularDiferencas(original, atualizado) {
    // original: array de access_registration (com .accessibility.id)
    // atualizado: array de acessibilidades (com .id_tipo_acessibilidade)
    const originalIds = new Set(original.map((item) => item.accessibility.id))
    const atualizadoIds = new Set(atualizado.map((item) => item.id_tipo_acessibilidade))

    const paraCriar = atualizado.filter((item) => !originalIds.has(item.id_tipo_acessibilidade))
    const paraApagar = original.filter((item) => !atualizadoIds.has(item.accessibility.id))

    console.log('para apagar na função:', paraApagar)
    return { paraCriar, paraApagar }
  }


  const toggleAcessibilidade = (item) => {
    setProfile(prev => ({
      ...prev,
      acessibilidades: prev.acessibilidades.map(a =>
        a.id_tipo_acessibilidade === item.id_tipo_acessibilidade
          ? { ...a, ativa: !a.ativa }
          : a
      )
    }))
  }
  const toggleDeficiencia = def => {
    setProfile(prev => ({
      ...prev,
      tipo_deficiencia: {
        ...prev.tipo_deficiencia,
        [def]: !prev.tipo_deficiencia?.[def]
      }
    }))
  }
  const handleImageChange = (e, type) => {
    const file = e.target.files[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setProfile((prev) => ({ ...prev, [type]: url }))
    }
  }
  const handleChange = (e) => {
    const { name, value } = e.target
    setProfile((prev) => ({
      ...prev,
      [name]: value
    }))
  }
  if (!profile) {
    return (
      <div className="flex flex-col min-h-screen">
        <header className="sticky top-0 z-10">
          <Navbar />
        </header>
        <main className="px-10 py-10 flex-1 flex items-center justify-center">
          <p className="text-lg text-gray-500">Carregando perfil...</p>
        </main>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar fixa */}
      <header className="sticky top-0 z-10">
        <Navbar />
      </header>

      <main className="px-10 py-10 flex-1">
        <div className="bg-white rounded-lg border border-[#E4E6EC] p-6">
          <div className="space-y-6 px-2">

            {/* Banner + Resumo */}
            <section className="sticky top-24 rounded-2xl shadow-md transition-all">
              <div className="mt-6 p-4 bg-white border border-cinza-principal-200 rounded-lg">
                <div className="flex gap-4">

                  {/* Banner */}
                  <div className="w-3/4">
                    <ProfileBanner
                      profile={profile}
                      editMode={editMode}
                      handleImageChange={handleImageChange}
                    />
                  </div>

                  {/* Resumo */}
                  <div className="w-1/4 flex flex-col justify-center">
                    <SummarySection
                      deficSelecionadas={profile.tipo_deficiencia || {}}
                      acessibilidades={profile.acessibilidades?.filter(a => a.ativa) || []}
                    />
                  </div>
                </div>

                {/* Abas */}
                <div className="grid grid-cols-3 gap-3 bg-white border border-cinza-principal-200 rounded-lg py-4 px-4 mt-4">
                  {[
                    { id: "info", label: "Informações pessoais de usuário", icon: User },
                    { id: "aces", label: "Acessibilidades e deficiências", icon: Accessibility },
                    { id: "config", label: "Configurações", icon: Settings },
                  ].map(({ id, label, icon: Icon }) => (
                    <button
                      key={id}
                      onClick={() => setActiveTab(id)}
                      className={`flex items-center justify-center gap-2 py-2 rounded-lg text-sm font-medium transition ${activeTab === id
                        ? "bg-roxo-principal-600 text-white shadow"
                        : "text-roxo-principal-600 border border-roxo-principal-600 shadow"
                        }`}
                    >
                      <Icon size={18} strokeWidth={2} />
                      {label}
                    </button>
                  ))}
                </div>

                {/* Conteúdo das Abas */}
                <div className="mt-4">
                  {activeTab === "info" && (
                    <>
                      <UserInfoForm
                        profile={profile}
                        editMode={editMode}
                        handleChange={handleChange}
                      />
                      <button
                        onClick={toggleEdit}
                        className="
    mt-4 w-50 h-11 px-4
    flex items-center justify-center gap-2
    rounded-xl font-medium text-white
    bg-gradient-to-r from-roxo-principal-600 to-roxo-principal-700
    hover:from-roxo-principal-700 hover:to-roxo-principal-800
    shadow-md hover:shadow-lg
    transition-all duration-300
  "
                      >
                        {editMode ? (
                          <>
                            <Save size={18} strokeWidth={2} /> Salvar alterações
                          </>
                        ) : (
                          <>
                            <Pencil size={18} strokeWidth={2} /> Editar perfil
                          </>
                        )}
                      </button>
                    </>
                  )}

                  {activeTab === "aces" && (
                    <div className="flex justify-center items-start gap-4">
                      <AccessibilitiesByCategory
                        acessibilidades={profile.acessibilidades || []}
                        editMode={editMode}
                        toggleAcessibilidade={toggleAcessibilidade}
                      />

                      <DisabilitiesSection
                        deficiencias={deficiencias}
                        deficSelecionadas={profile.tipo_deficiencia || {}}
                        editMode={editMode}
                        toggleDeficiencia={toggleDeficiencia}
                        outraDetalhe={profile.tipo_deficiencia?.outra_texto || ""}
                        setOutraDetalhe={(value) =>
                          setProfile(prev => ({
                            ...prev,
                            tipo_deficiencia: {
                              ...prev.tipo_deficiencia,
                              outra_texto: value,
                            },
                          }))
                        }
                      />

                      <button
                        onClick={toggleEdit}
                        className="
    mt-4 w-50 h-11 px-4
    flex items-center justify-center gap-2
    rounded-xl font-medium text-white
    bg-gradient-to-r from-roxo-principal-600 to-roxo-principal-700
    hover:from-roxo-principal-700 hover:to-roxo-principal-800
    shadow-md hover:shadow-lg
    transition-all duration-300
  "
                      >
                        {editMode ? (
                          <>
                            <Save size={18} strokeWidth={2} /> Salvar alterações
                          </>
                        ) : (
                          <>
                            <Pencil size={18} strokeWidth={2} /> Editar perfil
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  {activeTab === "config" && (
                    <div className="bg-white p-4 rounded-lg shadow h-auto">
                      <ConfigCliente
                        handleCancelEdit={handleCancelEdit}
                        toggleEdit={toggleEdit}
                      />
                    </div>
                  )}
                </div>
              </div>
            </section>

          </div>
        </div>
      </main>
    </div>
  )
}
