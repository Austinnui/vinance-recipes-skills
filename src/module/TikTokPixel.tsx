'use client'

import { useEffect } from 'react'

// ── TikTokPixel ───────────────────────────────────────────────────────────────
// TikTok Pixel + Events API integration for web attribution tracking.
// Initialises the browser pixel on mount and exposes server-side Events API
// via a Next.js Route Handler helper.
// Web equivalent of ShipSwift's SWTikTokTracking (TikTok Events API).
//
// > PRO recipe — requires VINANCE_API_KEY

// ─────────────────────────────────────────────────────────────────────────────
// 1. Browser Pixel (client-side)
// ─────────────────────────────────────────────────────────────────────────────

declare global {
  interface Window {
    ttq?: {
      load: (pixelId: string) => void
      page: () => void
      track: (event: string, params?: Record<string, unknown>) => void
      identify: (params: Record<string, string>) => void
    }
  }
}

export type TikTokStandardEvent =
  | 'ViewContent'
  | 'Search'
  | 'AddToCart'
  | 'AddToWishlist'
  | 'InitiateCheckout'
  | 'AddPaymentInfo'
  | 'PlaceAnOrder'
  | 'CompletePayment'
  | 'Contact'
  | 'Download'
  | 'SubmitForm'
  | 'CompleteRegistration'
  | 'Subscribe'
  | 'StartTrial'

interface TikTokPixelProviderProps {
  pixelId: string
  /** Send a PageView event on initial render */
  trackPageView?: boolean
  children?: React.ReactNode
}

export function TikTokPixelProvider({ pixelId, trackPageView = true, children }: TikTokPixelProviderProps) {
  useEffect(() => {
    if (typeof window === 'undefined' || window.ttq) return

    // Inject TikTok Pixel script
    const script = document.createElement('script')
    script.innerHTML = `
      !function(w,d,t){w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];
      ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"];
      ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};
      for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);
      ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e};
      ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;
      ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};
      n=document.createElement("script");n.type="text/javascript";n.async=!0;n.src=r+"?sdkid="+e+"&lib="+t;
      var a=document.getElementsByTagName("script")[0];a.parentNode&&a.parentNode.insertBefore(n,a)};
      ttq.load("${pixelId}");${trackPageView ? 'ttq.page();' : ''}
      }(window,document,"ttq");
    `
    document.head.appendChild(script)
  }, [pixelId, trackPageView])

  return <>{children}</>
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. React hooks for tracking events
// ─────────────────────────────────────────────────────────────────────────────

export function useTikTokPixel() {
  const track = (event: TikTokStandardEvent | string, params?: Record<string, unknown>) => {
    window.ttq?.track(event, params)
  }

  const identify = (params: { email?: string; phone?: string; externalId?: string }) => {
    window.ttq?.identify({
      ...(params.email && { email: params.email }),
      ...(params.phone && { phone_number: params.phone }),
      ...(params.externalId && { external_id: params.externalId }),
    })
  }

  const pageView = () => window.ttq?.page()

  return { track, identify, pageView }
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. Server-side Events API helper (Node.js / Next.js Route Handler)
// ─────────────────────────────────────────────────────────────────────────────
// Usage in app/api/tiktok-event/route.ts:
//   import { sendTikTokServerEvent } from '@/components/TikTokPixel'
//   export async function POST(req) {
//     const body = await req.json()
//     const result = await sendTikTokServerEvent({ pixelId: process.env.TIKTOK_PIXEL_ID!, accessToken: process.env.TIKTOK_ACCESS_TOKEN!, ...body })
//     return Response.json(result)
//   }

export interface TikTokServerEvent {
  event: TikTokStandardEvent | string
  eventTime?: number
  /** User IP for deduplication */
  ip?: string
  /** User agent for deduplication */
  userAgent?: string
  /** Page URL */
  pageUrl?: string
  /** For purchase events */
  value?: number
  currency?: string
  contentId?: string
  contentType?: string
  /** Hashed user identifiers (SHA-256) */
  hashedEmail?: string
  hashedPhone?: string
  externalId?: string
}

export async function sendTikTokServerEvent({
  pixelId,
  accessToken,
  testEventCode,
  ...event
}: TikTokServerEvent & { pixelId: string; accessToken: string; testEventCode?: string }): Promise<{ code: number; message: string }> {
  const url = `https://business-api.tiktok.com/open_api/v1.3/event/track/`

  const payload = {
    pixel_code: pixelId,
    ...(testEventCode && { test_event_code: testEventCode }),
    events: [{
      event:      event.event,
      event_time: event.eventTime ?? Math.floor(Date.now() / 1000),
      user: {
        ...(event.ip           && { ip:          event.ip }),
        ...(event.userAgent    && { user_agent:  event.userAgent }),
        ...(event.hashedEmail  && { email:       event.hashedEmail }),
        ...(event.hashedPhone  && { phone_number: event.hashedPhone }),
        ...(event.externalId   && { external_id:  event.externalId }),
      },
      page: {
        ...(event.pageUrl && { url: event.pageUrl }),
      },
      properties: {
        ...(event.value       !== undefined && { value:        event.value }),
        ...(event.currency    && { currency:    event.currency }),
        ...(event.contentId   && { content_id:  event.contentId }),
        ...(event.contentType && { content_type: event.contentType }),
      },
    }],
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Access-Token': accessToken,
    },
    body: JSON.stringify(payload),
  })

  return res.json()
}

export default TikTokPixelProvider
