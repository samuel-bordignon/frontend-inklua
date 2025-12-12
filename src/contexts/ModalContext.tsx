"use client"

import { createContext, useContext, useState, ReactNode } from "react"

type ModalState =
  | { type: "notification"; data?: {} }
  | { type: "avaliacao"; data: { idEvento: string; idNotificacao?: string } }
  | { type: "store"; data?: {} }
  | { type: "nav"; data?: {} }
  | { type: "productCustomize"; data: { product_id: string } }

interface ModalContextType {
  modal: ModalState
  openModal: (modal: ModalState) => void
  closeModal: () => void
}

const ModalContext = createContext<ModalContextType | undefined>(undefined)

export function ModalProvider({ children }: { children: ReactNode }) {
  const [modal, setModal] = useState<ModalState>({ type: null })
  
  const openModal = (newModal: ModalState) => setModal(newModal)
  const closeModal = () => setModal({ type: null })
  


  return (
    <ModalContext.Provider value={{ modal, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  )
}

export function useModalContext() {
  const context = useContext(ModalContext)
  if (!context) {
    throw new Error("useModalContext deve ser usado dentro de um ModalProvider")
  }
  return context
}
