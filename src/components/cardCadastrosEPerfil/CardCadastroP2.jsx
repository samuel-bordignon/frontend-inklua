// components/BotaoOpcao.jsx
'use client'
import React from 'react';
import { CircleX } from 'lucide-react';

export default function CadastroP2({ nome, imagem, imagemAmarela, onClick, selecionado }) {

  return (
    <button
      onClick={onClick}
      className={` border-2 text-base border-cinza-principal-300 rounded-full px-4 py-2 flex items-center justify-center gap-2 transition-colors font-medium
        ${selecionado ? 'bg-laranja-principal-100 text-base text-laranja-principal-600 border-laranja-principal-500 border-2 transform -translate-y-1/2' : 'text-base bg-roxo-principal-50 transform -translate-y-1/2 text-azul-principal-950'}`}
    >
      <h1>{nome}</h1>
      {imagem && <img src={selecionado ? imagemAmarela : imagem} alt={nome} className="w-6 h-6" />}
    </button>
  );
}
