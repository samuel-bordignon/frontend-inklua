"use client";

import React from 'react';
import Link from 'next/link';
import PerfilRouterClientes from '@/components/perfilRouter/PerfilRouterClientes';



function evento() {


    return (
        <div className="flex bg-gray-100 min-h-screen">
            <PerfilRouterClientes/>
            

            <IngressosAtivos /> 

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
