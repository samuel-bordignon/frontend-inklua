'use client'

import { useEffect, useRef } from "react"
import { useAccessibilityContext } from "@/contexts/AccessibilityContext"
import OptionModal from "./OptionModal"
import { modalOptions } from "@/data/statics"
import { useModalContext } from "@/contexts/ModalContext"

export default function ModalNav() {
  const modalRef = useRef(null)
  const { highContrastLight, highContrastDark } = useAccessibilityContext()
  const { closeModal } = useModalContext()

  // Foca o modal ao abrir
  useEffect(() => {
    if (modalRef.current) {
      modalRef.current.focus()
    }
  }, [])

  // Fecha o modal se clicar fora
  useEffect(() => {
    function handleClickOutside(event) {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        closeModal()
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Fecha o modal se pressionar Escape
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeModal()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <nav
      ref={modalRef}
      role="dialog"
      aria-modal="true"
      aria-label="Opções de navegação do usuário, para fechar pressione Esc"
      tabIndex={-1}
      className={`absolute top-19 right-5 min-w-50 focus-outline ${highContrastDark ? "bg-black" : "bg-white"} rounded-lg border-[#E4E6EC] border-1 z-50 p-1 gap-1`}
    >

      {modalOptions.map((option, index) => (
        <OptionModal
          key={index}
          title={option.title}
          icon={option.icon}
          invertIcon={option.invertIcon}
          path={option.path}
          alt={option.alt}
        />
      ))}
    </nav>
  )
}
