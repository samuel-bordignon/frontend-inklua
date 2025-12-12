'use client'

import { createContext, useContext, useState } from 'react'


const UIContext = createContext()

export function UIProvider({ children }) {
  const [loadings, setLoadings] = useState({ accessibility: true })

  const setLoading = (key, value) => {
    setLoadings(prev => ({ ...prev, [key]: value }))
  }

  const isLoading = Object.values(loadings).some(Boolean)

  return (
    <UIContext.Provider value={{ setLoading, isLoading, loadings, setLoadings }}>
      {children}
    </UIContext.Provider>
  )
}

export const useUI = () => {
  const context = useContext(UIContext)
  if (!context) {
    throw new Error('useUI deve ser usado dentro de um UIProvider')
  }
  return context
}
