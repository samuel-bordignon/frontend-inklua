"use client"

import { useAccessibilityContext } from "@/contexts/AccessibilityContext"
import { getComentarios } from "@/services/clientes"
import { separaIniciais } from "@/utils/auth"
import { useState, useEffect } from "react"

export default function ComentariosEvento({ fk_evento_id_evento }) {
  const { highContrastDark, highContrastLight } = useAccessibilityContext()
  const highContrastClass = highContrastDark ? 'bg-black text-white border-white' : highContrastLight ? 'border-azul-principal-950' : 'bg-white border-[#E4E6EC] text-[#71717A]';

  // Estado para controlar qual menu dropdown está aberto
  const [menuAbertoId, setMenuAbertoId] = useState(null)

  // Estado para armazenar os comentários
  const [comentarios, setComentarios] = useState([])


  const getComent = async () => {
    try {
      const response = await getComentarios(fk_evento_id_evento)
      console.log("Comentários recebidos:", response)
      setComentarios(response)
    } catch (error) {

    }
  }

  // Função para excluir um comentário
  const excluirComentario = (id) => {
    setComentarios(comentarios.filter((c) => c.id !== id))
  }

  // Função para verificar se o usuário pode excluir um comentário
  const podeExcluirComentario = (comentarioUserId) => {
  }

  // Função para alternar o menu dropdown
  const toggleMenu = (id) => {
    if (menuAbertoId === id) {
      setMenuAbertoId(null)
    } else {
      setMenuAbertoId(id)
    }
  }

  // Cores aleatórias para avatares
  const coresAvatar = [
    "bg-gradient-to-br from-orange-200 to-orange-400",
    "bg-gradient-to-br from-blue-200 to-blue-400",
    "bg-gradient-to-br from-green-200 to-green-400",
    "bg-gradient-to-br from-yellow-200 to-yellow-400",
    "bg-gradient-to-br from-red-200 to-red-400",
    "bg-gradient-to-br from-pink-200 to-pink-400",
  ]
  useEffect(() => {
    getComent()
    
  }, [])
  return (
    <div className={`${highContrastClass} w-full border-2 rounded-lg`}>
      <div className="rounded-lg p-6">
        {/* Cabeçalho */}
        <div className="flex items-center mb-6">
          <h1 aria-hidden='true' className={`${highContrastDark ? 'text-white' : highContrastLight ? '' : 'text-azul-principal-950'} text-lg font-medium`}>Avaliações do evento</h1>
          <h1 className='sr-only'>{comentarios.length} avaliações do evento</h1>
          <div aria-hidden='true' className="ml-2 bg-roxo-principal-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm">
            {comentarios.length}
          </div>
        </div>

        {/* Comentários */}
        <div className="space-y-12">
          {comentarios.map((comentario, index) => (
            <div className="relative" key={index}>
              <div className="flex">
                <div className="mr-4 flex-shrink-0">
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-roxo-principal-100">
                    <div
                      className={`w-full h-full ${coresAvatar[index % coresAvatar.length]} flex items-center justify-center text-white font-bold text-lg`}
                    >
                      {comentario.cliente.imagem ? 
                      (<img src={comentario.cliente.imagem} alt="" />) 
                      : 
                      (<p className="text-center">{separaIniciais(comentario.cliente.nome)}</p>)}
                    </div>
                  </div>
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <div className="flex justify-between">
                    <h3 className="font-bold text-gray-800">{comentario.cliente?.nome || "Autor desconhecido"}</h3>
                    {podeExcluirComentario(comentario.cliente?.id_cliente) && (
                      <button
                        className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100"
                        onClick={() => toggleMenu(comentario.id_comentario)}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-6 w-6"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                          />
                        </svg>
                      </button>
                    )}
                  </div>
                  <p className="text-gray-600 mt-1 break-words whitespace-normal overflow-hidden">
                    {comentario.comentario_geral}
                  </p>
                </div>
              </div>

              {/* Menu dropdown */}
              {menuAbertoId === comentario.id_comentario && podeExcluirComentario(comentario.cliente.id_cliente) && (
                <div className="absolute right-10 top-0 mb-2 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-10">
                  <div className="py-1">
                    <button
                      className="flex items-center px-4 py-2 text-sm text-red-500 hover:bg-gray-100 w-full text-left"
                      onClick={() => excluirComentario(comentario.id_comentario)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 mr-2"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                      Excluir
                    </button>
                    <button className="flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 w-full text-left">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5 mr-2"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                        />
                      </svg>
                      Reportar
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Mensagem quando não há comentários */}
        {comentarios.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <p>Nenhum comentário ainda. Seja o primeiro a comentar!</p>
          </div>
        )}
      </div>
    </div>
  )
}