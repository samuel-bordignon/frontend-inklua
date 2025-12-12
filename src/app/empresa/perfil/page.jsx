"use client"

import { useState, useEffect } from "react"
import toast from "react-hot-toast"

import PerfilRouterEmpresa from "@/components/perfilRouter/PerfilRouterEmpresa"

import ProfileHeaderEMP from "@/components/perfilEmpresas/ProfileHeaderEMP"
import ProfileBannerEMP from "@/components/perfilEmpresas/ProfileBannerEMP"
import UserInfoFormEMP from "@/components/perfilEmpresas/UserInfoFormEMP"
import ConfigClienteEMP from "@/components/perfilEmpresas/configClienteEMP"

import { getLocalStorage } from "@/utils/storage"
import { useAuthContext } from "@/contexts/AuthContext"
import { updateData } from "@/services/genericas"

export default function Perfil() {
  const [editMode, setEditMode] = useState(false)
  const [profile, setProfile] = useState({})
  const [acessSelecionadas, setAcessSelecionadas] = useState([])
  const { idEmpresa } = useAuthContext()

  useEffect(() => {
    const buscaPerfil = async () => {
      const token = getLocalStorage("empresa_token") || null
      console.log("Token encontrado:", token);
      if (!token) {
        toast.error("Token não encontrado no localStorage");
        return;
      }
      try {
        const res = await fetch("http://localhost:3001/empresa/perfil", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        console.log(res)
        if (!res.ok) {
          const errText = await res.text();
          throw new Error(`Erro ${res.status}: ${errText}`);
        }
        const data = await res.json();
        setProfile(data);
      } catch (error) {
        console.error(error);
        toast.error(error.message);
      }
    };

    buscaPerfil();
  }, []);

  const toggleEdit = async () => {
    if (editMode) {
      try {
        const perfil = profile
        delete perfil.id_cliente
        await updateData('empresa', 'id_empresa', idEmpresa, profile)
        toast.success("Dados atualizados com sucesso!")
        setTimeout(() => {
          location.reload()
        }, 1)
      } catch (error) {
        toast.error("Erro ao atualizar perfil")
        console.error(error)
        toast.error(error.message)
      }
    }
    setEditMode(prev => !prev)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setProfile((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageChange = (e, type) => {
    const file = e.target.files[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setProfile((prev) => ({ ...prev, [type]: url }))
    }
  }
  const handleChange2 = (e) => {
    const { name, value } = e.target
    setProfile((prev) => ({
      ...prev,
      [name]: value
    }))
  }
  return (
    <div className="flex bg-purple-25 gap-5">
      <PerfilRouterEmpresa />
      <main className="flex-1 p-6 h-screen overflow-y-auto ">
        <div className="max-w-full">
          <ProfileHeaderEMP editMode={editMode} toggleEdit={toggleEdit} />

          <ProfileBannerEMP profile={profile} editMode={editMode} handleImageChange={handleImageChange} />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <UserInfoFormEMP profile={profile}
                editMode={editMode} handleChange={handleChange}
                handleChange2={handleChange2}
              />
            </div>
            <div className="space-y-6">
              <ConfigClienteEMP />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}