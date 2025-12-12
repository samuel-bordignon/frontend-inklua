import React from "react";

const CardDashboard = ({ titulo, valor, descricao, icon }) => {
  return (
    <div className="bg-white rounded-2xl border-cinza-principal-300 hover:shadow-lg transition-shadow duration-300 p-5 w-full h-[130px] relative cursor-pointer group border">
      {/* Ícone no topo direito */}
      <img
        src={icon}
        alt={titulo}
        className="w-6 h-6 absolute top-4 right-4 opacity-80 group-hover:scale-105 transition-transform duration-300"
      />

      {/* Conteúdo */}
      <div className="text-sm text-gray-700 font-semibold mb-1">{titulo}</div>
      <div className="text-3xl font-bold text-gray-900">{valor}</div>
      <div className="text-xs text-gray-500 mt-2">{descricao}</div>
    </div>
  );
};

export default CardDashboard;
