import { useStoreContext } from "@/contexts/StoreContext"
import React from "react"

interface ActionBarProps {
  total?: number
  onNext?: () => void
  onBack?: () => void
  onViewCart?: () => void
  onCheckout?: () => void
}

export default function ActionBar({
  total,
  onNext,
  onBack,
  onViewCart,
  onCheckout,
}: ActionBarProps) {
  const { state } = useStoreContext()
  return (
    <div className="w-full h-20 bg-white border-t border-gray-200 flex items-center justify-between px-6 shadow-[0_1px_2px_0px_rgba(0,0,0,0.10)]">
      {/* Left actions */}
      <div className="flex gap-4">
        {onBack && (
          <button
            onClick={onBack}
            className="bg-white border rounded-lg font-medium border-gray-300 text-gray-900 py-3 px-6 text-lg cursor-pointer"
          >
            {state.currentStep === 0 ? "Sair" : "Voltar"}
          </button>
        )}
        {onViewCart && (
          <button
            onClick={onViewCart}
            className="bg-white border rounded-lg font-medium border-gray-300 text-gray-900 py-3 px-6 text-lg cursor-pointer"
          >
            Ver Carrinho
          </button>
        )}
      </div>

      {/* Middle info */}
      {typeof total === "number" && (
        <div>
          <span>Total:</span>{" "}
          <span>
            {total} <span>inklua coins</span>
          </span>
        </div>
      )}

      {/* Right actions */}
      <div className="flex gap-4">
        {onNext && (
          <button
            onClick={onNext}
            className="bg-laranja-principal-500 text-white font-medium py-3 px-6 rounded-lg text-lg cursor-pointer transition-colors hover:bg-laranja-principal-600"
          >
            {state.currentStep + 1 < state.completedSteps.length ? "Próximo" : "Finalizar"}
          </button>
        )}
        {onCheckout && (
          <button
            onClick={onCheckout}
            className="bg-green-600 text-white font-medium py-3 px-6 rounded-lg text-lg cursor-pointer transition-colors hover:bg-green-700"
          >
            Finalizar Compra
          </button>
        )}
      </div>
    </div>
  )
}
