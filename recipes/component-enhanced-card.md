# Enhanced Card

Card component with 4 variants (default, glass, gradient, glow), optional 3D hover effect, and mouse-tracking glow. Ships with `FeatureCard`, `StatsCard`, and `TestimonialCard` sub-components.

## Dependencies
- React, Next.js
- Tailwind CSS
- `UserAvatar` component (for TestimonialCard)

## Usage

```tsx
import EnhancedCard, { FeatureCard, StatsCard, TestimonialCard } from '@/components/EnhancedCard'
import { BoltIcon } from 'lucide-react'

// Basic card
<EnhancedCard variant="glass">
  <p>Content here</p>
</EnhancedCard>

// Glow card with 3D tilt
<EnhancedCard variant="glow" use3d href="/feature">
  <h3>Feature Name</h3>
</EnhancedCard>

// Feature card with icon
<FeatureCard
  icon={<BoltIcon className="w-6 h-6 text-purple-400" />}
  title="Fast Processing"
  description="Handles thousands of requests per second."
  href="/features/speed"
/>

// Stats
<StatsCard value="99.9%" label="Uptime" trend="+0.1%" trendUp />

// Testimonial
<TestimonialCard
  quote="Saved us 10 hours a week."
  author="Jane Doe"
  role="CTO"
  company="Acme"
/>
```

## Source

```tsx
'use client'

import { ReactNode, useState } from 'react'
import Link from 'next/link'
import UserAvatar from './UserAvatar'

interface CardProps {
  children: ReactNode
  variant?: 'default' | 'glass' | 'gradient' | 'glow'
  hover?: boolean
  use3d?: boolean
  href?: string
  className?: string
  onClick?: () => void
}

export default function EnhancedCard({
  children,
  variant = 'default',
  hover = true,
  use3d = false,
  href,
  className = '',
  onClick,
}: CardProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePosition({ x: e.clientX - rect.left, y: e.clientY - rect.top })
  }

  const baseStyles = 'relative rounded-2xl p-6 transition-all duration-300 ease-out'

  const variants = {
    default: `bg-[#0a0a0a] border border-white/5 ${hover ? 'hover:border-white/15 hover:bg-[#0f0f0f]' : ''}`,
    glass:   `bg-white/5 backdrop-blur-xl border border-white/10 ${hover ? 'hover:bg-white/10 hover:border-white/20' : ''}`,
    gradient:`bg-gradient-to-br from-[#0a0a0a] to-[#1a1a2e] border border-white/10 ${hover ? 'hover:border-purple-500/30' : ''}`,
    glow:    `bg-[#0a0a0a] border border-white/5 ${hover ? 'hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] hover:border-purple-500/30' : ''}`,
  }

  const hoverStyles = hover ? 'hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 cursor-pointer' : ''

  const content = (
    <div
      className={`${baseStyles} ${variants[variant]} ${hoverStyles} ${use3d ? 'card-3d' : ''} ${className}`}
      onMouseMove={variant === 'glow' ? handleMouseMove : undefined}
      onClick={onClick}
      style={variant === 'glow' ? {
        background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(139,92,246,0.06), transparent 40%)`,
      } : undefined}
    >
      {variant === 'glow' && (
        <div
          className="absolute inset-0 rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(139,92,246,0.1), transparent 40%)` }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  )

  if (href) return <Link href={href}>{content}</Link>
  return content
}

// ── FeatureCard ───────────────────────────────────────────────────────────────

interface FeatureCardProps {
  icon: ReactNode
  title: string
  description: string
  href?: string
  iconBg?: string
}

export function FeatureCard({
  icon,
  title,
  description,
  href,
  iconBg = 'bg-gradient-to-br from-purple-500/20 to-blue-500/20',
}: FeatureCardProps) {
  const content = (
    <EnhancedCard variant="glow" use3d className="group h-full">
      <div className={`w-12 h-12 ${iconBg} rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}>
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-200 transition-colors">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
      {href && (
        <div className="mt-4 flex items-center text-purple-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
          Learn more
          <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      )}
    </EnhancedCard>
  )
  if (href) return <Link href={href}>{content}</Link>
  return content
}

// ── StatsCard ─────────────────────────────────────────────────────────────────

export function StatsCard({
  value, label, trend, trendUp = true,
}: {
  value: string | number; label: string; trend?: string; trendUp?: boolean
}) {
  return (
    <EnhancedCard variant="glass" hover={false} className="text-center">
      <div className="text-3xl md:text-4xl font-bold text-white mb-2">{value}</div>
      <div className="text-gray-400 text-sm mb-2">{label}</div>
      {trend && (
        <div className={`text-xs font-medium ${trendUp ? 'text-green-400' : 'text-red-400'}`}>
          {trendUp ? '↑' : '↓'} {trend}
        </div>
      )}
    </EnhancedCard>
  )
}

// ── TestimonialCard ───────────────────────────────────────────────────────────

export function TestimonialCard({
  quote, author, role, avatar, company,
}: {
  quote: string; author: string; role: string; avatar?: string; company?: string
}) {
  return (
    <EnhancedCard variant="gradient" use3d className="h-full flex flex-col">
      <div className="flex-1">
        <svg className="w-8 h-8 text-purple-500/50 mb-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>
        <p className="text-gray-300 leading-relaxed mb-6">&ldquo;{quote}&rdquo;</p>
      </div>
      <div className="flex items-center gap-3 pt-4 border-t border-white/10">
        <UserAvatar src={avatar} name={author} size="md" />
        <div>
          <div className="text-white font-medium text-sm">{author}</div>
          <div className="text-gray-500 text-xs">{role}{company && `, ${company}`}</div>
        </div>
      </div>
    </EnhancedCard>
  )
}
```
