# Stepper

Numeric stepper (increment/decrement) with min/max enforcement, optional step size, and compact or full-size variants. Controlled component.

## Dependencies
- React
- Tailwind CSS

## Usage

```tsx
import Stepper from '@/components/Stepper'

const [quantity, setQuantity] = useState(1)

// Compact (inline)
<Stepper value={quantity} onChange={setQuantity} min={1} max={99} />

// Full size with label
<Stepper
  value={seats}
  onChange={setSeats}
  min={1}
  max={50}
  step={1}
  label="Team Seats"
  variant="full"
/>
```

## Source

Create `frontend/components/Stepper.tsx`:

```tsx
'use client'

interface StepperProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  label?: string
  variant?: 'compact' | 'full'
  disabled?: boolean
}

export default function Stepper({
  value,
  onChange,
  min = 0,
  max = Infinity,
  step = 1,
  label,
  variant = 'compact',
  disabled = false,
}: StepperProps) {
  const decrement = () => onChange(Math.max(min, value - step))
  const increment = () => onChange(Math.min(max, value + step))
  const canDec = value > min && !disabled
  const canInc = value < max && !disabled

  if (variant === 'full') {
    return (
      <div className="flex items-center justify-between gap-4 p-4 bg-white/5 rounded-xl border border-white/10">
        {label && <span className="text-sm font-medium text-white">{label}</span>}
        <div className="flex items-center gap-3">
          <button
            onClick={decrement}
            disabled={!canDec}
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold text-lg flex items-center justify-center transition-colors"
          >
            −
          </button>
          <span className="w-10 text-center text-white font-semibold text-lg tabular-nums">
            {value}
          </span>
          <button
            onClick={increment}
            disabled={!canInc}
            className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed text-white font-bold text-lg flex items-center justify-center transition-colors"
          >
            +
          </button>
        </div>
      </div>
    )
  }

  // Compact variant
  return (
    <div className="inline-flex items-center gap-1 bg-white/5 rounded-lg border border-white/10 p-1">
      <button
        onClick={decrement}
        disabled={!canDec}
        className="w-7 h-7 rounded flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        aria-label="Decrease"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M20 12H4" />
        </svg>
      </button>
      <span className="w-8 text-center text-sm font-semibold text-white tabular-nums">{value}</span>
      <button
        onClick={increment}
        disabled={!canInc}
        className="w-7 h-7 rounded flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        aria-label="Increase"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </div>
  )
}
```
