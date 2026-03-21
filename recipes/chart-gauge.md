# Gauge Chart

Semicircular gauge/speedometer. Configurable min/max/value, color zones (green/yellow/red), animated needle, center readout.

## Usage

```tsx
import { GaugeChart } from '@/components/GaugeChart'

<GaugeChart value={72} min={0} max={100} label="Performance Score" />

// Custom color zones
<GaugeChart
  value={3200}
  min={0} max={5000}
  label="RPM"
  zones={[
    { to: 2000, color: '#22c55e' },
    { to: 4000, color: '#eab308' },
    { to: 5000, color: '#ef4444' },
  ]}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `number` | required | Current value |
| `min` | `number` | `0` | Minimum value |
| `max` | `number` | `100` | Maximum value |
| `label` | `string` | — | Label below readout |
| `size` | `number` | `200` | SVG diameter |
| `zones` | `{to, color}[]` | green/yellow/red | Color zones |
| `animated` | `boolean` | `true` | Needle animation |

## Source

```tsx
'use client'
import { useEffect, useState } from 'react'

interface Zone { to: number; color: string }

const DEFAULT_ZONES: Zone[] = [
  { to: 60,  color: '#22c55e' },
  { to: 80,  color: '#eab308' },
  { to: 100, color: '#ef4444' },
]

export function GaugeChart({ value, min = 0, max = 100, label, size = 200, zones = DEFAULT_ZONES, animated = true }: {
  value: number; min?: number; max?: number; label?: string; size?: number; zones?: Zone[]; animated?: boolean
}) {
  const [displayVal, setDisplayVal] = useState(animated ? min : value)
  useEffect(() => { setTimeout(() => setDisplayVal(value), 100) }, [value])

  const pct = (displayVal - min) / (max - min)
  const angle = -180 + pct * 180
  const cx = size / 2, cy = size * 0.7, r = size * 0.35
  const activeColor = zones.find(z => displayVal <= z.to)?.color ?? zones[zones.length - 1].color

  const arcPath = (from: number, to: number) => {
    const a1 = (from / 180) * Math.PI + Math.PI
    const a2 = (to  / 180) * Math.PI + Math.PI
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1)
    const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2)
    return `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`
  }

  return (
    <div className="inline-flex flex-col items-center">
      <svg width={size} height={size * 0.75}>
        {/* track */}
        <path d={arcPath(0, 180)} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={size * 0.08} strokeLinecap="round" />
        {/* filled arc */}
        <path d={arcPath(0, pct * 180)} fill="none" stroke={activeColor} strokeWidth={size * 0.08} strokeLinecap="round"
          style={{ transition: animated ? 'all 1s ease' : 'none' }} />
        {/* needle */}
        <line
          x1={cx} y1={cy}
          x2={cx + (r - size * 0.04) * Math.cos((angle / 180) * Math.PI)}
          y2={cy + (r - size * 0.04) * Math.sin((angle / 180) * Math.PI)}
          stroke="white" strokeWidth="1.5" strokeLinecap="round"
          style={{ transition: animated ? 'all 1s ease' : 'none' }}
        />
        <circle cx={cx} cy={cy} r={size * 0.03} fill="white" />
        {/* center readout */}
        <text x={cx} y={cy - size * 0.08} textAnchor="middle" fill="white" fontSize={size * 0.12} fontWeight="bold">
          {Math.round(displayVal)}
        </text>
        {label && <text x={cx} y={cy + size * 0.06} textAnchor="middle" fill="#9ca3af" fontSize={size * 0.06}>{label}</text>}
      </svg>
    </div>
  )
}
```
