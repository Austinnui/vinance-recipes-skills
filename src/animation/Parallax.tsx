'use client'
import { useEffect, useRef } from 'react'

interface ParallaxLayerProps {
  speed?: number
  direction?: 'vertical' | 'horizontal'
  className?: string
  children: React.ReactNode
}

export function ParallaxContainer({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={className}>{children}</div>
}

export function ParallaxLayer({ speed = 0.5, direction = 'vertical', className, children }: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const handleScroll = () => {
      const offset = window.scrollY * (1 - speed)
      el.style.transform = direction === 'vertical'
        ? `translateY(${offset}px)`
        : `translateX(${offset}px)`
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [speed, direction])

  return <div ref={ref} className={className}>{children}</div>
}
