'use client'

import { useRef } from 'react'

// ── GlowSweep ─────────────────────────────────────────────────────────────────
// Animated glowing border that sweeps around a card or container.
// Uses a conic-gradient that rotates via CSS @keyframes — pure CSS, no canvas.
// Web equivalent of ShipSwift's SWGlowSweep.

interface GlowSweepProps {
  children: React.ReactNode
  /** Glow color (CSS color) */
  color?: string
  /** Border radius */
  borderRadius?: string
  /** Animation duration in seconds */
  duration?: number
  /** Width of the glowing border line */
  borderWidth?: number
  /** Pause animation on hover */
  pauseOnHover?: boolean
  className?: string
}

export function GlowSweep({
  children,
  color = '#a855f7',
  borderRadius = '1rem',
  duration = 3,
  borderWidth = 2,
  pauseOnHover = false,
  className = '',
}: GlowSweepProps) {
  const id = useRef(`gs-${Math.random().toString(36).slice(2)}`).current

  return (
    <>
      <style>{`
        @keyframes ${id}-spin {
          from { --${id}-angle: 0deg; }
          to   { --${id}-angle: 360deg; }
        }
        @property --${id}-angle {
          syntax: '<angle>';
          initial-value: 0deg;
          inherits: false;
        }
        .${id} {
          animation: ${id}-spin ${duration}s linear infinite;
          ${pauseOnHover ? '' : ''}
        }
        ${pauseOnHover ? `.${id}:hover { animation-play-state: paused; }` : ''}
      `}</style>

      <div
        className={`${id} relative ${className}`}
        style={{
          borderRadius,
          padding: borderWidth,
          background: `conic-gradient(from var(--${id}-angle), transparent 75%, ${color} 90%, transparent 95%)`,
        }}
      >
        <div
          style={{
            borderRadius: `calc(${borderRadius} - ${borderWidth}px)`,
            background: 'inherit',
          }}
          className="relative bg-[#0a0a0a] w-full h-full"
        >
          {children}
        </div>
      </div>
    </>
  )
}

// ── GlowSweepCard ─────────────────────────────────────────────────────────────
// Convenience wrapper: a styled card with GlowSweep border.

interface GlowSweepCardProps extends GlowSweepProps {
  title?: string
  description?: string
}

export function GlowSweepCard({ title, description, children, ...props }: GlowSweepCardProps) {
  return (
    <GlowSweep {...props}>
      <div className="p-6 rounded-[calc(1rem-2px)] bg-[#0a0a0a]">
        {title && <h3 className="text-base font-semibold text-white mb-1">{title}</h3>}
        {description && <p className="text-sm text-gray-400 mb-4">{description}</p>}
        {children}
      </div>
    </GlowSweep>
  )
}

export default GlowSweep
