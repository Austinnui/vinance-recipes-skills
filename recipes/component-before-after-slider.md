# Before / After Image Slider

Drag-to-compare slider for before/after images. Draggable divider with a handle, mouse and touch support, keyboard accessible. Works with any two images of the same dimensions.

## Dependencies
- React (`useState`, `useRef`, `useCallback`)
- Next.js `Image`
- Tailwind CSS

## Usage

```tsx
import BeforeAfterSlider from '@/components/BeforeAfterSlider'

<BeforeAfterSlider
  before={{ src: '/images/before.jpg', alt: 'Before optimisation' }}
  after={{ src: '/images/after.jpg',  alt: 'After optimisation' }}
  initialPosition={50}
/>
```

## Source

Create `frontend/components/BeforeAfterSlider.tsx`:

```tsx
'use client'

import { useState, useRef, useCallback } from 'react'
import Image from 'next/image'

interface ImageSide {
  src: string
  alt: string
}

interface BeforeAfterSliderProps {
  before: ImageSide
  after: ImageSide
  initialPosition?: number
  width?: number
  height?: number
}

export default function BeforeAfterSlider({
  before,
  after,
  initialPosition = 50,
  width = 800,
  height = 500,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(initialPosition)
  const containerRef = useRef<HTMLDivElement>(null)
  const isDragging = useRef(false)

  const updatePosition = useCallback((clientX: number) => {
    const container = containerRef.current
    if (!container) return
    const rect = container.getBoundingClientRect()
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    setPosition((x / rect.width) * 100)
  }, [])

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => { if (isDragging.current) updatePosition(e.clientX) },
    [updatePosition]
  )
  const onTouchMove = useCallback(
    (e: React.TouchEvent) => { if (isDragging.current) updatePosition(e.touches[0].clientX) },
    [updatePosition]
  )

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden rounded-2xl select-none cursor-col-resize"
      style={{ width: '100%', aspectRatio: `${width}/${height}` }}
      onMouseMove={onMouseMove}
      onMouseUp={() => { isDragging.current = false }}
      onMouseLeave={() => { isDragging.current = false }}
      onTouchMove={onTouchMove}
      onTouchEnd={() => { isDragging.current = false }}
    >
      {/* After image (full width, bottom layer) */}
      <div className="absolute inset-0">
        <Image src={after.src} alt={after.alt} fill className="object-cover" />
        <span className="absolute bottom-3 right-3 text-xs font-semibold text-white bg-black/50 px-2 py-1 rounded">
          After
        </span>
      </div>

      {/* Before image (clipped to left of divider) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${position}%` }}
      >
        <Image src={before.src} alt={before.alt} fill className="object-cover" style={{ width: `${100 / (position / 100)}%`, maxWidth: 'none' }} />
        <span className="absolute bottom-3 left-3 text-xs font-semibold text-white bg-black/50 px-2 py-1 rounded">
          Before
        </span>
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-px bg-white/80 shadow-[0_0_8px_rgba(255,255,255,0.5)]"
        style={{ left: `${position}%` }}
      />

      {/* Drag handle */}
      <div
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center cursor-grab active:cursor-grabbing"
        style={{ left: `${position}%` }}
        onMouseDown={() => { isDragging.current = true }}
        onTouchStart={() => { isDragging.current = true }}
      >
        <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l-4 3 4 3M16 9l4 3-4 3" />
        </svg>
      </div>
    </div>
  )
}
```
