'use client'

import Option from "./Option";
import SelectAccebility from "./SelectAccessibility";

interface UserSetting {
    codigo_alteracao: string;
    categoria: string;
    isActive: boolean;
    icon: string;
    iconInvert: string;
    title: string;
}

interface SectionAccessibilitySidebarProps {
    userSettings: UserSetting[];
    updateSetting: (setting: UserSetting, value: number) => void;
    highContrastDark?: boolean;
}

export default function SectionAccessibilitySidebar({
    userSettings,
    updateSetting,
    highContrastDark,
}: SectionAccessibilitySidebarProps) {
    const listaCategorias = [...new Set(userSettings.map(s => s.categoria))]
    const titles = {
        readSettings: 'Leitura e Texto',
        colorsSettings: 'Visão e Cores',
        navSettings: 'Interação e Navegação',

    }

    return (
        <>
            {listaCategorias.map(categoria => (
                <div key={categoria} className="flex flex-col gap-7">
                    <p className={`${highContrastDark ? "text-white" : "text-azul-principal-950"} font-medium text-xl`}>
                        {titles[categoria] || categoria}
                    </p>

                    <div className="grid grid-cols-2 gap-3">
                        {userSettings
                            .filter(s => s.categoria === categoria)
                            .map(setting => {
                                if (setting.codigo_alteracao === 'colorBlindness') {
                                    return (
                                        <SelectAccebility
                                            key={setting.codigo_alteracao}
                                            data={setting}
                                            onChange={(selected) => {
                                                updateSetting(setting, selected?.value);
                                            }}
                                        />
                                    )
                                } else {
                                    return (
                                        <Option
                                            key={setting.codigo_alteracao}
                                            value={setting.codigo_alteracao}
                                            icon={setting.isActive ? setting.iconInvert : setting.icon}
                                            title={setting.title}
                                        />
                                    )
                                }
                            })}
                    </div>

                    <hr className='text-[#CDD1DB] border-1' />
                </div>
            ))}
        </>
    )
}
