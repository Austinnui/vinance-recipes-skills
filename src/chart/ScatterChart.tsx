'use client'

import { useState } from 'react'

// ── ScatterChart ──────────────────────────────────────────────────────────────
// Pure SVG scatter / bubble chart. Multi-series, hover tooltip, configurable
// axes, optional size encoding (bubble chart), and regression line.

interface ScatterPoint {
  x: number
  y: number
  /** Optional: encodes bubble size */
  z?: number
  label?: string
}

interface ScatterSeries {
  name: string
  color: string
  points: ScatterPoint[]
}

interface ScatterChartProps {
  series: ScatterSeries[]
  /** X axis label */
  xLabel?: string
  /** Y axis label */
  yLabel?: string
  width?: number
  height?: number
  /** Number of grid lines per axis */
  gridLines?: number
  /** Show a simple linear regression line for each series */
  showRegression?: boolean
  className?: string
}

const PAD = { top: 20, right: 20, bottom: 48, left: 56 }

function linearRegression(pts: ScatterPoint[]) {
  const n = pts.length
  if (n < 2) return null
  const sumX = pts.reduce((s, p) => s + p.x, 0)
  const sumY = pts.reduce((s, p) => s + p.y, 0)
  const sumXY = pts.reduce((s, p) => s + p.x * p.y, 0)
  const sumX2 = pts.reduce((s, p) => s + p.x * p.x, 0)
  const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX)
  const intercept = (sumY - slope * sumX) / n
  return { slope, intercept }
}

export function ScatterChart({
  series,
  xLabel = 'X',
  yLabel = 'Y',
  width = 440,
  height = 300,
  gridLines = 5,
  showRegression = false,
  className = '',
}: ScatterChartProps) {
  const [tooltip, setTooltip] = useState<{ x: number; y: number; content: string } | null>(null)

  const allPts = series.flatMap(s => s.points)
  const xMin = Math.min(...allPts.map(p => p.x))
  const xMax = Math.max(...allPts.map(p => p.x))
  const yMin = Math.min(...allPts.map(p => p.y))
  const yMax = Math.max(...allPts.map(p => p.y))
  const zMax = Math.max(1, ...allPts.map(p => p.z ?? 1))

  const innerW = width  - PAD.left - PAD.right
  const innerH = height - PAD.top  - PAD.bottom

  const toSvgX = (v: number) => PAD.left + ((v - xMin) / (xMax - xMin || 1)) * innerW
  const toSvgY = (v: number) => PAD.top  + innerH - ((v - yMin) / (yMax - yMin || 1)) * innerH

  const xTicks = Array.from({ length: gridLines }, (_, i) => xMin + (i / (gridLines - 1)) * (xMax - xMin))
  const yTicks = Array.from({ length: gridLines }, (_, i) => yMin + (i / (gridLines - 1)) * (yMax - yMin))

  return (
    <div className={`relative inline-block ${className}`}>
      <svg width={width} height={height}>
        {/* Grid */}
        {xTicks.map((v, i) => (
          <line key={`gx${i}`} x1={toSvgX(v)} x2={toSvgX(v)} y1={PAD.top} y2={PAD.top + innerH} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        ))}
        {yTicks.map((v, i) => (
          <line key={`gy${i}`} x1={PAD.left} x2={PAD.left + innerW} y1={toSvgY(v)} y2={toSvgY(v)} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        ))}

        {/* Axes */}
        <line x1={PAD.left} x2={PAD.left + innerW} y1={PAD.top + innerH} y2={PAD.top + innerH} stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
        <line x1={PAD.left} x2={PAD.left} y1={PAD.top} y2={PAD.top + innerH} stroke="rgba(255,255,255,0.15)" strokeWidth="1" />

        {/* Tick labels */}
        {xTicks.map((v, i) => (
          <text key={`xl${i}`} x={toSvgX(v)} y={PAD.top + innerH + 18} textAnchor="middle" className="fill-gray-500" fontSize="10">
            {v % 1 === 0 ? v : v.toFixed(1)}
          </text>
        ))}
        {yTicks.map((v, i) => (
          <text key={`yl${i}`} x={PAD.left - 8} y={toSvgY(v)} textAnchor="end" dominantBaseline="middle" className="fill-gray-500" fontSize="10">
            {v % 1 === 0 ? v : v.toFixed(1)}
          </text>
        ))}

        {/* Axis labels */}
        <text x={PAD.left + innerW / 2} y={height - 4} textAnchor="middle" className="fill-gray-400" fontSize="11">{xLabel}</text>
        <text x={14} y={PAD.top + innerH / 2} textAnchor="middle" transform={`rotate(-90,14,${PAD.top + innerH / 2})`} className="fill-gray-400" fontSize="11">{yLabel}</text>

        {/* Series */}
        {series.map((s, si) => {
          const reg = showRegression ? linearRegression(s.points) : null
          return (
            <g key={si}>
              {/* Regression line */}
              {reg && (
                <line
                  x1={toSvgX(xMin)} x2={toSvgX(xMax)}
                  y1={toSvgY(reg.intercept + reg.slope * xMin)}
                  y2={toSvgY(reg.intercept + reg.slope * xMax)}
                  stroke={s.color} strokeWidth="1.5" strokeDasharray="4,4" opacity="0.5"
                />
              )}
              {/* Points */}
              {s.points.map((pt, pi) => {
                const r = pt.z ? 4 + (pt.z / zMax) * 12 : 5
                return (
                  <circle
                    key={pi}
                    cx={toSvgX(pt.x)} cy={toSvgY(pt.y)} r={r}
                    fill={`${s.color}90`} stroke={s.color} strokeWidth="1.5"
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={e => setTooltip({
                      x: toSvgX(pt.x), y: toSvgY(pt.y) - r - 8,
                      content: pt.label ?? `(${pt.x}, ${pt.y})${pt.z ? ` z=${pt.z}` : ''}`
                    })}
                    onMouseLeave={() => setTooltip(null)}
                  />
                )
              })}
            </g>
          )
        })}

        {/* Tooltip */}
        {tooltip && (
          <g>
            <rect x={tooltip.x - 50} y={tooltip.y - 14} width={100} height={22} rx={4} fill="#1a1a1a" stroke="rgba(255,255,255,0.1)" />
            <text x={tooltip.x} y={tooltip.y} textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="11">{tooltip.content}</text>
          </g>
        )}
      </svg>

      {/* Legend */}
      {series.length > 1 && (
        <div className="flex items-center gap-4 mt-2 justify-center">
          {series.map((s, i) => (
            <div key={i} className="flex items-center gap-1.5 text-xs text-gray-400">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: s.color }} />
              {s.name}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ScatterChart
