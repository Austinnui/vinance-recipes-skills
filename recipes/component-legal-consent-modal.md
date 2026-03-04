# Legal Consent Modal

Full-screen consent gate — blocks the UI until the user checks a checkbox and clicks agree. Shows a privacy policy and terms link. Calls an API endpoint then refreshes the user profile. Used for HeartIsle (Chinese-language app).

## Dependencies
- React
- Next.js `Link`
- Auth store: `useAuthStore` from `@/lib/store/auth`
- API: `heartisleApi.acceptLegalConsent()` from `@/lib/api`
- Tailwind CSS

## Usage

Show after login whenever `user.hasAcceptedLegal !== true`:

```tsx
import LegalConsentModal from '@/components/LegalConsentModal'

// In your layout or page
{user && !user.hasAcceptedLegal && <LegalConsentModal />}
```

## Source

```tsx
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { heartisleApi } from '@/lib/api'
import { useAuthStore } from '@/lib/store/auth'

export default function LegalConsentModal() {
  const [agreed, setAgreed] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const fetchProfile = useAuthStore((s) => s.fetchProfile)

  const handleAccept = async () => {
    if (!agreed) return
    setLoading(true)
    setError('')
    try {
      await heartisleApi.acceptLegalConsent()
      await fetchProfile()
    } catch (e: unknown) {
      setError((e as { message?: string })?.message ?? '提交失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-md rounded-xl border border-rose-900/50 bg-slate-900 p-6 shadow-xl">
        <h2 className="mb-4 text-lg font-semibold text-rose-200">使用前请阅读并同意</h2>
        <p className="mb-4 text-sm text-slate-300">为保障您的权益，请阅读并同意以下协议后再使用服务。</p>
        <div className="mb-4 flex items-start gap-3">
          <input
            id="legal-consent-checkbox"
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-rose-700 bg-slate-800 text-rose-500 focus:ring-rose-500"
          />
          <label htmlFor="legal-consent-checkbox" className="text-sm text-slate-300">
            我已阅读并同意
            <Link href="/legal/privacy" className="mx-1 text-rose-400 underline hover:text-rose-300">
              《用户隐私协议》
            </Link>
            与
            <Link href="/legal/terms" className="mx-1 text-rose-400 underline hover:text-rose-300">
              《服务与使用协议》
            </Link>
          </label>
        </div>
        {error && <p className="mb-4 text-sm text-red-400">{error}</p>}
        <button
          type="button"
          onClick={handleAccept}
          disabled={!agreed || loading}
          className="w-full rounded-lg bg-rose-600 py-2.5 text-sm font-medium text-white hover:bg-rose-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? '提交中…' : '同意并继续'}
        </button>
      </div>
    </div>
  )
}
```

## Customisation Tips

- Replace `heartisleApi.acceptLegalConsent()` with your own API call
- Change color scheme: replace `rose-` with `blue-`, `purple-`, etc.
- Add more links for EULA, Cookie Policy, etc.
