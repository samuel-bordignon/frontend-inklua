// ModalManager.tsx
import { useModalContext } from "@/contexts/ModalContext"
import RootStoreHome from "../InkluaStore/home/RootStoreHome" 
import ModalNotfication from "./modalNotification/ModalNotfication"
import ModalAvaliacao from "./assessmentModal/AssessmentModal"
import ModalNav from "./modalNavigation/ModalNav"
import RootCustomizeProduct from "../InkluaStore/customize/RootCustomizeProduct" 

const modals: Record<string, React.FC<any>> = {
  store: RootStoreHome,
  notification: ModalNotfication,
  avaliacao: ModalAvaliacao,
  nav: ModalNav,
  productCustomize: RootCustomizeProduct, 
}

export function ModalManager() {
  const { modal } = useModalContext()
  
  if (!modal.type) return null
  
  const ModalComponent = modals[modal.type]
  if (!ModalComponent) return null

  return (
    <ModalComponent
      {...(modal.data || {})} // passa o payload se houver
    />
  )
}
