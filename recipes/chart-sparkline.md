# Sparkline

Compact inline sparkline for tables and dashboards. Line and bar variants, color, no axes, minimal markup.

## Usage

```tsx
import { Sparkline } from '@/components/Sparkline'

// In a table cell
<Sparkline values={[12, 8, 15, 10, 18, 14, 20]} width={80} height={24} />

// Bar variant
<Sparkline values={[3, 7, 5, 9, 6, 8]} variant="bar" color="#22c55e" />

// With trend indicator
<Sparkline values={[10, 12, 9, 15, 18]} showTrend />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `values` | `number[]` | required | Data values |
| `width` | `number` | `80` | Width in px |
| `height` | `number` | `24` | Height in px |
| `variant` | `'line' \| 'bar'` | `'line'` | Chart type |
| `color` | `string` | `'#7c3aed'` | Primary color |
| `showTrend` | `boolean` | `false` | Arrow trend indicator |

## Source

```tsx
interface SparklineProps {
  values: number[]; width?: number; height?: number
  variant?: 'line' | 'bar'; color?: string; showTrend?: boolean
}

export function Sparkline({ values, width = 80, height = 24, variant = 'line', color = '#7c3aed', showTrend = false }: SparklineProps) {
  const min = Math.min(...values), max = Math.max(...values)
  const norm = (v: number) => max === min ? 0.5 : (v - min) / (max - min)
  const trend = values[values.length - 1] > values[0]

  if (variant === 'bar') {
    const bw = width / values.length - 1
    return (
      <span className="inline-flex items-end gap-px" style={{ width, height }}>
        {values.map((v, i) => (
          <span key={i} style={{ width: bw, height: `${norm(v) * 100}%`, background: color, opacity: 0.6 + norm(v) * 0.4 }} />
        ))}
      </span>
    )
  }

  const pts = values.map((v, i) => `${(i / (values.length - 1)) * width},${height - norm(v) * height}`)
  return (
    <span className="inline-flex items-center gap-1">
      <svg width={width} height={height}>
        <polyline points={pts.join(' ')} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {showTrend && (
        <span style={{ color: trend ? '#22c55e' : '#ef4444', fontSize: 10 }}>{trend ? '↑' : '↓'}</span>
      )}
    </span>
  )
}
```
