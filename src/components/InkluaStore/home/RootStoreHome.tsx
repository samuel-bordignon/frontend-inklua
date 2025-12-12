import { useModalContext } from "@/contexts/ModalContext"
import { Dialog, DialogContent, DialogOverlay } from "../../ui/dialog"
import { StoreProvider, useStoreContext } from "@/contexts/StoreContext"
import React from "react"
import StoreHomeContent from "./StoreHomeContent"

export default function RootStoreHome() {
  const { closeModal, modal } = useModalContext()
  return (
    <StoreProvider>
      <Dialog open={modal.type === 'store'} onOpenChange={closeModal}>
        <DialogOverlay />
        <DialogContent
          className="bg-gray-50 h-9/10  flex flex-col w-6/10 xl:w-20/50 rounded-lg overflow-hidden p-0 border-0 text-white gap-0"
          onInteractOutside={(event) => {
            event.preventDefault() // impede que feche ao clicar fora
          }}
        >
          <StoreHomeContent />
        </DialogContent>
      </Dialog>
    </StoreProvider>
  )
}