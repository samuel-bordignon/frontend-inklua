'use client'

import { useAccessibilityContext } from "@/contexts/AccessibilityContext"

export default function Option({ title, icon, value }) {
    const { userSettings, updateSetting, highContrastDark } = useAccessibilityContext()

    const setting = userSettings.find(setting => setting.codigo_alteracao === value)
    const highlightLinks = userSettings.some(setting => setting.codigo_alteracao === "highlightLinks" && setting.isActive)
    const isActive = setting?.isActive

    return (
        <button
            className={`flex justify-between rounded-xl border-2 items-start ${isActive ? 'border-laranja-principal-500! bg-laranja-principal-100' : 'border-[#CDD1DB] bg-white'} p-4 gap-4 cursor-pointer`}
            onClick={() => updateSetting(setting, null)}
        >
            <div className="flex flex-col gap-4 items-start w-full">
                <div className={isActive && setting?.maxStage === 1 ? 'w-full flex items-center justify-between gap-4' : ''}>
                    <div className={`${isActive ? 'bg-laranja-principal-500' : 'bg-[#F4F5F7]'} rounded-full w-12 h-12 flex justify-center items-center`}>
                        <img src={`/icons/${icon}`} alt="" className="w-7" draggable={false} />
                    </div>
                    {isActive && setting?.maxStage === 1 && (
                        <img src="/icons/check.svg" alt="" />
                    )}
                </div>
                <p className={`text-base break-words ${setting.codigo_alteracao === "monochrome" && "break-all"} font-medium text-w ${isActive ? "text-laranja-principal-600" : (highContrastDark ? "text-white" : highlightLinks ? "text-red-600" : "text-azul-principal-950")} text-start`}>
                    {title}
                </p>

            </div>

            {setting?.maxStage === 3 && isActive ? (
                <div className="flex flex-col justify-center gap-3 h-full w-fit">
                    <div className={`h-2 w-2 rounded-full ${setting.value >= 1 ? 'bg-laranja-principal-500' : 'bg-laranja-principal-300'}`}></div>
                    <div className={`h-2 w-2 rounded-full ${setting.value >= 2 ? 'bg-laranja-principal-500' : 'bg-laranja-principal-300'}`}></div>
                    <div className={`h-2 w-2 rounded-full ${setting.value >= 3 ? 'bg-laranja-principal-500' : 'bg-laranja-principal-300'}`}></div>
                </div>
            ) : setting?.maxStage === 3 && (
                <div className="flex flex-col justify-center gap-3 h-full w-fit">
                    <div className="h-2 w-2 rounded-full bg-[#CDD1DB]"></div>
                    <div className="h-2 w-2 rounded-full bg-[#CDD1DB]"></div>
                    <div className="h-2 w-2 rounded-full bg-[#CDD1DB]"></div>
                </div>
            )}

        </button>
    )
}
