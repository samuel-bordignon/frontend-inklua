'use client'

import { useState } from "react";

function InformacoesBasicas() {
        const [localizacao, setLocalizacao] = useState("presencial");
    
  return (
    <form className="grid grid-cols-2 gap-6">

                    {/* Nome e Categoria */}
                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Evento</label>
                        <input type="text" className="w-full border border-gray-300 rounded-lg p-2" placeholder="Digite o nome do evento" />
                    </div>
                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
                        <select className="w-full border border-gray-300 rounded-lg p-2">
                            <option>Selecionar</option>
                        </select>
                    </div>

                    {/* Período do Evento */}
                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Início</label>
                        <input type="date" className="w-full border border-gray-300 rounded-lg p-2" />
                    </div>
                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Término</label>
                        <input type="date" className="w-full border border-gray-300 rounded-lg p-2" />
                    </div>

                    {/* Sobre o evento */}
                    <div className="col-span-1">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Sobre o evento</label>
                        <textarea className="w-full border border-gray-300 rounded-lg p-2 h-28" placeholder="Fale sobre seu evento..."></textarea>
                    </div>

                    {/* Imagem do banner */}
                    <div className="col-span-1 flex flex-col">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Imagem do Banner</label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center p-8">
                            <div className="text-center text-gray-400">
                                <img src="/icons/upload.svg" className="mx-auto mb-2" />
                                <p>Clique para selecionar</p>
                            </div>
                        </div>
                    </div>

                    {/* Localização */}
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">Localização do Evento</label>
                        <div className="flex gap-4">
                            <label className="flex items-center">
                                <input
                                    type="radio"
                                    value="presencial"
                                    className="mr-2"
                                />
                                Evento Presencial
                            </label>
                            <label className="flex items-center">
                                <input
                                    type="radio"
                                    value="online"
                                    className="mr-2"
                                />
                                Evento Online
                            </label>
                        </div>
                    </div>

                    {/* Endereço */}
                    {localizacao === "presencial" && (
                        <>
                            <div>
                                <label className="block text-sm text-gray-700">Nome do Local</label>
                                <input type="text" className="w-full border border-gray-300 rounded-lg p-2" />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-700">CEP</label>
                                <input type="text" className="w-full border border-gray-300 rounded-lg p-2" />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-700">UF</label>
                                <input type="text" className="w-full border border-gray-300 rounded-lg p-2" />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-700">Cidade</label>
                                <input type="text" className="w-full border border-gray-300 rounded-lg p-2" />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-700">Bairro</label>
                                <input type="text" className="w-full border border-gray-300 rounded-lg p-2" />
                            </div>
                            <div className="col-span-1">
                                <label className="block text-sm text-gray-700">Logradouro</label>
                                <input type="text" className="w-full border border-gray-300 rounded-lg p-2" />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-700">Complemento</label>
                                <input type="text" className="w-full border border-gray-300 rounded-lg p-2" />
                            </div>
                            <div>
                                <label className="block text-sm text-gray-700">Número</label>
                                <input type="text" className="w-full border border-gray-300 rounded-lg p-2" />
                            </div>
                        </>
                    )}

                    {localizacao === "online" && (
                        <>
                            <div className='col-span-2'>
                                <label className="block text-sm text-gray-700">URL do evento</label>
                                <input type="text" className="w-full border border-gray-300 rounded-lg p-2" />
                            </div>
                        </>
                    )}

                    <div className="col-span-2 flex justify-end">
                        <button type="submit" className="bg-roxo-principal-600 text-white px-6 py-2 rounded-xl hover:bg-roxo-principal-700">
                            Próximo
                        </button>
                    </div>
                </form>
  )
}

export default InformacoesBasicas
