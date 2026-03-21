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
