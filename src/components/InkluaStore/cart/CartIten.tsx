import { useModalContext } from '@/contexts/ModalContext'
import { useStoreContext } from '@/contexts/StoreContext'
import { Pencil, X } from 'lucide-react'
import Image from 'next/image'
type CartItemProps = {
    image: string
    name: string
    price: number
    id: string
}
export default function CartIten({ image, name, price, id }: CartItemProps) {
    const { cartDispatch } = useStoreContext()
    const { openModal } = useModalContext()
    return (
        <div className="flex justify-between items-center bg-white rounded-2xl shadow-ssm p-5 border border-gray-100 w-full">
            <div className="flex gap-4">
                <div className="h-20 w-20 rounded-lg relative overflow-hidden">
                    <Image
                        src={`/store/${image}`}
                        alt=""
                        fill
                        priority
                        className="object-cover"
                    />
                </div>
                <ul className='flex flex-col justify-center'>
                    <li>
                        <p className="text-xl font-medium text-gray-800">
                            {name}
                        </p>
                    </li>
                    <li>
                        <span className="flex items-center gap-1 mt-1">
                            <img src="/icons/inklua-coin.svg" alt="" className="h-6" />
                            <p className="text-lg font-medium text-gray-600">{price}</p>
                        </span>
                    </li>
                </ul>
            </div>
            <div className="flex gap-3 items-center">
                <button
                    onClick={() => openModal({ type: "productCustomize", data: { product_id: id } })}
                    className="cursor-pointer h-12 w-12 rounded-lg border border-transparen hover:border-gray-200 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-laranja-principal-500"
                >
                    <Pencil className="w-6 h-6 text-gray-900 m-auto" />
                </button>
                <button
                    onClick={() => cartDispatch({ type: 'removeProduct', name: name.replace(/\s+/g, "").toUpperCase() })}
                    className="cursor-pointer h-12 w-12 rounded-lg border border-transparent hover:border-red-200 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-laranja-principal-500"
                >
                    <X className='size-8 text-red-600 m-auto' />
                </button>
            </div>
        </div>
    )
}
