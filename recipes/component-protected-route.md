# Protected Route

Auth-guarded route wrapper for Next.js App Router. Checks localStorage token, fetches user profile if missing, redirects to `/platform/login` if unauthenticated. Supports plan-level gates (free/pro/enterprise) and role gates (user/admin).

## Dependencies
- Next.js App Router (`useRouter`)
- Zustand auth store (`useAuthStore` from `@/lib/store/auth`)

## Usage

```tsx
import ProtectedRoute from '@/components/ProtectedRoute'

// Basic auth guard
export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  )
}

// Require pro plan
<ProtectedRoute requiredPlan="pro">
  <ProFeature />
</ProtectedRoute>

// Require admin role
<ProtectedRoute requiredRole="admin">
  <AdminPanel />
</ProtectedRoute>
```

## Source

```tsx
'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/lib/store/auth'

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredPlan?: 'free' | 'pro' | 'enterprise'
  requiredRole?: 'user' | 'admin'
}

export default function ProtectedRoute({ children, requiredPlan, requiredRole }: ProtectedRouteProps) {
  const router = useRouter()
  const { isAuthenticated, user, isLoading, fetchProfile } = useAuthStore()
  const [isChecking, setIsChecking] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('access_token')
      if (!token) {
        router.push('/platform/login')
        return
      }
      if (token && !user) {
        try {
          await fetchProfile()
        } catch {
          router.push('/platform/login')
          return
        }
      }
      setIsChecking(false)
    }
    checkAuth()
  }, [fetchProfile, router, user])

  useEffect(() => {
    if (!isChecking && !isAuthenticated) {
      router.push('/platform/login')
      return
    }
    if (!isChecking && requiredPlan && user) {
      const planHierarchy = { free: 0, pro: 1, enterprise: 2 }
      if (planHierarchy[user.plan] < planHierarchy[requiredPlan]) {
        router.push('/platform/billing?upgrade=true')
        return
      }
    }
    if (!isChecking && requiredRole && user) {
      if (requiredRole === 'admin' && user.role !== 'admin') {
        router.push('/platform/dashboard')
        return
      }
    }
  }, [isChecking, isAuthenticated, user, requiredPlan, requiredRole, router])

  if (isChecking || isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin" />
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) return null
  return <>{children}</>
}
```
