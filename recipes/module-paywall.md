# Paywall

Subscription paywall modal with pricing tiers, Stripe Checkout integration, and restore purchase flow. Web equivalent of ShipSwift's SWPaywall (StoreKit 2) — includes `usePaywall` hook for easy toggling.

> **Pro** recipe — requires `VINANCE_API_KEY`

## Usage

```tsx
import { Paywall, usePaywall } from '@/components/Paywall'

function App() {
  const { isOpen, openPaywall, closePaywall } = usePaywall()

  return (
    <>
      <button onClick={openPaywall}>Upgrade to Pro</button>
      <Paywall
        open={isOpen}
        onClose={closePaywall}
        checkoutUrl="/api/checkout"
        onCheckout={(url) => window.location.href = url}
      />
    </>
  )
}
```

## Custom Tiers

```tsx
const tiers = [
  {
    id: 'starter', name: 'Starter', price: '$9', period: '/mo',
    priceId: 'price_starter_monthly',
    features: ['Feature A', 'Feature B'],
  },
  {
    id: 'pro', name: 'Pro', price: '$29', period: '/mo',
    priceId: 'price_pro_monthly', highlighted: true, badge: 'Most Popular',
    features: ['Everything in Starter', 'Feature C', 'Priority support'],
  },
]
<Paywall open={open} onClose={onClose} tiers={tiers} />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| open | boolean | — | Show/hide modal |
| onClose | () => void | — | Close handler |
| tiers | PricingTier[] | 3 default tiers | Pricing tier config |
| checkoutUrl | string | '/api/checkout' | POST endpoint for Stripe session |
| onCheckout | (url, tier) => void | redirect | Called with Stripe Checkout URL |
| onRestore | () => void | — | Restore purchase callback |
| title | string | 'Unlock Pro Recipes' | Modal headline |
| subtitle | string | — | Modal subheading |

## Source

```tsx
'use client'

import { useState } from 'react'

export interface PricingTier {
  id: string
  name: string
  description: string
  price: string
  period?: string
  badge?: string
  features: string[]
  highlighted?: boolean
  priceId: string
}

interface PaywallProps {
  open: boolean
  onClose: () => void
  tiers?: PricingTier[]
  checkoutUrl?: string
  onCheckout?: (url: string, tier: PricingTier) => void
  onRestore?: () => void
  title?: string
  subtitle?: string
  className?: string
}

const DEFAULT_TIERS: PricingTier[] = [
  { id: 'free', name: 'Free', description: 'Everything to get started', price: '$0', period: 'forever', priceId: '', features: ['Core components', 'MCP server access', '3 AI skills', 'MIT license'] },
  { id: 'pro', name: 'Pro', description: 'Lifetime access, one-time payment', price: '$89', period: 'one-time', badge: 'Most Popular', priceId: 'price_pro_lifetime', highlighted: true, features: ['Everything in Free', '+6 Pro recipes', 'Architecture docs', 'All future recipes', 'Priority support'] },
  { id: 'max', name: 'Max', description: 'For teams and agencies', price: '$200', period: 'one-time', priceId: 'price_max_lifetime', features: ['Everything in Pro', 'Custom recipe requests', 'Private Slack access', '1-on-1 onboarding call', 'Code review sessions'] },
]

export function Paywall({ open, onClose, tiers = DEFAULT_TIERS, checkoutUrl = '/api/checkout', onCheckout, onRestore, title = 'Unlock Pro Recipes', subtitle = 'One-time payment. Lifetime access. No subscription.', className = '' }: PaywallProps) {
  const [loading, setLoading] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  if (!open) return null

  const handlePurchase = async (tier: PricingTier) => {
    if (!tier.priceId) { onClose(); return }
    setLoading(tier.id); setError(null)
    try {
      const res = await fetch(checkoutUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ priceId: tier.priceId }) })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const { url } = await res.json()
      onCheckout ? onCheckout(url, tier) : (window.location.href = url)
    } catch { setError('Payment failed. Please try again.') } finally { setLoading(null) }
  }

  return (
    <>
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50" onClick={onClose} />
      <div className={`fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 max-w-4xl mx-auto ${className}`}>
        <div className="bg-[#111] border border-white/10 rounded-3xl p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
          <div className="text-center mb-8">
            <button onClick={onClose} className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full text-gray-500 hover:text-white hover:bg-white/10 transition-colors">✕</button>
            <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
            <p className="text-sm text-gray-400">{subtitle}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {tiers.map(tier => (
              <div key={tier.id} className={`relative rounded-2xl p-6 flex flex-col ${tier.highlighted ? 'border-2 border-white/30 bg-white/5' : 'border border-white/10'}`}>
                {tier.badge && <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold bg-white text-black px-3 py-1 rounded-full">{tier.badge}</div>}
                <div className="mb-4">
                  <div className="text-sm font-medium text-gray-300 mb-0.5">{tier.name}</div>
                  <div className="text-xs text-gray-500 mb-3">{tier.description}</div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-white">{tier.price}</span>
                    {tier.period && <span className="text-xs text-gray-500">{tier.period}</span>}
                  </div>
                </div>
                <ul className="space-y-2 flex-1 mb-5">
                  {tier.features.map(f => <li key={f} className="flex items-start gap-2 text-sm text-gray-400"><span className="text-green-400 shrink-0">✓</span>{f}</li>)}
                </ul>
                <button onClick={() => handlePurchase(tier)} disabled={loading !== null}
                  className={`w-full py-2.5 rounded-xl text-sm font-medium transition-colors disabled:opacity-50 ${!tier.priceId ? 'border border-white/15 text-gray-400 hover:text-white' : tier.highlighted ? 'bg-white text-black hover:bg-gray-100' : 'border border-white/20 text-white hover:bg-white/5'}`}>
                  {loading === tier.id ? <span className="flex items-center justify-center gap-2"><span className="w-3 h-3 rounded-full border border-current border-t-transparent animate-spin" />Processing…</span> : !tier.priceId ? 'Current Plan' : `Get ${tier.name}`}
                </button>
              </div>
            ))}
          </div>
          {error && <p className="text-center text-sm text-red-400 mb-4">{error}</p>}
          {onRestore && <p className="text-center text-xs text-gray-600">Already purchased? <button onClick={onRestore} className="text-gray-400 hover:text-white underline">Restore purchase</button></p>}
        </div>
      </div>
    </>
  )
}

export function usePaywall() {
  const [open, setOpen] = useState(false)
  return { isOpen: open, openPaywall: () => setOpen(true), closePaywall: () => setOpen(false) }
}

export default Paywall
```
