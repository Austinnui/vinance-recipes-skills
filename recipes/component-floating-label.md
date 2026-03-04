# Floating Label Input

Input where the label floats above the field when focused or filled — the classic Material Design / modern SaaS UX pattern. Includes floating label password input with show/hide toggle.

## Dependencies
- React (`useState`, `forwardRef`)
- Tailwind CSS

## Usage

```tsx
import FloatingLabelInput, { FloatingLabelPassword } from '@/components/FloatingLabelInput'

// Basic
<FloatingLabelInput label="Email address" type="email" />

// Controlled with error
<FloatingLabelInput
  label="Company name"
  value={company}
  onChange={(e) => setCompany(e.target.value)}
  error={errors.company}
/>

// Password with show/hide
<FloatingLabelPassword label="Password" />
```

## Source

Create `frontend/components/FloatingLabelInput.tsx`:

```tsx
'use client'

import { useState, forwardRef, InputHTMLAttributes } from 'react'

interface FloatingLabelInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

export const FloatingLabelInput = forwardRef<HTMLInputElement, FloatingLabelInputProps>(
  ({ label, error, className = '', id, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false)
    const inputId = id ?? label.toLowerCase().replace(/\s+/g, '-')
    const isFloating = isFocused || Boolean(props.value) || Boolean(props.defaultValue)

    return (
      <div className={`relative ${className}`}>
        <input
          ref={ref}
          id={inputId}
          className={`peer w-full px-4 pt-6 pb-2 bg-[#0a0a0a] border rounded-xl text-white text-sm
            placeholder-transparent focus:outline-none transition-all
            ${error
              ? 'border-red-500/50 focus:border-red-500'
              : 'border-white/10 focus:border-purple-500/60'
            }`}
          placeholder={label}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
        <label
          htmlFor={inputId}
          className={`absolute left-4 transition-all duration-200 pointer-events-none ${
            isFloating
              ? 'top-2 text-xs text-purple-400'
              : 'top-1/2 -translate-y-1/2 text-sm text-gray-500'
          }`}
        >
          {label}
        </label>
        {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
      </div>
    )
  }
)
FloatingLabelInput.displayName = 'FloatingLabelInput'

// ── Floating Label Password ───────────────────────────────────────────────────

export const FloatingLabelPassword = forwardRef<HTMLInputElement, Omit<FloatingLabelInputProps, 'type'>>(
  (props, ref) => {
    const [showPassword, setShowPassword] = useState(false)

    return (
      <div className="relative">
        <FloatingLabelInput ref={ref} type={showPassword ? 'text' : 'password'} {...props} />
        <button
          type="button"
          onClick={() => setShowPassword((v) => !v)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
          tabIndex={-1}
        >
          {showPassword ? (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          )}
        </button>
      </div>
    )
  }
)
FloatingLabelPassword.displayName = 'FloatingLabelPassword'

export default FloatingLabelInput
```
