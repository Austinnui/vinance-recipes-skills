'use client'
import { useEffect, useRef, useState } from 'react'

interface DataPoint { label: string; value: number }

export function LineChart({ data, height = 200, color = '#7c3aed', animated = true, showDots = true, showGrid = true }: {
  data: DataPoint[]; height?: number; color?: string; animated?: boolean; showDots?: boolean; showGrid?: boolean
}) {
  const [drawn, setDrawn] = useState(!animated)
  useEffect(() => { if (animated) setTimeout(() => setDrawn(true), 100) }, [animated])

  const max = Math.max(...data.map(d => d.value))
  const w = 100 / (data.length - 1)
  const pts = data.map((d, i) => `${i * w},${100 - (d.value / max) * 90}`)
  const path = `M ${pts.join(' L ')}`

  return (
    <div style={{ width: '100%', height }} className="relative">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
        {showGrid && [25, 50, 75].map(y => (
          <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" />
        ))}
        {/* fill */}
        <path
          d={`${path} L ${(data.length - 1) * w},100 L 0,100 Z`}
          fill={color} opacity="0.1"
          style={{ transition: drawn ? 'none' : 'opacity 1s ease', opacity: drawn ? 0.1 : 0 }}
        />
        {/* line */}
        <path
          d={path} fill="none" stroke={color} strokeWidth="0.8"
          strokeDasharray={drawn ? 'none' : '200'} strokeDashoffset={drawn ? '0' : '200'}
          style={{ transition: 'stroke-dashoffset 1s ease' }}
        />
        {showDots && data.map((d, i) => (
          <circle key={i} cx={i * w} cy={100 - (d.value / max) * 90} r="1.2" fill={color} />
        ))}
      </svg>
      <div className="flex justify-between mt-1">
        {data.map(d => <span key={d.label} className="text-xs text-gray-500">{d.label}</span>)}
      </div>
    </div>
  )
}
