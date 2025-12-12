import { DialogHeader } from '@/components/ui/dialog'
import { DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { LucideIcon } from 'lucide-react'
import Image from 'next/image'
import React from 'react'
import WizardProgress from './WizardProgress'

interface HeaderStoreProps {
    title: string
    description: string
    icon?: LucideIcon
    completedSteps?: number
}

export default function HeaderStore({ title, description, icon: Icon, completedSteps }: HeaderStoreProps) {
    return (
        <DialogHeader className='flex flex-row items-center p-8 bg-linear-to-r from-laranja-principal-500 to-[#FD7A4A] text-white'>
            <div className="bg-[#F6B441] p-3 rounded-lg h-full w-auto aspect-square flex items-center justify-center">
                {Icon
                    ? <Icon size={28} aria-hidden='true' />
                    : <Image src="/icons/inkluaCoinsWhite.svg" aria-hidden='true' alt="" width={28} height={28} />}
            </div>
            <div className="">
                <DialogTitle className="text-2xl font-semibold flex items-center">
                    {title}
                </DialogTitle>
                <DialogDescription className='text-lg'>
                    {description}
                </DialogDescription>
            </div>
            {completedSteps && (<WizardProgress completedSteps={completedSteps} />)}
        </DialogHeader>
    )
}
