'use client'
import { useEffect, useRef, useState } from 'react'

function easeOutCubic(t: number) { return 1 - Math.pow(1 - t, 3) }

interface AnimatedCounterProps {
  to: number; from?: number; duration?: number; decimals?: number
  prefix?: string; suffix?: string; separator?: string; triggerOnce?: boolean
}

export function AnimatedCounter({
  to, from = 0, duration = 1500, decimals = 0,
  prefix = '', suffix = '', separator = '', triggerOnce = true,
}: AnimatedCounterProps) {
  const [value, setValue] = useState(from)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      if (triggerOnce && started.current) return
      started.current = true

      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min((now - start) / duration, 1)
        setValue(from + (to - from) * easeOutCubic(t))
        if (t < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.5 })

    observer.observe(el)
    return () => observer.disconnect()
  }, [to, from, duration, triggerOnce])

  const formatted = value.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, separator)
  return <span ref={ref}>{prefix}{formatted}{suffix}</span>
}
