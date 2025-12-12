'use client'

import { CustomizationActionType, CustomizationStateType, useCustomization } from "@/components/InkluaStore/customize/useCustomization"
import { productsById } from "@/data/products"
import React, { createContext, ReactNode, useCallback, useContext, useMemo, useState } from "react"
import { useModalContext } from "@/contexts/ModalContext"
import { ProductConfig } from "@/types/productConfig"
import { Cart, CartActionType, useCartItems } from "@/components/InkluaStore/cart/useCartItems"

interface StoreProviderType {
  state: CustomizationStateType | null
  dispatch: React.Dispatch<CustomizationActionType> | null
  cart: Cart
  phraseLabel: string
  setPhraseLabel: React.Dispatch<React.SetStateAction<string>>
  cartDispatch: React.Dispatch<CartActionType> | null
  product: ProductConfig | null
  isReversing: boolean
  setIsReversing: React.Dispatch<React.SetStateAction<boolean>>
  requestScreenshot3D: () => void
  registerCapture3D: (fn: () => string) => void
  image: string | null
}

const StoreContext = createContext<StoreProviderType | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const { modal } = useModalContext()
  // Se não for um modal de produto, não inicializa a customização
  const product = modal.type === "productCustomize"
    ? productsById[modal.data.product_id]
    : null
  const [isReversing, setIsReversing] = useState(false)
  const [phraseLabel, setPhraseLabel] = useState("")
  const [cart, cartDispatch] = useCartItems()
  const [captureFn, setCaptureFn] = useState<null | (() => string)>(null)
  const [state, dispatch] = product ? useCustomization(product) : [null, null]
  const [image, setImage] = useState<string | null>(null)


  const registerCapture3D = useCallback((fn: () => string) => {
    setCaptureFn(() => fn)
  }, [])

  const requestScreenshot3D = async () => {
    if (!captureFn) return null
    return captureFn() // retorna o base64
  }




  const value = useMemo(
    () => ({ state, dispatch, cart, cartDispatch, product, isReversing, setIsReversing, phraseLabel, setPhraseLabel, requestScreenshot3D, registerCapture3D, image }),
    [state, dispatch, cart, cartDispatch, product, isReversing, phraseLabel, setPhraseLabel, requestScreenshot3D, registerCapture3D, image]
  )

  return (
    <StoreContext.Provider value={value}>
      {children}
    </StoreContext.Provider>
  )
}

export function useStoreContext() {
  const context = useContext(StoreContext)
  if (!context) throw new Error("useStoreContext deve ser usado dentro de um StoreProvider")
  return context
}
