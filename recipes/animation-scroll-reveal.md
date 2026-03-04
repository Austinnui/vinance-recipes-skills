# Scroll Reveal

Intersection-observer based scroll animations with 6 variants: fadeUp, fadeDown, fadeLeft, fadeRight, scale, blur. Includes `StaggerReveal` for staggered child animations and `AnimatedCounter` for number roll-up.

## Dependencies
- React, Next.js App Router (`'use client'`)
- Tailwind CSS

## Usage

```tsx
import ScrollReveal, { StaggerReveal, AnimatedCounter } from '@/components/ScrollReveal'

// Basic fade-up on scroll
<ScrollReveal animation="fadeUp" delay={200}>
  <h2>Section Title</h2>
</ScrollReveal>

// Scale in, run every time it enters viewport
<ScrollReveal animation="scale" once={false}>
  <FeatureCard />
</ScrollReveal>

// Stagger children 100ms apart
<StaggerReveal staggerDelay={100} animation="fadeUp">
  {items.map(item => <Card key={item.id} {...item} />)}
</StaggerReveal>

// Counter rolls up to 1200 when scrolled into view
<AnimatedCounter value={1200} suffix="+" prefix="$" duration={2000} />
```

## Props

### ScrollReveal
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| animation | `'fadeUp' \| 'fadeDown' \| 'fadeLeft' \| 'fadeRight' \| 'scale' \| 'blur'` | `'fadeUp'` | Animation type |
| delay | `number` | `0` | Delay in ms before starting |
| duration | `number` | `600` | Transition duration in ms |
| threshold | `number` | `0.1` | Intersection threshold (0–1) |
| once | `boolean` | `true` | Animate only once |
| className | `string` | `''` | Extra classes on wrapper |

## Source

```tsx
'use client'

import { useEffect, useRef, useState, ReactNode } from 'react'

interface ScrollRevealProps {
  children: ReactNode
  animation?: 'fadeUp' | 'fadeDown' | 'fadeLeft' | 'fadeRight' | 'scale' | 'blur'
  delay?: number
  duration?: number
  threshold?: number
  className?: string
  once?: boolean
}

export default function ScrollReveal({
  children,
  animation = 'fadeUp',
  delay = 0,
  duration = 600,
  threshold = 0.1,
  className = '',
  once = true
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          if (once) observer.unobserve(element)
        } else if (!once) {
          setIsVisible(false)
        }
      },
      { threshold, rootMargin: '50px' }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold, once])

  const animations = {
    fadeUp:    { hidden: 'opacity-0 translate-y-8',  visible: 'opacity-100 translate-y-0' },
    fadeDown:  { hidden: 'opacity-0 -translate-y-8', visible: 'opacity-100 translate-y-0' },
    fadeLeft:  { hidden: 'opacity-0 translate-x-8',  visible: 'opacity-100 translate-x-0' },
    fadeRight: { hidden: 'opacity-0 -translate-x-8', visible: 'opacity-100 translate-x-0' },
    scale:     { hidden: 'opacity-0 scale-95',        visible: 'opacity-100 scale-100' },
    blur:      { hidden: 'opacity-0 blur-sm',         visible: 'opacity-100 blur-0' },
  }

  const { hidden, visible } = animations[animation]

  return (
    <div
      ref={ref}
      className={`transform transition-all ${className} ${isVisible ? visible : hidden}`}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {children}
    </div>
  )
}

// ── StaggerReveal ────────────────────────────────────────────────────────────

interface StaggerRevealProps {
  children: ReactNode[]
  staggerDelay?: number
  animation?: 'fadeUp' | 'fadeDown' | 'fadeLeft' | 'fadeRight' | 'scale'
  className?: string
  childClassName?: string
}

export function StaggerReveal({
  children,
  staggerDelay = 100,
  animation = 'fadeUp',
  className = '',
  childClassName = '',
}: StaggerRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = containerRef.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(element)
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const animations = {
    fadeUp:    { hidden: 'opacity-0 translate-y-6',  visible: 'opacity-100 translate-y-0' },
    fadeDown:  { hidden: 'opacity-0 -translate-y-6', visible: 'opacity-100 translate-y-0' },
    fadeLeft:  { hidden: 'opacity-0 translate-x-6',  visible: 'opacity-100 translate-x-0' },
    fadeRight: { hidden: 'opacity-0 -translate-x-6', visible: 'opacity-100 translate-x-0' },
    scale:     { hidden: 'opacity-0 scale-90',        visible: 'opacity-100 scale-100' },
  }

  const { hidden, visible } = animations[animation]

  return (
    <div ref={containerRef} className={className}>
      {children.map((child, index) => (
        <div
          key={index}
          className={`transform transition-all duration-500 ${childClassName} ${isVisible ? visible : hidden}`}
          style={{
            transitionDelay: isVisible ? `${index * staggerDelay}ms` : '0ms',
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {child}
        </div>
      ))}
    </div>
  )
}

// ── AnimatedCounter ──────────────────────────────────────────────────────────

interface AnimatedCounterProps {
  value: number
  duration?: number
  suffix?: string
  prefix?: string
  className?: string
}

export function AnimatedCounter({
  value,
  duration = 2000,
  suffix = '',
  prefix = '',
  className = '',
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const [hasStarted, setHasStarted] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true)
          observer.unobserve(element)
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [hasStarted])

  useEffect(() => {
    if (!hasStarted) return
    let startTime: number
    let animationFrame: number
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(easeOut * value))
      if (progress < 1) animationFrame = requestAnimationFrame(animate)
    }
    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [hasStarted, value, duration])

  return (
    <span ref={ref} className={className}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  )
}
```
