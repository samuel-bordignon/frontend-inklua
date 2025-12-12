"use client"

import { useAccessibilityContext } from "@/contexts/AccessibilityContext"
import { motion } from "framer-motion"
import { useState, useRef, useEffect } from "react"

export default function ToggleAccessibility() {
    const { sidebarActive, setSidebarActive, highContrastLight, highContrastDark } = useAccessibilityContext()
    const [isDragging, setIsDragging] = useState(false)
    const containerRef = useRef(null)

    // Criar container flutuante invisível que cobre toda a tela
    useEffect(() => {
        const createDragContainer = () => {
            let dragContainer = document.getElementById('accessibility-drag-container')
            
            if (!dragContainer) {
                dragContainer = document.createElement('div')
                dragContainer.id = 'accessibility-drag-container'
                dragContainer.style.cssText = `
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100vw;
                    height: 100vh;
                    pointer-events: none;
                    z-index: 9999;
                `
                document.body.appendChild(dragContainer)
            }
            
            containerRef.current = dragContainer
        }

        createDragContainer()
        
        return () => {
            const dragContainer = document.getElementById('accessibility-drag-container')
            if (dragContainer) {
                dragContainer.remove()
            }
        }
    }, [])

    return (
        <motion.button
            drag
            dragConstraints={containerRef} // Define os limites dinamicamente
            onDragStart={() => setIsDragging(true)}
            onDragEnd={() => setTimeout(() => setIsDragging(false), 200)}
            onKeyDown={(e) => {
                if (e.key === 'Enter') {
                    setSidebarActive(!sidebarActive)
                }
            }}
            onClick={() => {
                if (!isDragging) setSidebarActive(!sidebarActive)
            }}
            whileHover={{ scale: 1.1 }} // Efeito ao passar o mouse
            whileTap={{ scale: 0.9 }} // Efeito ao clicar
            className={`${highContrastDark ? "bg-black!" : (highContrastLight ? "bg-white!" : "bg-laranja-principal-500")} rounded-full cursor-pointer fixed bottom-4 right-4 w-12 h-12 flex items-center justify-center shadow-lg toggle-no-filter z-11`}
            title="(Ctrl+i) para abrir o menu de acessibilidade"
        >
            <img
                src={`${highContrastLight ? "/icons/accessibility-azul.svg" : "/icons/accessibility.svg"}`}
                alt="Ícone de acessibilidade"
                className="w-7 h-8 "
                draggable={false} // Impede o navegador de puxar a imagem
            />
        </motion.button>
    )
}
