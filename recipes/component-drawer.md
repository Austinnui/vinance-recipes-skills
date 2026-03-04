# Drawer / Sheet

Slide-in side panel (drawer) and bottom sheet with backdrop overlay, smooth CSS transition, close on backdrop click or Escape key. Supports left/right/bottom anchor positions. Accessible with `aria` attributes.

## Dependencies
- React (`useEffect`)
- Tailwind CSS

## Usage

```tsx
import Drawer from '@/components/Drawer'

const [open, setOpen] = useState(false)

<button onClick={() => setOpen(true)}>Open Filters</button>

<Drawer
  isOpen={open}
  onClose={() => setOpen(false)}
  title="Filters"
  position="right"    // 'left' | 'right' | 'bottom'
  width="w-80"
>
  <FilterForm onApply={() => setOpen(false)} />
</Drawer>
```

## Source

Create `frontend/components/Drawer.tsx`:

```tsx
'use client'

import { useEffect, ReactNode } from 'react'

interface DrawerProps {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
  title?: string
  position?: 'left' | 'right' | 'bottom'
  width?: string
}

export default function Drawer({
  isOpen,
  onClose,
  children,
  title,
  position = 'right',
  width = 'w-80',
}: DrawerProps) {
  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose()
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const positionClasses = {
    right:  `top-0 right-0 h-full ${width} translate-x-full data-[open=true]:translate-x-0`,
    left:   `top-0 left-0  h-full ${width} -translate-x-full data-[open=true]:translate-x-0`,
    bottom: `bottom-0 left-0 w-full h-auto max-h-[80vh] translate-y-full data-[open=true]:translate-y-0`,
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        data-open={isOpen}
        className={`fixed z-50 bg-[#0f0f0f] border-white/10 flex flex-col
          transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]
          ${position === 'right' || position === 'left' ? 'border-l' : 'border-t rounded-t-2xl'}
          ${positionClasses[position]}`}
      >
        {/* Header */}
        {title && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 flex-shrink-0">
            <h2 className="text-base font-semibold text-white">{title}</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors p-1"
              aria-label="Close"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">{children}</div>
      </div>
    </>
  )
}
```
