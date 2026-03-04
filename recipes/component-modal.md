# Modal

Simple accessible modal dialog with backdrop, optional title, close button (X), and 4 size variants. Uses Lucide's `X` icon.

## Dependencies
- React
- `lucide-react` (`X` icon)
- Tailwind CSS

## Usage

```tsx
import Modal from '@/components/Modal'

const [open, setOpen] = useState(false)

<button onClick={() => setOpen(true)}>Open</button>

<Modal isOpen={open} onClose={() => setOpen(false)} title="Confirm Action" size="md">
  <p className="text-gray-600">Are you sure you want to proceed?</p>
  <div className="flex gap-3 mt-6">
    <button onClick={() => setOpen(false)} className="btn-secondary">Cancel</button>
    <button onClick={handleConfirm} className="btn-primary">Confirm</button>
  </div>
</Modal>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| isOpen | `boolean` | — | Controls visibility |
| onClose | `() => void` | — | Called on backdrop click or X button |
| title | `string` | — | Optional title in header |
| size | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Max width of dialog |
| children | `ReactNode` | — | Body content |

## Source

```tsx
'use client'

import { X } from 'lucide-react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title?: string
  children: React.ReactNode
  size?: 'sm' | 'md' | 'lg' | 'xl'
}

const sizeClasses = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl',
}

export default function Modal({ isOpen, onClose, title, children, size = 'md' }: ModalProps) {
  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className={`relative bg-white rounded-lg shadow-xl w-full ${sizeClasses[size]}`}>
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          {title && <h3 className="text-lg font-bold text-gray-900">{title}</h3>}
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition ml-auto">
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}
```

## Dark Theme Variant

For a dark modal to match the rest of the platform:

```tsx
<div className={`relative bg-[#0f0f0f] border border-white/10 rounded-2xl shadow-2xl w-full ${sizeClasses[size]}`}>
  <div className="flex items-center justify-between p-6 border-b border-white/5">
    {title && <h3 className="text-lg font-semibold text-white">{title}</h3>}
    <button onClick={onClose} className="text-gray-400 hover:text-white transition ml-auto">
      <X className="w-5 h-5" />
    </button>
  </div>
  <div className="p-6">{children}</div>
</div>
```
