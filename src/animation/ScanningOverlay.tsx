'use client'

import { useEffect, useRef, useState } from 'react'

// ── ScanningOverlay ───────────────────────────────────────────────────────────
// AI/QR scanning effect overlay: animated scan line, corner brackets,
// pulsing dot, and optional "analyzing" status text.
// Web equivalent of ShipSwift's SWScanningOverlay.

interface ScanningOverlayProps {
  /** Whether the scanning animation is active */
  active?: boolean
  /** Status message shown below the frame */
  status?: string
  /** Color accent */
  color?: string
  /** Width of the scan viewport in px (default fills parent) */
  width?: number | string
  /** Height of the scan viewport in px */
  height?: number | string
  /** Show corner bracket decorations */
  showCorners?: boolean
  /** Show animated scan line */
  showScanLine?: boolean
  className?: string
}

export function ScanningOverlay({
  active = true,
  status,
  color = '#22c55e',
  width = '100%',
  height = 300,
  showCorners = true,
  showScanLine = true,
  className = '',
}: ScanningOverlayProps) {
  const [scanPos, setScanPos] = useState(0)
  const animRef = useRef<number>(0)
  const dirRef  = useRef(1)

  useEffect(() => {
    if (!active || !showScanLine) return
    let pos = 0
    const tick = () => {
      pos += dirRef.current * 0.5
      if (pos >= 100) { pos = 100; dirRef.current = -1 }
      if (pos <= 0)   { pos = 0;   dirRef.current =  1 }
      setScanPos(pos)
      animRef.current = requestAnimationFrame(tick)
    }
    animRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(animRef.current)
  }, [active, showScanLine])

  const cornerSize = 20
  const cornerThickness = 3

  const Corner = ({ pos }: { pos: 'tl' | 'tr' | 'bl' | 'br' }) => {
    const top    = pos.startsWith('t')
    const left   = pos.endsWith('l')
    return (
      <div
        className="absolute"
        style={{
          [top  ? 'top'    : 'bottom']: 0,
          [left ? 'left'   : 'right']:  0,
          width:  cornerSize,
          height: cornerSize,
          borderTop:    top  ? `${cornerThickness}px solid ${color}` : 'none',
          borderBottom: !top ? `${cornerThickness}px solid ${color}` : 'none',
          borderLeft:   left ? `${cornerThickness}px solid ${color}` : 'none',
          borderRight:  !left ? `${cornerThickness}px solid ${color}` : 'none',
        }}
      />
    )
  }

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      {/* Scan frame */}
      <div
        className="relative overflow-hidden rounded-lg"
        style={{ width, height, background: 'rgba(0,0,0,0.6)' }}
      >
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(${color}44 1px, transparent 1px),
              linear-gradient(90deg, ${color}44 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />

        {/* Scan line */}
        {showScanLine && active && (
          <div
            className="absolute left-0 right-0 h-0.5 transition-none"
            style={{
              top: `${scanPos}%`,
              background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
              boxShadow: `0 0 8px ${color}`,
            }}
          />
        )}

        {/* Corner brackets */}
        {showCorners && (
          <>
            <Corner pos="tl" />
            <Corner pos="tr" />
            <Corner pos="bl" />
            <Corner pos="br" />
          </>
        )}

        {/* Center reticle */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="w-12 h-12 rounded-full border-2 flex items-center justify-center"
            style={{ borderColor: `${color}80` }}
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{
                background: color,
                animation: active ? 'pulse 1.5s ease-in-out infinite' : 'none',
              }}
            />
          </div>
        </div>
      </div>

      {/* Status */}
      {status && (
        <div className="flex items-center gap-2 text-sm" style={{ color }}>
          {active && (
            <span
              className="w-1.5 h-1.5 rounded-full inline-block"
              style={{ background: color, animation: 'pulse 1s ease-in-out infinite' }}
            />
          )}
          {status}
        </div>
      )}
    </div>
  )
}

export default ScanningOverlay
