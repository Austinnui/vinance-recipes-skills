# Toast / Alert Notification

Non-blocking toast notification system with a global context provider. Supports 4 types (success, error, warning, info), configurable duration, and stacks multiple toasts. Zero dependencies beyond React.

## Dependencies
- React (`createContext`, `useState`, `useCallback`)
- Tailwind CSS

## Setup

Wrap your root layout:

```tsx
// app/layout.tsx
import { ToastProvider } from '@/components/Toast'

export default function Layout({ children }) {
  return <ToastProvider>{children}</ToastProvider>
}
```

## Usage

```tsx
import { useToast } from '@/components/Toast'

const { toast } = useToast()

toast.success('Saved successfully!')
toast.error('Something went wrong.')
toast.warning('You are almost at the limit.')
toast.info('New version available.')

// Custom duration (ms)
toast.success('Done!', { duration: 5000 })
```

## Source

Create `frontend/components/Toast.tsx`:

```tsx
'use client'

import { createContext, useContext, useState, useCallback, ReactNode } from 'react'

type ToastType = 'success' | 'error' | 'warning' | 'info'

interface ToastItem {
  id: string
  type: ToastType
  message: string
  duration: number
}

interface ToastContextType {
  toast: {
    success: (msg: string, opts?: { duration?: number }) => void
    error:   (msg: string, opts?: { duration?: number }) => void
    warning: (msg: string, opts?: { duration?: number }) => void
    info:    (msg: string, opts?: { duration?: number }) => void
  }
}

const ToastContext = createContext<ToastContextType | null>(null)

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>')
  return ctx
}

const icons: Record<ToastType, string> = {
  success: '✓',
  error:   '✕',
  warning: '⚠',
  info:    'ℹ',
}

const styles: Record<ToastType, string> = {
  success: 'bg-green-500/10 border-green-500/30 text-green-400',
  error:   'bg-red-500/10   border-red-500/30   text-red-400',
  warning: 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400',
  info:    'bg-blue-500/10  border-blue-500/30  text-blue-400',
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const addToast = useCallback(
    (type: ToastType, message: string, { duration = 3500 }: { duration?: number } = {}) => {
      const id = `${Date.now()}-${Math.random()}`
      setToasts((prev) => [...prev, { id, type, message, duration }])
      setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), duration)
    },
    []
  )

  const toast = {
    success: (msg: string, opts?: { duration?: number }) => addToast('success', msg, opts ?? {}),
    error:   (msg: string, opts?: { duration?: number }) => addToast('error',   msg, opts ?? {}),
    warning: (msg: string, opts?: { duration?: number }) => addToast('warning', msg, opts ?? {}),
    info:    (msg: string, opts?: { duration?: number }) => addToast('info',    msg, opts ?? {}),
  }

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {/* Toast container */}
      <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-2 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-xl shadow-xl
              pointer-events-auto animate-in slide-in-from-bottom-4 duration-300
              ${styles[t.type]}`}
          >
            <span className="text-base font-bold">{icons[t.type]}</span>
            <span className="text-sm font-medium text-white/90">{t.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
```

## Tailwind animate-in

If `animate-in` / `slide-in-from-bottom-4` classes are not available, add `tailwindcss-animate` plugin or replace with:

```tsx
className={`... transition-all duration-300`}
```
