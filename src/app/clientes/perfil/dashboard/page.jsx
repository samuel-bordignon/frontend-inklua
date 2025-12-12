"use client";

import React from 'react';
import Link from 'next/link';
import CardDashboard from '@/components/accessibility/CardDashboard';
import PerfilRouterClientes from '@/components/perfilRouter/PerfilRouterClientes';


function Dashboard() {


    return (
        <div className="flex bg-gray-100 min-h-screen">
            <PerfilRouterClientes/>

            {/* Conteúdo principal com rolagem */}
            <main className="flex-1 flex flex-col p-6 h-screen">
                <h1 className="text-3xl ml-1 font-bold text-gray-800 mb-6">Dashboard</h1>

                <div className="flex flex-row gap-10">
                    <CardDashboard
                        titulo="Eventos Ativos"
                        valor="12"
                        descricao="↑2 desde o último mês"
                        icon="/icons/perfilCliente/calendarioCinza.svg"
                    />
                    <CardDashboard
                        titulo="Ingressos Vendidos"
                        valor="1.234,56"
                        descricao="↑2 desde o último mês"
                        icon="/icons/perfilCliente/ticket.svg"
                    />
                    <CardDashboard
                        titulo="Receita Total"
                        valor="12"
                        descricao="↑2 desde o último mês"
                        icon="/icons/perfilCliente/total.svg"
                    />
                    <CardDashboard
                        titulo="Novos Seguidores"
                        valor="12"
                        descricao="↑2 desde a última semana"
                        icon="/icons/perfilCliente/perfilCinza.svg"
                    />
                </div>
            </main>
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

export default Dashboard;
