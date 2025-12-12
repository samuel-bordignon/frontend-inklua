'use client'

import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet"
import Option from './Option'
import { useAccessibilityContext } from '@/contexts/AccessibilityContext'
import SelectAccebility from './SelectAccessibility'
import SectionAccessibilitySidebar from "./SectionAccessibilitySidebar"

export default function AccesibilitySidebar() {
    const { updateSetting, userSettings, highContrastDark, highContrastLight, setSidebarActive, sidebarActive } = useAccessibilityContext()

    return (
        <Sheet
            open={sidebarActive} onOpenChange={setSidebarActive}>
            <SheetContent
                side="left"
                className={`${highContrastDark ? "bg-black" : highContrastLight ? "bg-white border-azul-principal-950 border-2" : "bg-white"} flex flex-col`}>
                <SheetHeader className={`justify-between p-4 pl-6 text-xl`}>
                    <SheetTitle className='text-xl'>
                        Preferências
                    </SheetTitle>
                    <SheetDescription className='text-sm'>
                        Barra de configurações visuais da interface
                    </SheetDescription>
                </SheetHeader>

                <div className="flex flex-col gap-7 px-6 py-11 overflow-auto">
                    <SectionAccessibilitySidebar
                        userSettings={userSettings}
                        updateSetting={updateSetting}
                        highContrastDark={highContrastDark}
                    />
                </div>
            </SheetContent>
        </Sheet>

    )
}
