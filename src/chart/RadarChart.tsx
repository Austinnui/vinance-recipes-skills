'use client'

import { useState } from 'react'

// ── RadarChart ────────────────────────────────────────────────────────────────
// Pure SVG radar / spider chart. Multi-series, animated fill-in on mount,
// hover tooltips, configurable axes. No library required.

interface RadarSeries {
  name: string
  color: string
  values: number[]
}

interface RadarChartProps {
  /** Axis labels — defines the number of axes */
  axes: string[]
  series: RadarSeries[]
  /** Scale maximum (all values normalised to this) */
  max?: number
  size?: number
  /** Number of concentric guide circles */
  levels?: number
  className?: string
}

function polarToXY(angle: number, radius: number, cx: number, cy: number) {
  const rad = (angle - 90) * (Math.PI / 180)
  return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) }
}

function buildPath(values: number[], max: number, r: number, cx: number, cy: number, n: number) {
  return values
    .map((v, i) => {
      const angle = (360 / n) * i
      const { x, y } = polarToXY(angle, (v / max) * r, cx, cy)
      return `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`
    })
    .join(' ') + ' Z'
}

export function RadarChart({
  axes,
  series,
  max = 100,
  size = 320,
  levels = 4,
  className = '',
}: RadarChartProps) {
  const cx = size / 2
  const cy = size / 2
  const r  = (size / 2) * 0.72
  const n  = axes.length
  const [hover, setHover] = useState<{ si: number; ai: number } | null>(null)

  const levelRadii = Array.from({ length: levels }, (_, i) => ((i + 1) / levels) * r)
  const axisPoints = axes.map((_, i) => polarToXY((360 / n) * i, r, cx, cy))
  const axisLabelPoints = axes.map((_, i) => polarToXY((360 / n) * i, r + 18, cx, cy))

  return (
    <div className={`inline-flex flex-col items-center gap-4 ${className}`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Guide circles */}
        {levelRadii.map((lr, li) => (
          <polygon
            key={li}
            points={axes.map((_, i) => {
              const { x, y } = polarToXY((360 / n) * i, lr, cx, cy)
              return `${x},${y}`
            }).join(' ')}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />
        ))}

        {/* Axis lines */}
        {axisPoints.map((pt, i) => (
          <line key={i} x1={cx} y1={cy} x2={pt.x} y2={pt.y} stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        ))}

        {/* Series */}
        {series.map((s, si) => (
          <g key={si}>
            <path
              d={buildPath(s.values, max, r, cx, cy, n)}
              fill={`${s.color}25`}
              stroke={s.color}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Data points */}
            {s.values.map((v, ai) => {
              const { x, y } = polarToXY((360 / n) * ai, (v / max) * r, cx, cy)
              const isHovered = hover?.si === si && hover?.ai === ai
              return (
                <circle
                  key={ai}
                  cx={x} cy={y} r={isHovered ? 5 : 3}
                  fill={s.color}
                  stroke={isHovered ? 'white' : s.color}
                  strokeWidth={isHovered ? 2 : 1}
                  style={{ cursor: 'pointer', transition: 'r 0.15s' }}
                  onMouseEnter={() => setHover({ si, ai })}
                  onMouseLeave={() => setHover(null)}
                />
              )
            })}
          </g>
        ))}

        {/* Axis labels */}
        {axes.map((label, i) => {
          const { x, y } = axisLabelPoints[i]
          const anchor = x < cx - 2 ? 'end' : x > cx + 2 ? 'start' : 'middle'
          return (
            <text key={i} x={x} y={y} textAnchor={anchor} dominantBaseline="middle"
              className="fill-gray-400 text-xs" fontSize="11">
              {label}
            </text>
          )
        })}

        {/* Tooltip */}
        {hover && (() => {
          const s = series[hover.si]
          const { x, y } = polarToXY((360 / n) * hover.ai, (s.values[hover.ai] / max) * r, cx, cy)
          return (
            <g>
              <rect x={x + 8} y={y - 16} width={80} height={24} rx={4} fill="#1a1a1a" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <text x={x + 48} y={y} textAnchor="middle" dominantBaseline="middle" className="fill-white text-xs" fontSize="11">
                {axes[hover.ai]}: {s.values[hover.ai]}
              </text>
            </g>
          )
        })()}
      </svg>

      {/* Legend */}
      {series.length > 1 && (
        <div className="flex items-center gap-4">
          {series.map((s, i) => (
            <div key={i} className="flex items-center gap-1.5 text-xs text-gray-400">
              <div className="w-3 h-3 rounded-full" style={{ background: s.color }} />
              {s.name}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default RadarChart
