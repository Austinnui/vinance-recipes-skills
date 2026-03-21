'use client'
import { useState } from 'react'

export function FloatCard({ children, liftY = -6, shadow = '0 20px 40px rgba(0,0,0,0.3)', duration = 200, className }: {
  children: React.ReactNode; liftY?: number; shadow?: string; duration?: number; className?: string
}) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        transform: hovered ? `translateY(${liftY}px)` : 'translateY(0)',
        boxShadow: hovered ? shadow : 'none',
        transition: `transform ${duration}ms ease, box-shadow ${duration}ms ease`,
        willChange: 'transform',
      }}
      className={className}
    >
      {children}
    </div>
  )
}

export function HoverScale({ children, scale = 1.05, className }: {
  children: React.ReactNode; scale?: number; className?: string
}) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ transform: hovered ? `scale(${scale})` : 'scale(1)', transition: '150ms ease', willChange: 'transform' }}
      className={className}
    >
      {children}
    </div>
  )
}

export function PulseRing({ children, color = '#7c3aed', size = 8, className }: {
  children: React.ReactNode; color?: string; size?: number; className?: string
}) {
  return (
    <div className={`relative inline-flex ${className ?? ''}`}>
      {children}
      <span style={{
        position: 'absolute', inset: -size, borderRadius: 'inherit',
        border: `2px solid ${color}`, animation: 'pulse-ring 2s ease-out infinite', opacity: 0,
      }} />
      <style>{`@keyframes pulse-ring { 0%{transform:scale(.9);opacity:.8} 100%{transform:scale(1.3);opacity:0} }`}</style>
    </div>
  )
}
