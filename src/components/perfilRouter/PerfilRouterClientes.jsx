'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

function NavItem({ icon, activeIcon, label, active, className = '' }) {
    return (
        <div className={`font-principal flex items-center gap-3 p-2 rounded-lg cursor-pointer overflow-auto
      ${active ? 'bg-roxo-principal-600 text-white font-semibold' : 'font-principal text-azul-principal-950'} ${className}`}>
            <img
                src={active ? activeIcon : icon}
                alt={label}
                width={25}
                height={25}
            />
            <span>{label}</span>
        </div>
    );
}

export default function PerfilRouterClientes() {
    const pathname = usePathname();

    return (
        <div className="w-60 bg-white flex flex-col justify-between h-screen shadow-md font-principal">
            <div>
                <div className="text-center py-4 font-bold text-roxo-principal-600 border-cinza-principal-300 text-2xl border-b">
                    INKLUA
                </div>
                <nav className="flex flex-col gap-2 px-4 mt-6">
                    <Link href="/clientes/perfil/dashboard">
                        <NavItem
                            icon="/icons/perfilCliente/dashboard.svg"
                            activeIcon="/icons/perfilCliente/dashboardB.svg"
                            label="Dashboard"
                            active={pathname === '/clientes/perfil/dashboard'}
                        />
                    </Link>
                    <Link href="/clientes/perfil/evento">
                        <NavItem
                            icon="/icons/perfilCliente/calendario.svg"
                            activeIcon="/icons/perfilCliente/calendarioB.svg"
                            label="Eventos"
                            active={pathname === '/clientes/perfil/evento'}
                        />
                    </Link>
                    <Link href="/clientes/perfil">
                        <NavItem
                            icon="/icons/perfilCliente/perfilAzul.svg"
                            activeIcon="/icons/perfilCliente/perfil.svg"
                            label="Perfil"
                            active={pathname === '/clientes/perfil'}
                        />
                    </Link>
                </nav>
            </div>
            
                <Link href="/clientes" className="p-4 border-t border-cinza-principal-300 cursor-pointer">
                    <NavItem
                        icon="/icons/perfilCliente/voltar.svg"
                        activeIcon="/icons/perfilCliente/voltar.svg"
                        label="Voltar para home"
                        active={false}
                        className="text-azul-principal-950"
                    />
                </Link>
        </div>
    );
}
