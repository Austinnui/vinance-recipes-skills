# Locale Provider

Wraps `NextIntlClientProvider` and reads the active locale from a cookie on mount. Supports any number of locales with JSON message files. Zero-flash: renders in the correct locale from the first client render.

## Dependencies
- `next-intl`
- `@/lib/i18n` (getLocaleFromCookie, Locale type)
- Message JSON files at `@/messages/en.json`, `@/messages/zh.json`, etc.

## Usage

```tsx
// app/layout.tsx
import LocaleProvider from '@/components/LocaleProvider'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  )
}

// In any component
import { useTranslations } from 'next-intl'

const t = useTranslations()
<h1>{t('home.title')}</h1>
```

## Message File Example

`messages/en.json`:
```json
{
  "home": {
    "title": "Welcome",
    "subtitle": "Get started below"
  }
}
```

`messages/zh.json`:
```json
{
  "home": {
    "title": "欢迎",
    "subtitle": "从下方开始"
  }
}
```

## Source

```tsx
'use client'

import { NextIntlClientProvider } from 'next-intl'
import { useState, useEffect } from 'react'
import { getLocaleFromCookie, type Locale } from '@/lib/i18n'
import en from '@/messages/en.json'
import zh from '@/messages/zh.json'

const messages: Record<string, Record<string, unknown>> = { en, zh }

export default function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en')

  useEffect(() => {
    setLocale(getLocaleFromCookie())
  }, [])

  return (
    <NextIntlClientProvider locale={locale} messages={messages[locale]}>
      {children}
    </NextIntlClientProvider>
  )
}
```

## i18n Helpers (`lib/i18n.ts`)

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
