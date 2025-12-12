"use client";

import React, { useState } from 'react';
import PerfilRouter from "@/components/perfilRouter/PerfilRouterEmpresa";
import InformacoesBasicas from '@/components/perfilEmpresas/CreateEvent/InformacoesBasicas';
import CreateAccessibility from '@/components/perfilEmpresas/CreateEvent/CreateAccessibility';



function evento() {

    const [Selected, setSelected] = useState(0)

    return (
        <div className="flex bg-gray-100 min-h-screen">
      <PerfilRouter/>

            <div className="py-[5vh] px-[3vw] bg-white rounded-xl shadow-md w-full max-w-[80vw] mx-auto overflow-y-auto h-screen">
                <h1 className="text-2xl font-bold mb-6 text-gray-800">Criar Novo Evento</h1>

                <div className="flex gap-4 mb-6 border-b">
                    {["Informações Básicas", "Acessibilidade", "Ingressos", "Informações Básicas"].map((tab, index) => (
                        <button
                            key={index}
                            onClick={() => {setSelected(prev => prev === index ? -1 : index)}}
                            className={`py-2 px-4 font-medium ${index === Selected ? 'border-roxo-principal-600 text-roxo-principal-600' : 'text-gray-500'}`}
                        >
                            {tab}
                          {index === Selected ? <><hr /></> : <></> }
                        </button>

                    ))}
                </div>
                { 
                Selected === 0 && (

                    <InformacoesBasicas/>
                    
                ) || Selected === 1 && (

                    <CreateAccessibility/>

                )
                
                }
            </div>
            
        </div>
    );
}

const NavItem = ({ icon, label, active }) => (
    <div
        className={`flex items-center px-4 py-2 rounded-xl cursor-pointer transition ${active
            ? 'bg-roxo-principal-600 text-white'
            : 'hover:bg-gray-100 text-gray-700'
            }`}
    >
        <img src={icon} className="w-5 h-5 mr-2" alt={label} />
        <span className="text-sm">{label}</span>
    </div>
);

export default evento;
