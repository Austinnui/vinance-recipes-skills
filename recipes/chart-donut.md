# Donut Chart

Interactive SVG donut/ring chart. Click-to-highlight segment, animated draw, center label slot, legend. No library required.

## Usage

```tsx
import { DonutChart } from '@/components/DonutChart'

const segments = [
  { label: 'React',   value: 45, color: '#7c3aed' },
  { label: 'Vue',     value: 25, color: '#2563eb' },
  { label: 'Angular', value: 20, color: '#0ea5e9' },
  { label: 'Other',   value: 10, color: '#64748b' },
]

<DonutChart
  segments={segments}
  size={200}
  thickness={40}
  centerLabel="Tech Stack"
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `segments` | `{label, value, color}[]` | required | Donut segments |
| `size` | `number` | `200` | SVG size in px |
| `thickness` | `number` | `40` | Ring thickness in px |
| `centerLabel` | `string` | — | Text in the center hole |
| `animated` | `boolean` | `true` | Draw animation on mount |
| `showLegend` | `boolean` | `true` | Colour legend below |

## Source

```tsx
'use client'
import { useState } from 'react'

interface Segment { label: string; value: number; color: string }

export function DonutChart({ segments, size = 200, thickness = 40, centerLabel, showLegend = true }: {
  segments: Segment[]; size?: number; thickness?: number; centerLabel?: string; showLegend?: boolean
}) {
  const [active, setActive] = useState<number | null>(null)
  const r = (size / 2) - thickness / 2
  const circ = 2 * Math.PI * r
  const total = segments.reduce((s, d) => s + d.value, 0)

  let offset = 0
  const arcs = segments.map((seg, i) => {
    const frac = seg.value / total
    const dash = circ * frac
    const arc = { dash, offset: circ * offset, seg, i }
    offset += frac
    return arc
  })

  return (
    <div className="inline-flex flex-col items-center gap-4">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
          {arcs.map(({ dash, offset: off, seg, i }) => (
            <circle
              key={i}
              cx={size / 2} cy={size / 2} r={r}
              fill="none"
              stroke={seg.color}
              strokeWidth={active === i ? thickness + 4 : thickness}
              strokeDasharray={`${dash} ${circ - dash}`}
              strokeDashoffset={-off * circ / circ + circ - off}
              style={{ cursor: 'pointer', transition: 'stroke-width 0.2s' }}
              onClick={() => setActive(active === i ? null : i)}
            />
          ))}
        </svg>
        {centerLabel && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
            {active !== null ? (
              <>
                <div className="text-xl font-bold text-white">{segments[active].value}</div>
                <div className="text-xs text-gray-400">{segments[active].label}</div>
              </>
            ) : (
              <div className="text-xs text-gray-400">{centerLabel}</div>
            )}
          </div>
        )}
      </div>
      {showLegend && (
        <div className="flex flex-wrap gap-3 justify-center">
          {segments.map((seg, i) => (
            <div key={i} className="flex items-center gap-1.5 text-xs text-gray-400 cursor-pointer" onClick={() => setActive(active === i ? null : i)}>
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: seg.color }} />
              {seg.label}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
```
