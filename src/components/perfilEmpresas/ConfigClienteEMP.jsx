'use client';

import React from 'react'
import { useRouter } from 'next/navigation';
import { deleteData } from '@/services/genericas';
import { User, Trash } from "lucide-react"


export default function ConfigClienteEMP() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("id_empresa");
    localStorage.removeItem("empresa_token");
    router.push('/empresa');
  };

  const handleDeleteAccount = async () => {
    const confirmDelete = confirm("Tem certeza que deseja excluir sua conta? Isso não poderá ser desfeito.");
    if (!confirmDelete) return;

    const id_empresa = localStorage.getItem("id_empresa");
    if (!id_empresa) {
      alert("Erro ao localizar usuário.");
      return;
    }

    try {
      await deleteData("empresa", "id_empresa", id_empresa);
      localStorage.removeItem("id_empresa");
      localStorage.removeItem("empresa_token");
      alert("Conta excluída com sucesso.");
      router.push('/empresa');
    } catch (error) {
      console.error(error);
      alert("Erro ao excluir conta.");
    }
  };
  return (
    <section className="bg-white rounded-lg border border-cinza-principal-300 p-6">
      <h2 className="text-xl font-semibold text-black mb-4 border-cinza-principal-300 border-b-2">Configurações avançadas</h2>
      <div className="flex gap-5">
        <div onClick={handleDeleteAccount} className="flex items-center justify-center gap-3 h-10 w-full bg-red-500 text-white border-2 rounded-lg hover:bg-red-50 hover:text-red-600 transition-all duration-700">
          {/* <img src="/icons/perfilCliente/excluirPerfil.svg" /> */}
          <Trash className='h-full' />
          <p className='text-lg font-medium'>Excluir conta</p>
        </div>
        <div onClick={handleLogout} className="flex items-center justify-center gap-3 h-10 w-full border-roxo-principal-600 text-roxo-principal-600 border-2 rounded-lg hover:bg-roxo-principal-600 hover:text-white transition-all duration-700">
          <User className="h-full" />
          <p className='text-lg font-medium'>Sair da conta</p>
        </div>
      </div>
    </section>
  )
}

