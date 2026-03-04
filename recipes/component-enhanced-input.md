# Enhanced Input

Input and Textarea components with label, error message, hint text, icon (left/right), and a purple glow on focus. Dark-themed, Tailwind-based.

## Dependencies
- React (`forwardRef`)
- Tailwind CSS

## Usage

```tsx
import { EnhancedInput, EnhancedTextarea } from '@/components/EnhancedInput'
import { SearchIcon, MailIcon } from 'lucide-react'

// Basic
<EnhancedInput label="Email" type="email" required placeholder="you@example.com" />

// With icon and error
<EnhancedInput
  label="Search"
  icon={<SearchIcon className="w-4 h-4" />}
  placeholder="Search..."
  error={errors.search?.message}
/>

// With hint
<EnhancedInput
  label="Password"
  type="password"
  hint="At least 8 characters"
/>

// Textarea
<EnhancedTextarea label="Message" rows={4} placeholder="Write something..." />
```

## Source

```tsx
'use client'

import { InputHTMLAttributes, TextareaHTMLAttributes, useState, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?: string
  icon?: React.ReactNode
  iconPosition?: 'left' | 'right'
}

export const EnhancedInput = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, icon, iconPosition = 'left', className = '', ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false)

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-300 mb-2">
            {label}
            {props.required && <span className="text-red-400 ml-1">*</span>}
          </label>
        )}
        <div className="relative group">
          {/* Glow */}
          <div
            className={`absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl opacity-0 blur transition-opacity duration-300 ${
              isFocused ? 'opacity-30' : 'group-hover:opacity-10'
            }`}
          />
          <div className="relative">
            {icon && iconPosition === 'left' && (
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">{icon}</div>
            )}
            <input
              ref={ref}
              className={`w-full px-4 py-3 ${icon && iconPosition === 'left' ? 'pl-12' : ''} ${
                icon && iconPosition === 'right' ? 'pr-12' : ''
              } bg-[#0a0a0a] border border-white/10 rounded-xl text-white placeholder-gray-500 transition-all duration-300 focus:outline-none focus:border-purple-500/50 hover:border-white/20 ${
                error ? 'border-red-500/50 focus:border-red-500' : ''
              } ${className}`}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              {...props}
            />
            {icon && iconPosition === 'right' && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">{icon}</div>
            )}
          </div>
        </div>
        {error && <p className="mt-1.5 text-sm text-red-400">{error}</p>}
        {hint && !error && <p className="mt-1.5 text-sm text-gray-500">{hint}</p>}
      </div>
    )
  }
)
EnhancedInput.displayName = 'EnhancedInput'

// ── EnhancedTextarea ──────────────────────────────────────────────────────────

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  hint?: string
}

export const EnhancedTextarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, hint, className = '', ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false)

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-gray-300 mb-2">
            {label}
            {props.required && <span className="text-red-400 ml-1">*</span>}
          </label>
        )}
        <div className="relative group">
          <div
            className={`absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl opacity-0 blur transition-opacity duration-300 ${
              isFocused ? 'opacity-30' : 'group-hover:opacity-10'
            }`}
          />
          <textarea
            ref={ref}
            className={`relative w-full px-4 py-3 bg-[#0a0a0a] border border-white/10 rounded-xl text-white placeholder-gray-500 transition-all duration-300 focus:outline-none focus:border-purple-500/50 hover:border-white/20 resize-none ${
              error ? 'border-red-500/50' : ''
            } ${className}`}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            {...props}
          />
        </div>
        {error && <p className="mt-1.5 text-sm text-red-400">{error}</p>}
        {hint && !error && <p className="mt-1.5 text-sm text-gray-500">{hint}</p>}
      </div>
    )
  }
)
EnhancedTextarea.displayName = 'EnhancedTextarea'
```
