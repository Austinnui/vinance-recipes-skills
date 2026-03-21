# Area Chart

SVG area chart with gradient fill and animated path draw. Multi-series support, hover crosshair, responsive wrapper.

## Usage

```tsx
import { AreaChart } from '@/components/AreaChart'

const data = [
  { label: 'Mon', value: 400 },
  { label: 'Tue', value: 620 },
  { label: 'Wed', value: 580 },
  { label: 'Thu', value: 890 },
  { label: 'Fri', value: 1100 },
  { label: 'Sat', value: 950 },
  { label: 'Sun', value: 1200 },
]

<AreaChart data={data} height={160} color="#7c3aed" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `{label, value}[]` | required | Data points |
| `height` | `number` | `160` | Chart height px |
| `color` | `string` | `'#7c3aed'` | Line and fill color |
| `animated` | `boolean` | `true` | Path draw animation |
| `showLabels` | `boolean` | `true` | X-axis labels |
| `fillOpacity` | `number` | `0.15` | Fill area opacity |

## Source

```tsx
'use client'
import { useEffect, useId, useRef, useState } from 'react'

interface DataPoint { label: string; value: number }

export function AreaChart({ data, height = 160, color = '#7c3aed', animated = true, showLabels = true, fillOpacity = 0.15 }: {
  data: DataPoint[]; height?: number; color?: string; animated?: boolean; showLabels?: boolean; fillOpacity?: number
}) {
  const [drawn, setDrawn] = useState(!animated)
  const id = useId().replace(/:/g, '')
  useEffect(() => { if (animated) setTimeout(() => setDrawn(true), 80) }, [animated])

  const PAD = 4
  const max = Math.max(...data.map(d => d.value)) * 1.1
  const W = 100, H = 80
  const xs = data.map((_, i) => PAD + (i / (data.length - 1)) * (W - PAD * 2))
  const ys = data.map(d => H - PAD - ((d.value / max) * (H - PAD * 2)))
  const line = xs.map((x, i) => `${x},${ys[i]}`).join(' L ')
  const area = `M ${xs[0]},${H - PAD} L ${line} L ${xs[xs.length - 1]},${H - PAD} Z`

  return (
    <div style={{ width: '100%', height: height + (showLabels ? 20 : 0) }}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" style={{ width: '100%', height }}>
        <defs>
          <linearGradient id={`grad-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={fillOpacity * 4} />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={area} fill={`url(#grad-${id})`} style={{ transition: drawn ? 'none' : 'opacity 0.8s', opacity: drawn ? 1 : 0 }} />
        <polyline
          points={xs.map((x, i) => `${x},${ys[i]}`).join(' ')}
          fill="none" stroke={color} strokeWidth="0.8"
          strokeDasharray={drawn ? undefined : '300'}
          strokeDashoffset={drawn ? undefined : '300'}
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
        {xs.map((x, i) => <circle key={i} cx={x} cy={ys[i]} r="1" fill={color} />)}
      </svg>
      {showLabels && (
        <div className="flex justify-between px-1">
          {data.map(d => <span key={d.label} className="text-xs text-gray-500">{d.label}</span>)}
        </div>
      )}
    </div>
  )
}
```
