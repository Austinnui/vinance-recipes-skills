'use client'

import { useRef } from 'react'

// ── LightSweep ────────────────────────────────────────────────────────────────
// A shimmering light that sweeps across a card from left to right on hover
// or on a loop. Pure CSS — no canvas, no WebGL.
// Web equivalent of ShipSwift's SWLightSweep.

interface LightSweepProps {
  children: React.ReactNode
  /** Trigger mode: 'hover' sweeps once on hover, 'loop' animates continuously */
  trigger?: 'hover' | 'loop'
  /** Sweep color (semi-transparent white/color gradient) */
  color?: string
  /** Duration of one sweep in seconds */
  duration?: number
  /** Sweep angle in degrees (0 = left-to-right, 45 = diagonal) */
  angle?: number
  className?: string
  style?: React.CSSProperties
}

export function LightSweep({
  children,
  trigger = 'hover',
  color = 'rgba(255,255,255,0.12)',
  duration = 0.8,
  angle = 30,
  className = '',
  style,
}: LightSweepProps) {
  const id = useRef(`ls-${Math.random().toString(36).slice(2)}`).current

  const loopAnimation = trigger === 'loop'
    ? `animation: ${id}-sweep ${duration * 2.5}s ease-in-out infinite ${duration}s;`
    : ''

  return (
    <>
      <style>{`
        @keyframes ${id}-sweep {
          0%   { transform: translateX(-100%) skewX(-${angle}deg); opacity: 0; }
          20%  { opacity: 1; }
          80%  { opacity: 1; }
          100% { transform: translateX(200%) skewX(-${angle}deg); opacity: 0; }
        }
        .${id} { position: relative; overflow: hidden; }
        .${id}::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(
            ${90 + angle}deg,
            transparent 20%,
            ${color} 50%,
            transparent 80%
          );
          transform: translateX(-100%) skewX(-${angle}deg);
          pointer-events: none;
          ${loopAnimation}
        }
        .${id}:hover::after {
          animation: ${id}-sweep ${duration}s ease-in-out;
        }
      `}</style>
      <div className={`${id} ${className}`} style={style}>
        {children}
      </div>
    </>
  )
}

// ── LightSweepButton ──────────────────────────────────────────────────────────
// Button variant: glowing light sweeps on hover.

interface LightSweepButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
}

export function LightSweepButton({ children, variant = 'primary', className = '', ...props }: LightSweepButtonProps) {
  const base = 'relative overflow-hidden px-6 py-2.5 rounded-xl text-sm font-medium transition-colors'
  const variants = {
    primary:   'bg-white text-black hover:bg-gray-100',
    secondary: 'bg-white/10 text-white hover:bg-white/15 border border-white/15',
    ghost:     'text-white hover:bg-white/8',
  }

  return (
    <LightSweep trigger="hover" duration={0.6} color="rgba(255,255,255,0.2)">
      <button className={`${base} ${variants[variant]} ${className}`} {...props}>
        {children}
      </button>
    </LightSweep>
  )
}

export default LightSweep
