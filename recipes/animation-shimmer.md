# Shimmer Effect

Shimmer skeleton loading effect for content placeholders. A sweep animation glides across the element creating a metallic sheen. Works as a wrapper or standalone skeleton block.

## Dependencies
- Tailwind CSS (with custom keyframe)

## Setup — globals.css

Add this keyframe once in your global CSS:

```css
@keyframes shimmer {
  100% { transform: translateX(100%); }
}
```

## Usage

```tsx
import { Shimmer, ShimmerWrapper } from '@/components/Shimmer'

// Standalone skeleton block
<Shimmer className="h-4 w-48 rounded" />
<Shimmer className="h-24 w-full rounded-lg" />

// Wrap any content that is loading
<ShimmerWrapper loading={isLoading}>
  <p>Content that shows when loaded</p>
</ShimmerWrapper>
```

## Source

Create `frontend/components/Shimmer.tsx`:

```tsx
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
```

Add to `globals.css`:

```css
@keyframes shimmer {
  100% { transform: translateX(100%); }
}
```
