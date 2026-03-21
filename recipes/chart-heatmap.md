# Activity Heatmap

GitHub-style contribution heatmap grid. 52-week × 7-day layout, configurable color scale, tooltip on hover, week labels.

## Usage

```tsx
import { ActivityHeatmap } from '@/components/ActivityHeatmap'

// Pass a map of ISO date string → count
const activity = {
  '2025-01-05': 3,
  '2025-01-06': 7,
  '2025-01-12': 2,
  // ...
}

<ActivityHeatmap data={activity} weeks={52} />

// Custom color palette
<ActivityHeatmap
  data={activity}
  color="#7c3aed"
  levels={5}
  showMonthLabels
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `data` | `Record<string, number>` | required | Date → count map |
| `weeks` | `number` | `52` | Weeks to display |
| `color` | `string` | `'#7c3aed'` | Active cell color |
| `levels` | `number` | `4` | Intensity levels |
| `cellSize` | `number` | `12` | Cell size in px |
| `gap` | `number` | `2` | Gap between cells |
| `showMonthLabels` | `boolean` | `true` | Month name labels |
| `showTooltip` | `boolean` | `true` | Hover tooltip |

## Source

```tsx
'use client'
import { useMemo, useState } from 'react'

function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return { r, g, b }
}

export function ActivityHeatmap({ data, weeks = 52, color = '#7c3aed', levels = 4, cellSize = 12, gap = 2, showMonthLabels = true, showTooltip = true }: {
  data: Record<string, number>; weeks?: number; color?: string; levels?: number
  cellSize?: number; gap?: number; showMonthLabels?: boolean; showTooltip?: boolean
}) {
  const [tooltip, setTooltip] = useState<{ date: string; count: number; x: number; y: number } | null>(null)
  const { r, g, b } = hexToRgb(color)
  const maxVal = Math.max(1, ...Object.values(data))

  const grid = useMemo(() => {
    const today = new Date()
    const cells = []
    for (let w = weeks - 1; w >= 0; w--) {
      for (let d = 0; d < 7; d++) {
        const date = new Date(today)
        date.setDate(date.getDate() - (w * 7 + (6 - d)))
        const key = date.toISOString().slice(0, 10)
        cells.push({ key, date, count: data[key] ?? 0, w: weeks - 1 - w, d })
      }
    }
    return cells
  }, [data, weeks])

  const getColor = (count: number) => {
    if (count === 0) return 'rgba(255,255,255,0.04)'
    const intensity = Math.ceil((count / maxVal) * levels) / levels
    return `rgba(${r},${g},${b},${0.2 + intensity * 0.8})`
  }

  return (
    <div className="relative inline-block">
      <svg
        width={(cellSize + gap) * weeks}
        height={(cellSize + gap) * 7 + (showMonthLabels ? 18 : 0)}
      >
        {showMonthLabels && ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map((m, i) => (
          <text key={m} x={(i * (weeks / 12)) * (cellSize + gap)} y="10" fill="#6b7280" fontSize="8">{m}</text>
        ))}
        {grid.map(({ key, count, w, d }) => (
          <rect
            key={key}
            x={w * (cellSize + gap)}
            y={(showMonthLabels ? 16 : 0) + d * (cellSize + gap)}
            width={cellSize} height={cellSize}
            rx={2} fill={getColor(count)}
            style={{ cursor: showTooltip ? 'pointer' : 'default' }}
            onMouseEnter={(e) => showTooltip && setTooltip({ date: key, count, x: e.clientX, y: e.clientY })}
            onMouseLeave={() => setTooltip(null)}
          />
        ))}
      </svg>
      {tooltip && (
        <div className="fixed z-50 bg-gray-900 border border-white/10 rounded-lg px-2 py-1 text-xs text-white pointer-events-none"
          style={{ left: tooltip.x + 8, top: tooltip.y - 30 }}>
          {tooltip.count} contributions on {tooltip.date}
        </div>
      )}
    </div>
  )
}
```
