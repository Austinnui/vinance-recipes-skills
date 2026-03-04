# Loading Components

Three loading primitives: `LoadingSpinner` (spinning ring), `Skeleton` (pulse block), and `PageLoader` (full-screen branded loader). All exported from `PageTransition.tsx`.

## Dependencies
- Tailwind CSS

## Usage

```tsx
import { LoadingSpinner, Skeleton, PageLoader } from '@/components/PageTransition'

// Inline spinner (sizes: sm | md | lg)
<LoadingSpinner size="md" />

// Skeleton placeholder blocks
<Skeleton className="h-4 w-48 rounded" />
<Skeleton className="h-32 w-full rounded-xl" />

// Full-screen loader while page bootstraps
{!isInitialized && <PageLoader />}
```

## Source

```tsx
// LoadingSpinner
export function LoadingSpinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' }
  return (
    <div className={`${sizeClasses[size]} relative`}>
      <div className="absolute inset-0 rounded-full border-2 border-white/10" />
      <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-white animate-spin" />
    </div>
  )
}

// Skeleton
export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse bg-white/5 rounded ${className}`} />
}

// PageLoader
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

These are all exported from `frontend/components/PageTransition.tsx`. See that recipe for the full file.
