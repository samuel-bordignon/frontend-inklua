"user client"

import { useAccessibilityContext } from "@/contexts/AccessibilityContext"
import { useModalContext } from "@/contexts/ModalContext"
import { formatarDataBR } from "@/utils/auth.js"
import { Truck, CalendarRange, ShoppingCart } from "lucide-react"
import { useRouter } from "next/navigation"


function NotificatinTrackOrder({ saleId, saleDate, productName }: { saleId: string, saleDate: Date, productName: string }) {
  const router = useRouter()
  const { highContrastLight, highContrastDark } = useAccessibilityContext()
  const { closeModal } = useModalContext()

  const openTracking = () => {
    router.push(`clientes/rastrear/${saleId}`)
    closeModal()
  }
  return (
    <div
      role="listitem"
      aria-label=""
      className={`flex flex-col gap-6 p-4 rounded-lg border ${highContrastLight
        ? "border-azul-principal-950"
        : highContrastDark
          ? "border-white"
          : "border-gray-200"
        }`}
    >
      <div className="flex justify-between items-center">
        <div className="flex flex-col gap-3">
          <h3
            className={`text-xl font-medium ${highContrastDark ? "text-white" : "text-roxo-principal-600"
              }`}
          >
            Rastreamento do pedido
          </h3>
          <p
            className={` font-normal ${highContrastDark ? "text-white" : "text-gray-500"
              }`}
          >
            Informamos com satisfação que o seu pedido acaba de ser encaminhado
            para entrega! Aproveite para acompanhar o rastreamento e fique por
            dentro de cada passo até chegada.
          </p>
        </div>

        <div className="flex justify-start items-start h-40 w-40">
          <div className="bg-[#E3E8FC] w-20 h-20 flex justify-center items-center rounded-2xl">
            <Truck className="text-roxo-principal-600 w-10 h-10" />
          </div>
        </div>
      </div>

      <div className="flex items-end pl-2">
        <ul
          role="list"
          aria-label="Informações do pedido"
          className="text-gray-500 font-normal flex gap-5"
        >
          <li className="flex gap-3 items-center">
            <CalendarRange className="text-roxo-principal-600" size={20} />
            <span className="sr-only">
              {formatarDataBR(saleDate)}
            </span>
            <p>{formatarDataBR(saleDate)}</p>
          </li>

          <li className="flex gap-3 items-center">
            <ShoppingCart className="text-roxo-principal-600" size={20} />
            <span className="sr-only">Produto: {productName}</span>
            <p>Produto: {productName}</p>
          </li>
        </ul>
      </div>

      <div className="flex gap-6">
        <button
          onClick={() => openTracking()}
          type="button"
          aria-label="Agora não, obrigado"
          className="bg-white text-azul-principal-950 border border-cinza-principal-200 w-full flex items-center justify-center font-medium text-base rounded-lg px-5 py-2 cursor-pointer hover:bg-cinza-principal-200 transition focus:outline-none"
        >
          Agora não, obrigado
        </button>

        <button
          type="button"
          aria-label="Acompanhar entrega"
          onClick={() => openTracking()}
          className="bg-roxo-principal-600 text-white w-full flex items-center justify-center font-medium text-base rounded-lg px-5 py-2 cursor-pointer hover:bg-roxo-principal-800 transition focus:outline-none"
        >
          Acompanhar entrega
        </button>
      </div>
    </div>
  )
}

export default NotificatinTrackOrder