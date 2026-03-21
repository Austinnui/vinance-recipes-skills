# Float & Hover

Smooth floating hover lift for cards and buttons. FloatCard, HoverScale, and PulseRing variants. GPU-accelerated CSS transform.

## Usage

```tsx
import { FloatCard, HoverScale, PulseRing } from '@/components/Float'

// Card with shadow lift on hover
<FloatCard>
  <div className="p-6">Your card content</div>
</FloatCard>

// Scale up on hover (buttons, icons)
<HoverScale scale={1.05}>
  <button>Click me</button>
</HoverScale>

// Pulsing ring around an element
<PulseRing color="#7c3aed">
  <div className="w-12 h-12 rounded-full bg-purple-600" />
</PulseRing>
```

## Props

### FloatCard
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `liftY` | `number` | `-6` | Vertical lift in px |
| `shadow` | `string` | `'0 20px 40px rgba(0,0,0,0.3)'` | Hover shadow |
| `duration` | `number` | `200` | Transition ms |

### HoverScale
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `scale` | `number` | `1.05` | Scale factor on hover |

### PulseRing
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `color` | `string` | `'#7c3aed'` | Ring color |
| `size` | `number` | `8` | Ring spread in px |

## Source

```tsx
'use client'
import { useState } from 'react'

export function FloatCard({ children, liftY = -6, shadow = '0 20px 40px rgba(0,0,0,0.3)', duration = 200, className }: {
  children: React.ReactNode; liftY?: number; shadow?: string; duration?: number; className?: string
}) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        transform: hovered ? `translateY(${liftY}px)` : 'translateY(0)',
        boxShadow: hovered ? shadow : 'none',
        transition: `transform ${duration}ms ease, box-shadow ${duration}ms ease`,
        willChange: 'transform',
      }}
      className={className}
    >
      {children}
    </div>
  )
}

export function HoverScale({ children, scale = 1.05, className }: {
  children: React.ReactNode; scale?: number; className?: string
}) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ transform: hovered ? `scale(${scale})` : 'scale(1)', transition: '150ms ease', willChange: 'transform' }}
      className={className}
    >
      {children}
    </div>
  )
}

export function PulseRing({ children, color = '#7c3aed', size = 8, className }: {
  children: React.ReactNode; color?: string; size?: number; className?: string
}) {
  return (
    <div className={`relative inline-flex ${className ?? ''}`}>
      {children}
      <span style={{
        position: 'absolute', inset: -size, borderRadius: 'inherit',
        border: `2px solid ${color}`, animation: 'pulse-ring 2s ease-out infinite', opacity: 0,
      }} />
      <style>{`@keyframes pulse-ring { 0%{transform:scale(.9);opacity:.8} 100%{transform:scale(1.3);opacity:0} }`}</style>
    </div>
  )
}
```
