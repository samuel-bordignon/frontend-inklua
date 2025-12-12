'use client'

import { createContext, useContext } from 'react'
import { getUserServer } from '@/lib/auth' 
import { AuthContextType, UserAuth } from '@/types/contexts/authContext'
import useSWR from 'swr'

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children, initialUser }) {
  const { data: user, mutate, isValidating, isLoading } = useSWR<UserAuth | null>('http://localhost:8000/clients/profile/', getUserServer, {
    fallbackData: initialUser,    // dado inicial vindo do SSR
    dedupingInterval: 300_000, 
  })
  console.log(user)
  return (
    <AuthContext.Provider value=
      {{
        user,
        isLoading,
        isValidating,
        mutate,
      }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuthContext() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuthContext deve ser usado dentro de um AuthProvider')
  }
  return context
}