'use client'

// ── OrbitingLogos ─────────────────────────────────────────────────────────────
// Logos / icons orbiting a central element in circular paths.
// Supports multiple orbits with configurable speed and direction.
// Web equivalent of ShipSwift's SWOrbitingLogos.

interface OrbitItem {
  /** Content: emoji, text, or React node */
  content: React.ReactNode
  /** Label shown on hover */
  label?: string
}

interface OrbitRing {
  items: OrbitItem[]
  /** Orbit radius in px */
  radius: number
  /** Rotation duration in seconds (negative = reverse) */
  duration: number
  /** Size of each item wrapper in px */
  itemSize?: number
}

interface OrbitingLogosProps {
  /** Central element (logo, icon, text) */
  center: React.ReactNode
  /** Size of the central element in px */
  centerSize?: number
  rings: OrbitRing[]
  className?: string
}

export function OrbitingLogos({ center, centerSize = 64, rings, className = '' }: OrbitingLogosProps) {
  const maxRadius = Math.max(...rings.map(r => r.radius)) + 40
  const size = maxRadius * 2 + centerSize

  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Center */}
      <div
        className="absolute z-10 flex items-center justify-center rounded-full bg-white/10 border border-white/15 text-2xl"
        style={{ width: centerSize, height: centerSize }}
      >
        {center}
      </div>

      {/* Rings */}
      {rings.map((ring, ri) => {
        const itemSize = ring.itemSize ?? 36
        const duration = Math.abs(ring.duration)
        const reverse = ring.duration < 0

        return (
          <div
            key={ri}
            className="absolute rounded-full border border-white/8"
            style={{
              width:  ring.radius * 2,
              height: ring.radius * 2,
              animation: `orbit-spin-${ri} ${duration}s linear infinite ${reverse ? 'reverse' : ''}`,
            }}
          >
            <style>{`
              @keyframes orbit-spin-${ri} {
                from { transform: rotate(0deg); }
                to   { transform: rotate(360deg); }
              }
            `}</style>

            {ring.items.map((item, ii) => {
              const angleDeg = (360 / ring.items.length) * ii
              const angleRad = (angleDeg * Math.PI) / 180
              const x = ring.radius + ring.radius * Math.cos(angleRad) - itemSize / 2
              const y = ring.radius + ring.radius * Math.sin(angleRad) - itemSize / 2

              return (
                <div
                  key={ii}
                  title={item.label}
                  className="absolute flex items-center justify-center rounded-full bg-[#111] border border-white/15 text-sm cursor-default select-none hover:scale-110 transition-transform"
                  style={{
                    width:  itemSize,
                    height: itemSize,
                    left: x,
                    top:  y,
                    // Counter-rotate so items stay upright
                    animation: `orbit-counter-${ri} ${duration}s linear infinite ${reverse ? 'reverse' : ''}`,
                  }}
                >
                  <style>{`
                    @keyframes orbit-counter-${ri} {
                      from { transform: rotate(0deg); }
                      to   { transform: rotate(${reverse ? '360deg' : '-360deg'}); }
                    }
                  `}</style>
                  {item.content}
                </div>
              )
            })}
          </div>
        )
      })}
    </div>
  )
}

// ── Default demo config ───────────────────────────────────────────────────────

export const DEFAULT_RINGS: OrbitRing[] = [
  {
    radius: 80,
    duration: 20,
    items: [
      { content: '⚛️', label: 'React' },
      { content: '🔷', label: 'TypeScript' },
      { content: '🎨', label: 'Tailwind' },
    ],
  },
  {
    radius: 140,
    duration: -35,
    itemSize: 32,
    items: [
      { content: '▲', label: 'Next.js' },
      { content: '🟢', label: 'Node.js' },
      { content: '🐘', label: 'PostgreSQL' },
      { content: '📦', label: 'npm' },
      { content: '🐙', label: 'GitHub' },
    ],
  },
]

export default OrbitingLogos
