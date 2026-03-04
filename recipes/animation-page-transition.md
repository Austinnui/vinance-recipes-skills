# Page Transition

Route change loading bar and fade transition for Next.js App Router. Shows a gradient progress bar across the top of the screen on every navigation, plus a subtle content fade. Also exports `LoadingSpinner`, `Skeleton`, and `PageLoader`.

## Dependencies
- Next.js App Router (`usePathname`)
- Tailwind CSS

## Usage

Wrap your root layout content:

```tsx
// app/layout.tsx
import PageTransition from '@/components/PageTransition'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  )
}
```

Standalone loading components:

```tsx
import { LoadingSpinner, Skeleton, PageLoader } from '@/components/PageTransition'

<LoadingSpinner size="md" />          // sm | md | lg
<Skeleton className="h-4 w-48" />    // pulse skeleton block
{isLoading && <PageLoader />}         // full-screen loader with "D" logo
```

## Source

```tsx
'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [isLoading, setIsLoading] = useState(true)
  const [displayChildren, setDisplayChildren] = useState(children)

  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => {
      setDisplayChildren(children)
      setIsLoading(false)
    }, 100)
    return () => clearTimeout(timer)
  }, [pathname, children])

  return (
    <>
      {/* Top loading bar */}
      <div
        className={`fixed top-0 left-0 h-[2px] bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 z-[9999] transition-all duration-300 ease-out ${
          isLoading ? 'w-[70%] opacity-100' : 'w-full opacity-0'
        }`}
      />
      {/* Content fade */}
      <div className={`transition-opacity duration-300 ${isLoading ? 'opacity-90' : 'opacity-100'}`}>
        {displayChildren}
      </div>
    </>
  )
}

// ── LoadingSpinner ────────────────────────────────────────────────────────────

export function LoadingSpinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' }
  return (
    <div className={`${sizeClasses[size]} relative`}>
      <div className="absolute inset-0 rounded-full border-2 border-white/10" />
      <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-white animate-spin" />
    </div>
  )
}

// ── Skeleton ──────────────────────────────────────────────────────────────────

export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse bg-white/5 rounded ${className}`} />
}

// ── PageLoader ────────────────────────────────────────────────────────────────

export function PageLoader() {
  return (
    <div className="fixed inset-0 bg-black z-[9999] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-white to-gray-400 animate-pulse" />
          <div className="absolute inset-2 rounded-lg bg-black flex items-center justify-center">
            <span className="text-2xl font-bold text-white">D</span>
          </div>
        </div>
        <div className="flex items-center gap-1 text-gray-400">
          <span>Loading</span>
          <span className="flex gap-1">
            {[0, 150, 300].map((delay) => (
              <span key={delay} className="animate-bounce" style={{ animationDelay: `${delay}ms` }}>.</span>
            ))}
          </span>
        </div>
      </div>
    </div>
  )
}
```
