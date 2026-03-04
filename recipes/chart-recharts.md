# Recharts Chart

Generic chart wrapper supporting `line`, `bar`, and `pie` chart types. Built on [recharts](https://recharts.org), fully responsive via `ResponsiveContainer`.

## Dependencies
- `recharts` (`npm install recharts`)
- React

## Usage

```tsx
import Chart from '@/components/Chart'

const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
]

// Line chart
<Chart type="line" data={data} dataKey="value" xKey="name" height={300} />

// Bar chart
<Chart type="bar" data={data} dataKey="value" colors={['#8b5cf6']} />

// Pie chart
<Chart type="pie" data={data} dataKey="value" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| type | `'line' \| 'bar' \| 'pie'` | — | Chart type |
| data | `any[]` | — | Data array |
| dataKey | `string` | `'value'` | Key for the value field |
| xKey | `string` | `'name'` | Key for the x-axis / pie label |
| height | `number` | `300` | Chart height in px |
| colors | `string[]` | (preset) | Array of hex colors |

## Source

```tsx
'use client'

import {
  LineChart, Line,
  BarChart, Bar,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer,
} from 'recharts'

interface ChartProps {
  type: 'line' | 'bar' | 'pie'
  data: any[]
  dataKey?: string
  xKey?: string
  height?: number
  colors?: string[]
}

const COLORS = ['#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']

export default function Chart({
  type, data, dataKey = 'value', xKey = 'name', height = 300, colors = COLORS,
}: ChartProps) {
  if (type === 'line') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={xKey} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey={dataKey} stroke={colors[0]} strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    )
  }

  if (type === 'bar') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={xKey} />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey={dataKey} fill={colors[0]} />
        </BarChart>
      </ResponsiveContainer>
    )
  }

  if (type === 'pie') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            outerRadius={80}
            dataKey={dataKey}
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    )
  }

  return null
}
```

## Multi-Series Line Chart

For multiple data series, extend with more `<Line>` elements:

```tsx
<LineChart data={data}>
  <XAxis dataKey="name" />
  <YAxis />
  <Tooltip />
  <Legend />
  <Line dataKey="revenue"  stroke="#8b5cf6" />
  <Line dataKey="expenses" stroke="#ef4444" />
</LineChart>
```
