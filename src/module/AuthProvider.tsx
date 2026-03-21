'use client'

import { useEffect, useState, createContext, useContext, ReactNode } from 'react'
import { useAuthStore } from '@/lib/store/auth'

interface AuthContextType {
  isInitialized: boolean
}

const AuthContext = createContext<AuthContextType>({ isInitialized: false })

export function useAuthContext() {
  return useContext(AuthContext)
}

interface AuthProviderProps {
  children: ReactNode
}

export default function AuthProvider({ children }: AuthProviderProps) {
  const [isInitialized, setIsInitialized] = useState(false)
  const { fetchProfile, isAuthenticated } = useAuthStore()

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('access_token')
      if (token && !isAuthenticated) {
        try {
          await fetchProfile()
        } catch {
          // Token invalid or expired — store will clear it
        }
      }
      setIsInitialized(true)
    }
    initAuth()
  }, [fetchProfile, isAuthenticated])

  return (
    <AuthContext.Provider value={{ isInitialized }}>
      {children}
    </AuthContext.Provider>
  )
}
