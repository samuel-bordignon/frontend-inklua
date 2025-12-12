'use client';

import React, { useState } from 'react';
import { User, Trash, Settings, Edit } from "lucide-react";
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { deleteData } from '@/services/genericas';
import { useAuthContext } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';

export default function ConfigCliente({ handleCancelEdit, toggleEdit }) {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const { setIdCliente } = useAuthContext();
  const router = useRouter();

  const excluirConta = async () => {
    const id_cliente = localStorage.getItem("id_cliente");
    if (!id_cliente) {
      alert("Erro ao localizar usuário.");
      return;
    }

    try {
      await deleteData("cliente", "id_cliente", id_cliente);
      localStorage.removeItem("id_cliente");
      setIdCliente(null);
      Touch.success("Conta excluída com sucesso.");
      router.push('/clientes');
    } catch (error) {
      console.error(error);
      alert("Erro ao excluir conta.");
    }
  }
  const handleCancel = () => {
    handleCancelEdit();
    setShowEditModal(false);
    setTimeout(() => {
      location.reload()
    }, 1)
  }
  const handleSaveChanges = async () => {
    setLoading(true);
    try {
      await toggleEdit();
      toast.success("Salvando as mudanças");
    } finally {
      setShowEditModal(false);
      setLoading(false);
      setTimeout(() => {
        location.reload()
      }, 1)
    }
  };

  return (
    <section className="bg-white rounded-lg border border-[#E4E6EC] p-6 flex flex-col gap-5">
      <h1 className="text-xl font-medium text-azul-principal-950 flex">
        Configurações avançadas <Settings className='w-10 h-7 ' />
      </h1>
      <h2 className="text-lg font-medium text-cinza-principal-300 pb-4 flex">
        Aqui você pode gerenciar preferências de segurança, Manuais Notificações e Exclusão de conta etc.
      </h2>

      <AnimatePresence>
        {showDeleteModal && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{
              type: 'spring',
              damping: 20,
              stiffness: 300,
              bounce: 0.25
            }}
            className="flex w-85 h-50 bg-white shadow-lg justify-center items-center rounded-2xl border border-red-500 mb-5"
          >
            <div className="rounded-lg text-center justify-center flex flex-col items-center p-4">
              <h3 className="text-lg font-semibold mb-4 text-red-600 text-center">Tem certeza que deseja excluir sua conta?</h3>
              <p className="mb-6 text-center text-sm text-cinza-principal-400">As ações abaixo são irreversíveis. Proceda com cuidado.</p>
              <div className="flex gap-4 w-full justify-center">
                <motion.button
                  className="px-4 py-2 rounded border-2 border-roxo-principal-600 text-roxo-principal-600 hover:bg-roxo-principal-600 hover:text-cinza-principal-100"
                  onClick={() => { setShowDeleteModal(false); toast.success("Cancelando exclusão da conta") }}
                  disabled={loading}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Não cancelar
                </motion.button>

                <motion.button
                  className="px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600"
                  onClick={() => { setShowDeleteModal(false); excluirConta() }}
                  disabled={loading}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Sim excluir
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal de Edição */}
      <AnimatePresence>
        {showEditModal && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{
              type: 'spring',
              damping: 20,
              stiffness: 300,
              bounce: 0.25
            }}
            className="flex w-85 h-35 bg-white shadow-lg justify-center items-center rounded-2xl border border-roxo-principal-600 mb-5"
          >
            <div className="rounded-lg text-center justify-center flex flex-col items-center p-4 w-full">
              <h3 className="text-lg font-semibold mb-4 text-roxo-principal-600 text-center">Pronto para fazer mudanças ?</h3>

              <div className="flex gap-4 w-full justify-center">
                <motion.button
                  className="px-4 py-2 rounded border-2 border-roxo-principal-600 text-roxo-principal-600 hover:bg-roxo-principal-600 hover:text-cinza-principal-100"
                  onClick={handleCancel}
                  disabled={loading}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Não cancelar
                </motion.button>
                <motion.button
                  className="px-4 py-2 rounded bg-roxo-principal-600 text-white hover:bg-laranja-principal-400"
                  onClick={handleSaveChanges}
                  disabled={loading}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Sim salvar
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Botões de Ação */}
      {!showDeleteModal && !showEditModal && (
        <div className="flex gap-5">
          <motion.div
            onClick={() => { setShowEditModal(true); toggleEdit(); toast.success("Entrando no modo de edição"); }}
            className="cursor-pointer flex items-center justify-center text-center gap-2 h-10 w-full bg-roxo-principal-600 text-white border-2 border-roxo-principal-600 rounded-lg hover:bg-white hover:text-roxo-principal-600"
            initial={{ opacity: 1 }}
            whileHover={{
              scale: 1.02,
              transition: { duration: 0.2 }
            }}
            whileTap={{ scale: 0.98 }}
            transition={{
              backgroundColor: { duration: 0.3 },
              color: { duration: 0.3 }
            }}
          >
            <button className='flex gap-2 justify-center items-center' >
              <p className='text-lg font-medium'>Editar</p>
              <Edit className='h-full' />
            </button>
          </motion.div>

          <motion.div
            onClick={() => { setShowDeleteModal(true); toast.success("Exclusão da conta em andamento"); }}
            className="cursor-pointer flex items-center justify-center text-center gap-2 h-10 w-full bg-red-500 text-white border-2 border-red-500 rounded-lg hover:bg-white hover:text-red-500"
            initial={{ opacity: 1 }}
            whileHover={{
              scale: 1.02,
              transition: { duration: 0.2 }
            }}
            whileTap={{ scale: 0.98 }}
            transition={{
              backgroundColor: { duration: 0.3 },
              color: { duration: 0.3 }
            }}
          >
            <p className='text-lg font-medium'>Excluir</p>
            <Trash className='h-full' />
          </motion.div>
        </div>
      )}
    </section>
  );
}