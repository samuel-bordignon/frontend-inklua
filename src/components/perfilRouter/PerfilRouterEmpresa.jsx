'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

function NavItem({ icon, activeIcon, label, active, className = '' }) {
  return (
    <div className={`font-principal flex items-center gap-3 p-2 rounded-lg cursor-pointer overflow-auto
      ${active ? 'bg-roxo-principal-600 text-white font-semibold' : 'font-principal text-azul-principal-950'}
      ${className}`}>
      <img
        src={active ? activeIcon : icon}
        alt={label}
        width={24}
        height={24}
      />
      <span>{label}</span>
    </div>
  );
}

export default function PerfilRouterEmpresa() {
  const pathname = usePathname()
  return (
    <div className="w-60 bg-white flex flex-col justify-between max-h-screen shadow-md font-principal">
      <div>
        <div className="text-center py-6 font-semibold text-roxo-principal-600 border-cinza-principal-100 text-3xl border-b">
          INKLUA
        </div>
        <nav className="flex flex-col gap-2 px-4 mt-9">
          <Link href="/empresa/perfil/dashboard">
            <NavItem
              icon="/icons/perfilCliente/dashboard.svg"
              activeIcon="/icons/perfilCliente/dashboardB.svg"
              label="Dashboard"
              active={pathname === '/empresa/perfil/dashboard'}
            />
          </Link>
          <Link href="/empresa/perfil/evento">
            <NavItem
              icon="/icons/perfilCliente/calendario.svg"
              activeIcon="/icons/perfilCliente/calendarioB.svg"
              label="Eventos"
              active={pathname === '/empresa/perfil/evento'}
            />
          </Link>
          <Link href="/empresa/perfil">
            <NavItem
              icon="/icons/perfilCliente/perfilAzul.svg"
              activeIcon="/icons/perfilCliente/perfil.svg"
              label="Perfil da Empresa"
              active={pathname === '/empresa/perfil'}
            />
          </Link>
          <Link href="/empresa/areaProdutor">
            <NavItem
              icon="/icons/perfilCliente/loja.svg"
              activeIcon="/icons/perfilCliente/perfil.svg"
              label="Área do Produtor"
              active={pathname === '/empresa/areaProdutor'}
            />
          </Link>
        </nav>
      </div>
      <nav className="flex flex-col gap-2 px-4 mt-6">
        <Link href="/empresa" className="p-4 border-t border-cinza-principal-300 cursor-pointer">
          <NavItem
            icon="/icons/perfilCliente/voltar.svg"
            activeIcon="/icons/perfilCliente/voltar.svg"
            label="Voltar para home"
            className="text-azul-principal-950"
            active={false}
          />
        </Link>
      </nav>
    </div>
  );
}
