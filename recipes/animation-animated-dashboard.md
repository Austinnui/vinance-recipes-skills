# Animated Dashboard

A self-contained animated marketing dashboard mockup with brand rankings, an SVG line chart that draws itself point-by-point, animated tab switching, and pulsing rank rows. Used as a visual hero element on landing pages.

## Dependencies
- React (`useState`, `useEffect`, `useCallback`)
- Tailwind CSS

## Usage

```tsx
import AnimatedDashboard from '@/components/AnimatedDashboard'

// Drop into any section as a visual demo
<div className="w-full max-w-2xl mx-auto">
  <AnimatedDashboard />
</div>
```

The component is fully self-contained — no props required, no external data needed. It resets and replays its animations automatically on a loop.

## What It Shows

- **Brand Ranking List** — 6 brand rows with icons, rank, score, and delta indicator
- **Animated SVG Line Chart** — draws each data point on a staggered interval
- **Animated Counter** — visibility score counts up from 0
- **Tab Switcher** — Last 7 days / 30 days / 90 days
- **Pulse Animation** — highlights rows in sequence

## Architecture

```
AnimatedDashboard
├── BrandIcons (map of brand SVG components)
├── brandRankings (static data array)
├── chartPoints (number[] for the line chart)
├── resetAnimations() — resets all animation state
├── useEffect: counter animation for visibility score
├── useEffect: add chart points one by one
├── useEffect: cycle pulseIndex to highlight rows
└── JSX: two-panel layout (rankings left | chart right)
```

## Source

See `frontend/components/AnimatedDashboard.tsx` (442 lines) for the complete implementation. Key patterns:

```tsx
// Counting animation
useEffect(() => {
  if (!isAnimating) return
  const target = 89.8
  const step = target / 60
  const timer = setInterval(() => {
    setVisibilityScore((prev) => {
      if (prev >= target) { clearInterval(timer); return target }
      return Math.min(prev + step, target)
    })
  }, 16)
  return () => clearInterval(timer)
}, [isAnimating])

// Progressive chart draw
useEffect(() => {
  if (!isAnimating) return
  let i = 0
  const timer = setInterval(() => {
    if (i >= chartPoints.length) { clearInterval(timer); return }
    setAnimatedPoints((prev) => [...prev, chartPoints[i]])
    i++
  }, 120)
  return () => clearInterval(timer)
}, [isAnimating])

// SVG polyline from points array
const polylinePoints = animatedPoints
  .map((y, x) => `${(x / (chartPoints.length - 1)) * 280},${80 - (y / 100) * 70}`)
  .join(' ')
```
