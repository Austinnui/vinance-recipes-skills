'use client'

import { ReactNode } from 'react'

// Standalone shimmer skeleton block
export function Shimmer({ className = '' }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-white/5 rounded ${className}`}>
      <div
        className="absolute inset-0 -translate-x-full"
        style={{ animation: 'shimmer 2s infinite' }}
      >
        <div className="h-full w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>
    </div>
  )
}

// Wrap content while loading
export function ShimmerWrapper({
  loading,
  children,
  fallback,
  className = '',
}: {
  loading: boolean
  children: ReactNode
  fallback?: ReactNode
  className?: string
}) {
  if (!loading) return <>{children}</>
  if (fallback) return <>{fallback}</>
  return <Shimmer className={`h-full w-full rounded ${className}`} />
}

// Pre-built skeleton patterns
export function TextSkeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: lines }).map((_, i) => (
        <Shimmer
          key={i}
          className={`h-4 rounded ${i === lines - 1 ? 'w-2/3' : 'w-full'}`}
        />
      ))}
    </div>
  )
}

export function CardSkeleton() {
  return (
    <div className="rounded-2xl border border-white/5 p-6 space-y-4">
      <Shimmer className="h-6 w-1/3 rounded" />
      <TextSkeleton lines={3} />
      <Shimmer className="h-10 w-1/2 rounded-full" />
    </div>
  )
}

export function AvatarSkeleton({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizeClass = { sm: 'w-8 h-8', md: 'w-10 h-10', lg: 'w-16 h-16' }[size]
  return <Shimmer className={`${sizeClass} rounded-full`} />
}
