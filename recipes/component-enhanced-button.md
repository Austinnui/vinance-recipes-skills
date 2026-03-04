# Enhanced Button

Multi-variant button with primary/secondary/ghost/gradient, loading state, icon support, FAB, and IconButton.

## Usage

```tsx
import EnhancedButton, { FAB, IconButton } from '@/components/EnhancedButton'

<EnhancedButton variant="gradient" size="lg" loading={isLoading}>
  Get Started
</EnhancedButton>

<EnhancedButton variant="secondary" icon={<ChevronRight />} iconPosition="right" href="/pricing">
  View Pricing
</EnhancedButton>

<FAB icon={<Plus />} onClick={() => setOpen(true)} />

<IconButton icon={<Settings />} variant="filled" onClick={openSettings} />
```

## Variants
- `primary` - White bg, hover shine
- `secondary` - Transparent with border
- `ghost` - Transparent, subtle hover
- `gradient` - Purple-to-cyan gradient

## Source

```tsx
'use client'

import { ReactNode, ButtonHTMLAttributes } from 'react'
import Link from 'next/link'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'gradient'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  loading?: boolean
  children: ReactNode
}

export default function EnhancedButton({
  variant = 'primary',
  size = 'md',
  href,
  icon,
  iconPosition = 'right',
  loading = false,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles = `
    relative inline-flex items-center justify-center gap-2 font-medium
    rounded-full transition-all duration-300 ease-out
    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black
    disabled:opacity-50 disabled:cursor-not-allowed
    overflow-hidden group
  `

  const variants = {
    primary: `
      bg-white text-black hover:bg-gray-100 
      focus:ring-white
      before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent
      before:translate-x-[-200%] hover:before:translate-x-[200%] before:transition-transform before:duration-700
    `,
    secondary: `
      bg-transparent text-white border border-white/20 
      hover:border-white/40 hover:bg-white/5
      focus:ring-white/50
    `,
    ghost: `
      bg-transparent text-white hover:bg-white/10
      focus:ring-white/30
    `,
    gradient: `
      bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 text-white
      hover:from-purple-500 hover:via-blue-500 hover:to-cyan-500
      focus:ring-purple-500
      shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40
    `
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }

  const buttonContent = (
    <>
      {loading && (
        <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {icon && iconPosition === 'left' && !loading && <span className="transition-transform duration-300 group-hover:-translate-x-0.5">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && !loading && <span className="transition-transform duration-300 group-hover:translate-x-0.5">{icon}</span>}
    </>
  )

  const combinedClassName = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`

  if (href) {
    return <Link href={href} className={combinedClassName}>{buttonContent}</Link>
  }
  return <button className={combinedClassName} disabled={disabled || loading} {...props}>{buttonContent}</button>
}

export function FAB({ icon, onClick, className = '' }: { icon: ReactNode; onClick?: () => void; className?: string }) {
  return (
    <button onClick={onClick} className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/30 flex items-center justify-center transition-all duration-300 ease-out hover:scale-110 hover:shadow-purple-500/50 active:scale-95 ${className}`}>
      {icon}
    </button>
  )
}

export function IconButton({ icon, onClick, size = 'md', variant = 'ghost', className = '', ...props }) {
  const sizes = { sm: 'w-8 h-8', md: 'w-10 h-10', lg: 'w-12 h-12' }
  const variants = { ghost: 'bg-transparent hover:bg-white/10', filled: 'bg-white/10 hover:bg-white/20' }
  return <button onClick={onClick} className={`${sizes[size]} ${variants[variant]} rounded-full flex items-center justify-center text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/30 ${className}`} {...props}>{icon}</button>
}
```
