"use client"

import Image from "next/image"
import Link from "next/link"

export default function ProfileHeader({ toggleEdit }) {
  return (
    <header className="flex items-center justify-between bg-white h-30 px-30 border-b border-cinza-principal-300">
      <Link href="/clientes" >
        <Image
          src="/icons/out_icon.svg"
          alt="Ícone de saída"
          className="h-10 2xl:h-10 cursor-pointer"
          width={34}
          height={36} />
      </Link>
      <h1 className="text-3xl font-medium text-azul-principal-950 ml-8">Perfil Pessoal</h1>
      <button
        onClick={toggleEdit}
        className="flex items-center gap-2 bg-roxo-principal-600 hover:bg-roxo-principal-500 text-white text-lg px-4 py-2 rounded-md transition-colors"
      >
      </button>
    </header>
  )
}
