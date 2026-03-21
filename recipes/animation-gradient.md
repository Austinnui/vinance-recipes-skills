# Animated Gradient

Soft animated mesh/aurora gradient background. Configurable color stops, speed, and blur. Zero dependencies — pure CSS + React.

## Usage

```tsx
import { AnimatedGradient } from '@/components/AnimatedGradient'

// Full-screen hero background
<AnimatedGradient className="fixed inset-0 -z-10" />

// Custom colors
<AnimatedGradient
  colors={['#7c3aed', '#2563eb', '#0ea5e9']}
  speed="slow"
  blur={80}
  className="absolute inset-0 rounded-2xl"
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `colors` | `string[]` | purple/blue/cyan | CSS color values |
| `speed` | `'slow' \| 'normal' \| 'fast'` | `'normal'` | Animation speed |
| `blur` | `number` | `60` | Blur amount in px |
| `opacity` | `number` | `0.8` | Overall opacity |
| `className` | `string` | — | Wrapper class |

## Source

```tsx
interface AnimatedGradientProps {
  colors?: string[]
  speed?: 'slow' | 'normal' | 'fast'
  blur?: number
  opacity?: number
  className?: string
}

const SPEEDS = { slow: '12s', normal: '6s', fast: '3s' }
const DEFAULT_COLORS = ['#7c3aed', '#2563eb', '#0ea5e9', '#6366f1']

export function AnimatedGradient({
  colors = DEFAULT_COLORS, speed = 'normal', blur = 60, opacity = 0.8, className,
}: AnimatedGradientProps) {
  const duration = SPEEDS[speed]
  return (
    <div className={`overflow-hidden ${className ?? ''}`} style={{ opacity }}>
      {colors.map((color, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: '60%', height: '60%',
            borderRadius: '50%',
            background: color,
            filter: `blur(${blur}px)`,
            animation: `drift-${i % 3} ${duration} ease-in-out infinite alternate`,
            top: `${(i * 30) % 60}%`,
            left: `${(i * 25) % 60}%`,
            opacity: 0.6,
          }}
        />
      ))}
      <style>{`
        @keyframes drift-0 { to { transform: translate(30px, -20px) scale(1.1); } }
        @keyframes drift-1 { to { transform: translate(-25px, 30px) scale(0.9); } }
        @keyframes drift-2 { to { transform: translate(20px, 25px) scale(1.05); } }
      `}</style>
    </div>
  )
}
```
