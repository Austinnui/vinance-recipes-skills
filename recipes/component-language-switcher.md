# Language Switcher

Globe-icon dropdown that reads/writes a `locale` cookie and reloads the page on change. Supports any number of locales. Click-outside to close.

## Dependencies
- React
- `@/lib/i18n` — exports `locales`, `localeNames`, `type Locale`
- Tailwind CSS

## Required i18n Setup

Create `frontend/lib/i18n.ts`:

```ts
export const locales = ['en', 'zh'] as const
export type Locale = (typeof locales)[number]
export const localeNames: Record<Locale, string> = { en: 'English', zh: '中文' }
export function getLocaleFromCookie(): Locale {
  if (typeof document === 'undefined') return 'en'
  const match = document.cookie.match(/(?:^|; )locale=([^;]*)/)
  const val = match?.[1] as Locale
  return locales.includes(val) ? val : 'en'
}
```

## Usage

```tsx
import LanguageSwitcher from '@/components/LanguageSwitcher'

// Drop into any header or navbar
<LanguageSwitcher />
```

## Source

```tsx
'use client'

import { useState, useRef, useEffect } from 'react'
import { locales, localeNames, type Locale } from '@/lib/i18n'

export default function LanguageSwitcher() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentLocale, setCurrentLocale] = useState<Locale>('en')
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const cookies = document.cookie.split(';')
    const localeCookie = cookies.find((c) => c.trim().startsWith('locale='))
    if (localeCookie) {
      const value = localeCookie.split('=')[1] as Locale
      if (locales.includes(value)) setCurrentLocale(value)
    } else {
      const browserLang = navigator.language.split('-')[0] as Locale
      if (locales.includes(browserLang)) setCurrentLocale(browserLang)
    }
  }, [])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setIsOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLocaleChange = (locale: Locale) => {
    document.cookie = `locale=${locale};path=/;max-age=31536000`
    setCurrentLocale(locale)
    setIsOpen(false)
    window.location.reload()
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
        <span>{localeNames[currentLocale]}</span>
        <svg className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 right-0 bg-[#1a1a1a] border border-white/10 rounded-lg shadow-xl py-1 min-w-[140px] z-50">
          {locales.map((locale) => (
            <button
              key={locale}
              onClick={() => handleLocaleChange(locale)}
              className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                currentLocale === locale
                  ? 'text-white bg-white/10'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {localeNames[locale]}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
```
