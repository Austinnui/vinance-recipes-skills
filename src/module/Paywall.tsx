'use client'

import { useState } from 'react'

// ── Paywall ───────────────────────────────────────────────────────────────────
// Subscription paywall modal with pricing tiers and Stripe Checkout integration.
// Web equivalent of ShipSwift's SWPaywall (StoreKit 2 subscriptions).

export interface PricingTier {
  id: string
  name: string
  description: string
  price: string
  period?: string
  badge?: string
  features: string[]
  highlighted?: boolean
  /** Stripe Price ID — passed to /api/checkout */
  priceId: string
}

interface PaywallProps {
  /** Whether the paywall modal is visible */
  open: boolean
  /** Called to close the paywall */
  onClose: () => void
  tiers?: PricingTier[]
  /** POST endpoint to create a Stripe Checkout session. Receives { priceId } */
  checkoutUrl?: string
  /** Called with the Stripe Checkout URL — redirect or open in new tab */
  onCheckout?: (url: string, tier: PricingTier) => void
  /** Called when the user restores/verifies their purchase */
  onRestore?: () => void
  title?: string
  subtitle?: string
  className?: string
}

const DEFAULT_TIERS: PricingTier[] = [
  {
    id: 'free',
    name: 'Free',
    description: 'Everything you need to get started',
    price: '$0',
    period: 'forever',
    priceId: '',
    features: ['Core components', 'MCP server access', '3 AI skills', 'MIT license'],
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'Lifetime access, one-time payment',
    price: '$89',
    period: 'one-time',
    badge: 'Most Popular',
    priceId: 'price_pro_lifetime',
    highlighted: true,
    features: [
      'Everything in Free',
      '+6 Pro recipes',
      'Architecture docs',
      'All future recipes',
      'Priority support',
    ],
  },
  {
    id: 'max',
    name: 'Max',
    description: 'For teams and agencies',
    price: '$200',
    period: 'one-time',
    priceId: 'price_max_lifetime',
    features: [
      'Everything in Pro',
      'Custom recipe requests',
      'Private Slack access',
      '1-on-1 onboarding call',
      'Code review sessions',
    ],
  },
]

export function Paywall({
  open,
  onClose,
  tiers = DEFAULT_TIERS,
  checkoutUrl = '/api/checkout',
  onCheckout,
  onRestore,
  title = 'Unlock Pro Recipes',
  subtitle = 'One-time payment. Lifetime access. No subscription.',
  className = '',
}: PaywallProps) {
  const [loading, setLoading] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  if (!open) return null

  const handlePurchase = async (tier: PricingTier) => {
    if (!tier.priceId) { onClose(); return }
    setLoading(tier.id)
    setError(null)

    try {
      const res = await fetch(checkoutUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId: tier.priceId }),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const { url } = await res.json()
      if (onCheckout) {
        onCheckout(url, tier)
      } else {
        window.location.href = url
      }
    } catch (e) {
      setError('Payment failed. Please try again.')
    } finally {
      setLoading(null)
    }
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className={`fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 max-w-4xl mx-auto ${className}`}>
        <div className="bg-[#111] border border-white/10 rounded-3xl p-8 shadow-2xl max-h-[90vh] overflow-y-auto">

          {/* Header */}
          <div className="text-center mb-8">
            <button
              onClick={onClose}
              className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center rounded-full text-gray-500 hover:text-white hover:bg-white/10 transition-colors"
            >
              ✕
            </button>
            <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
            <p className="text-sm text-gray-400">{subtitle}</p>
          </div>

          {/* Tiers */}
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {tiers.map(tier => (
              <div
                key={tier.id}
                className={`relative rounded-2xl p-6 flex flex-col ${
                  tier.highlighted
                    ? 'border-2 border-white/30 bg-white/5'
                    : 'border border-white/10'
                }`}
              >
                {tier.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold bg-white text-black px-3 py-1 rounded-full">
                    {tier.badge}
                  </div>
                )}

                <div className="mb-4">
                  <div className="text-sm font-medium text-gray-300 mb-0.5">{tier.name}</div>
                  <div className="text-xs text-gray-500 mb-3">{tier.description}</div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-white">{tier.price}</span>
                    {tier.period && <span className="text-xs text-gray-500">{tier.period}</span>}
                  </div>
                </div>

                <ul className="space-y-2 flex-1 mb-5">
                  {tier.features.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-400">
                      <span className="text-green-400 shrink-0">✓</span>{f}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handlePurchase(tier)}
                  disabled={loading !== null}
                  className={`w-full py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    !tier.priceId
                      ? 'border border-white/15 text-gray-400 hover:text-white hover:border-white/30'
                      : tier.highlighted
                        ? 'bg-white text-black hover:bg-gray-100'
                        : 'border border-white/20 text-white hover:bg-white/5'
                  } disabled:opacity-50`}
                >
                  {loading === tier.id ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-3 h-3 rounded-full border border-current border-t-transparent animate-spin" />
                      Processing…
                    </span>
                  ) : !tier.priceId ? 'Current Plan' : `Get ${tier.name}`}
                </button>
              </div>
            ))}
          </div>

          {error && <p className="text-center text-sm text-red-400 mb-4">{error}</p>}

          {/* Restore */}
          {onRestore && (
            <p className="text-center text-xs text-gray-600">
              Already purchased?{' '}
              <button onClick={onRestore} className="text-gray-400 hover:text-white underline">
                Restore purchase
              </button>
            </p>
          )}
        </div>
      </div>
    </>
  )
}

// ── usePaywall hook ───────────────────────────────────────────────────────────

export function usePaywall() {
  const [open, setOpen] = useState(false)
  return {
    isOpen: open,
    openPaywall: () => setOpen(true),
    closePaywall: () => setOpen(false),
  }
}

export default Paywall
