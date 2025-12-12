'use client'

import AccesibilitySidebar from "@/components/accessibility/AccessibilitySidebar"
import ToggleAccesibility from "@/components/accessibility/ToggleAccessibility"
import FocusReading from "./accessibility/FocusReading"
import ReadingGuide from "./accessibility/ReadingGuide"
import { useAccessibilityContext } from "@/contexts/AccessibilityContext"
import { useEffect, useState } from "react"
import { useKeyPress } from "@/hooks"
import { useAuthContext } from "@/contexts/AuthContext"



export default function CustomRootLayout({ children }) {
  const {
    sidebarActive,
    setSidebarActive,
    focusReading,
    readingGuide,
  } = useAccessibilityContext()

  const {isLoading, isValidating} = useAuthContext()
  const [mouseY, setMouseY] = useState(0)

  useKeyPress("i", { ctrl: true }, () => setSidebarActive(prev => !prev))

  // --- Lógica para rastrear a posição do mouse ---
  useEffect(() => {
    const handleMouseMove = (e) => (setMouseY(e.clientY))
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  if (isLoading || isValidating) {
    return (
      <div className="flex items-center justify-center h-screen absolute z-1000 top-0 left-0 right-0 bottom-0">
        <img src="/icons/loading.svg" alt="Loading..." className="w-12 animate-spin" />
      </div>
    )
  }

  return (

    <>
      {focusReading && <FocusReading mouseY={mouseY} />}
      {readingGuide && <ReadingGuide mouseY={mouseY} />}
      {sidebarActive && <AccesibilitySidebar />}

      <div>
        {children}
      </div>

      <ToggleAccesibility />
    </>
  )
}
