# Simple Bar Chart

CSS-based bar chart for quick data visualization without chart libraries.

## Usage

```tsx
<SimpleBarChart data={[
  { label: 'Jan', value: 80 },
  { label: 'Feb', value: 120 },
  { label: 'Mar', value: 90 }
]} maxValue={150} />
```

## Source

```tsx
'use client'

interface BarItem { label: string; value: number }

export function SimpleBarChart({ data, maxValue }: { data: BarItem[]; maxValue?: number }) {
  const max = maxValue ?? Math.max(...data.map(d => d.value))
  return (
    <div className="flex items-end gap-2 h-32">
      {data.map(({ label, value }) => (
        <div key={label} className="flex-1 flex flex-col items-center gap-2">
          <div className="w-full bg-white/10 rounded-t overflow-hidden" style={{ height: `${(value / max) * 100}%` }}>
            <div className="h-full bg-gradient-to-t from-purple-600 to-blue-500 rounded-t transition-all duration-500" />
          </div>
          <span className="text-xs text-gray-500">{label}</span>
        </div>
      ))}
    </div>
  )
}
```
