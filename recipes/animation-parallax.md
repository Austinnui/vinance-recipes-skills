# Parallax Scroll

Multi-layer parallax scroll effect. Elements move at different speeds creating depth. Configurable layers, speed multipliers, and direction.

## Usage

```tsx
import { ParallaxLayer, ParallaxContainer } from '@/components/Parallax'

export default function HeroSection() {
  return (
    <ParallaxContainer className="h-screen relative overflow-hidden">
      <ParallaxLayer speed={0.2} className="absolute inset-0">
        <img src="/bg-far.jpg" className="w-full h-full object-cover" />
      </ParallaxLayer>
      <ParallaxLayer speed={0.5} className="absolute inset-0">
        <img src="/bg-mid.jpg" className="w-full h-full object-cover" />
      </ParallaxLayer>
      <ParallaxLayer speed={1} className="relative z-10 flex items-center justify-center">
        <h1 className="text-6xl font-bold text-white">Your Headline</h1>
      </ParallaxLayer>
    </ParallaxContainer>
  )
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `speed` | `number` | `0.5` | Scroll multiplier (0 = fixed, 1 = normal, >1 = fast) |
| `direction` | `'vertical' \| 'horizontal'` | `'vertical'` | Scroll axis |
| `className` | `string` | — | Wrapper class |

## Source

```tsx
'use client'
import { useEffect, useRef } from 'react'

interface ParallaxLayerProps {
  speed?: number
  direction?: 'vertical' | 'horizontal'
  className?: string
  children: React.ReactNode
}

export function ParallaxContainer({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>
}

export function ParallaxLayer({ speed = 0.5, direction = 'vertical', className, children }: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const handleScroll = () => {
      const offset = window.scrollY * (1 - speed)
      el.style.transform = direction === 'vertical'
        ? `translateY(${offset}px)`
        : `translateX(${offset}px)`
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [speed, direction])

  return <div ref={ref} className={className}>{children}</div>
}
```
