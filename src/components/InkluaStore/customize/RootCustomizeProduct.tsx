"use client"

import { Dialog, DialogOverlay, DialogContent } from "@/components/ui/dialog"
import { useModalContext } from "@/contexts/ModalContext"
import CustomizeContent from "./CustomizeContent"
import { StoreProvider } from "@/contexts/StoreContext"

export default function RootCustomizeProduct() {
  const { closeModal, modal } = useModalContext()

  return (
    <StoreProvider>
      <Dialog open={modal.type === "productCustomize"} onOpenChange={closeModal}>
        <DialogOverlay />
        <DialogContent
          showCloseButton={false}
          className="bg-gray-50 xl:w-27/50 h-9/10 flex flex-col rounded-lg overflow-hidden p-0 border-0 text-white gap-0 justify-between"
          onInteractOutside={(event) => {
            event.preventDefault() // impede que feche ao clicar fora
          }}
        >
          {modal.type === "productCustomize" && <CustomizeContent />}
        </DialogContent>
      </Dialog>
    </StoreProvider>
  )
}
