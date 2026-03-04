# Auth Provider

React context + provider that initialises auth on mount. Reads `access_token` from `localStorage`, calls `fetchProfile()` if a token is found but user data is missing, then signals `isInitialized` to the rest of the app. Use in the root layout to gate rendering behind auth readiness.

## Dependencies
- React (`createContext`, `useContext`)
- `useAuthStore` from `@/lib/store/auth` (Zustand store)
- Next.js App Router (`'use client'`)

## Usage

```tsx
// app/layout.tsx
import AuthProvider from '@/components/AuthProvider'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}

// In any component — check if auth has been checked
import { useAuthContext } from '@/components/AuthProvider'

const { isInitialized } = useAuthContext()
if (!isInitialized) return <PageLoader />
```

## Source

```tsx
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
```

## Zustand Store Shape (expected)

The store at `@/lib/store/auth` should export:

```ts
interface AuthStore {
  isAuthenticated: boolean
  isLoading: boolean
  user: { name: string; plan: 'free' | 'pro' | 'enterprise'; role: 'user' | 'admin'; avatar?: string } | null
  fetchProfile: () => Promise<void>
  logout: () => void
}
```
