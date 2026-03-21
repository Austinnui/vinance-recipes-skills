'use client'

import { useState } from 'react'

// ── SettingsPage ──────────────────────────────────────────────────────────────
// Full settings page: language switcher, theme toggle, share button,
// legal links, recommended apps/links section, and account actions.
// Web equivalent of ShipSwift's SWSetting module.

// ── Types ─────────────────────────────────────────────────────────────────────

export interface SettingsSection {
  title?: string
  items: SettingsItem[]
}

export interface SettingsItem {
  id: string
  label: string
  description?: string
  icon?: string
  type: 'toggle' | 'link' | 'select' | 'action' | 'info'
  value?: boolean | string
  options?: { label: string; value: string }[]
  href?: string
  danger?: boolean
  onClick?: () => void
  onChange?: (value: boolean | string) => void
}

interface SettingsPageProps {
  appName?: string
  appVersion?: string
  sections?: SettingsSection[]
  /** Called when user requests sign out */
  onSignOut?: () => void
  /** Called when user taps share/invite */
  onShare?: () => void
  className?: string
}

// ── Default sections ──────────────────────────────────────────────────────────

function buildDefaultSections(onSignOut?: () => void, onShare?: () => void): SettingsSection[] {
  return [
    {
      title: 'Preferences',
      items: [
        {
          id: 'language', label: 'Language', icon: '🌐', type: 'select',
          value: 'en',
          options: [
            { label: 'English', value: 'en' },
            { label: '中文', value: 'zh' },
            { label: '日本語', value: 'ja' },
            { label: 'Español', value: 'es' },
            { label: 'Français', value: 'fr' },
            { label: 'Deutsch', value: 'de' },
          ],
        },
        { id: 'theme', label: 'Dark Mode', icon: '🌙', type: 'toggle', value: true },
        { id: 'notifications', label: 'Notifications', icon: '🔔', type: 'toggle', value: false },
      ],
    },
    {
      title: 'Share',
      items: [
        {
          id: 'share', label: 'Share with Friends', icon: '🔗', type: 'action',
          description: 'Invite others to try the app',
          onClick: onShare ?? (() => {
            if (navigator.share) {
              navigator.share({ title: 'Check this out', url: window.location.href })
            } else {
              navigator.clipboard.writeText(window.location.href)
            }
          }),
        },
        { id: 'rate', label: 'Rate Us', icon: '⭐', type: 'link', href: '#' },
      ],
    },
    {
      title: 'Legal',
      items: [
        { id: 'privacy',  label: 'Privacy Policy',  icon: '🔒', type: 'link', href: '/privacy-policy' },
        { id: 'terms',    label: 'Terms of Service', icon: '📄', type: 'link', href: '/terms' },
        { id: 'licenses', label: 'Open Source Licenses', icon: '📦', type: 'link', href: '/licenses' },
      ],
    },
    {
      title: 'Account',
      items: [
        {
          id: 'signout', label: 'Sign Out', icon: '👋', type: 'action',
          danger: true,
          onClick: onSignOut,
        },
      ],
    },
  ]
}

// ── Component ─────────────────────────────────────────────────────────────────

export function SettingsPage({
  appName = 'App',
  appVersion,
  sections,
  onSignOut,
  onShare,
  className = '',
}: SettingsPageProps) {
  const [values, setValues] = useState<Record<string, boolean | string>>({})
  const resolvedSections = sections ?? buildDefaultSections(onSignOut, onShare)

  const get = (item: SettingsItem) => values[item.id] ?? item.value

  return (
    <div className={`max-w-lg mx-auto px-4 py-6 space-y-6 ${className}`}>
      {/* App header */}
      <div className="text-center pb-2">
        <div className="text-3xl mb-2">⚙️</div>
        <h1 className="text-xl font-semibold text-white">{appName}</h1>
        {appVersion && <p className="text-xs text-gray-500 mt-0.5">Version {appVersion}</p>}
      </div>

      {/* Sections */}
      {resolvedSections.map((section, si) => (
        <div key={si} className="space-y-1">
          {section.title && (
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider px-1 mb-2">
              {section.title}
            </p>
          )}
          <div className="rounded-2xl overflow-hidden border border-white/8 divide-y divide-white/6">
            {section.items.map(item => (
              <SettingsRow
                key={item.id}
                item={item}
                value={get(item)}
                onChange={(v) => {
                  setValues(prev => ({ ...prev, [item.id]: v }))
                  item.onChange?.(v)
                }}
              />
            ))}
          </div>
        </div>
      ))}

      {/* Footer version */}
      {!appVersion && (
        <p className="text-center text-xs text-gray-700 pt-4">
          Made with Vinance Recipes
        </p>
      )}
    </div>
  )
}

// ── Row ───────────────────────────────────────────────────────────────────────

function SettingsRow({ item, value, onChange }: { item: SettingsItem; value: boolean | string | undefined; onChange: (v: boolean | string) => void }) {
  const [selectOpen, setSelectOpen] = useState(false)
  const base = 'flex items-center gap-3 px-4 py-3.5 bg-white/3 hover:bg-white/5 transition-colors'

  if (item.type === 'toggle') {
    return (
      <div className={base}>
        {item.icon && <span className="text-lg w-6 text-center">{item.icon}</span>}
        <div className="flex-1 min-w-0">
          <div className="text-sm text-white">{item.label}</div>
          {item.description && <div className="text-xs text-gray-500">{item.description}</div>}
        </div>
        <button
          onClick={() => onChange(!(value as boolean))}
          className={`relative w-11 h-6 rounded-full transition-colors flex-shrink-0 ${(value as boolean) ? 'bg-white' : 'bg-white/15'}`}
        >
          <span
            className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-black transition-transform ${(value as boolean) ? 'translate-x-5' : 'translate-x-0'}`}
          />
        </button>
      </div>
    )
  }

  if (item.type === 'select') {
    const current = item.options?.find(o => o.value === (value as string)) ?? item.options?.[0]
    return (
      <div className="relative">
        <button onClick={() => setSelectOpen(!selectOpen)} className={`${base} w-full text-left`}>
          {item.icon && <span className="text-lg w-6 text-center">{item.icon}</span>}
          <div className="flex-1 min-w-0">
            <div className="text-sm text-white">{item.label}</div>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-gray-400">
            {current?.label}
            <svg className={`w-3.5 h-3.5 transition-transform ${selectOpen ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
          </div>
        </button>
        {selectOpen && (
          <div className="border-t border-white/8 divide-y divide-white/6">
            {item.options?.map(opt => (
              <button
                key={opt.value}
                onClick={() => { onChange(opt.value); setSelectOpen(false) }}
                className="flex items-center justify-between w-full px-14 py-3 text-sm text-left hover:bg-white/5 transition-colors"
              >
                <span className={opt.value === value ? 'text-white font-medium' : 'text-gray-400'}>{opt.label}</span>
                {opt.value === value && <span className="text-white">✓</span>}
              </button>
            ))}
          </div>
        )}
      </div>
    )
  }

  if (item.type === 'link') {
    return (
      <a href={item.href ?? '#'} className={`${base} cursor-pointer`}>
        {item.icon && <span className="text-lg w-6 text-center">{item.icon}</span>}
        <span className="flex-1 text-sm text-white">{item.label}</span>
        <svg className="w-3.5 h-3.5 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 18l6-6-6-6" /></svg>
      </a>
    )
  }

  if (item.type === 'action') {
    return (
      <button onClick={item.onClick} className={`${base} w-full text-left ${item.danger ? 'text-red-400 hover:bg-red-500/10' : ''}`}>
        {item.icon && <span className="text-lg w-6 text-center">{item.icon}</span>}
        <div className="flex-1 min-w-0">
          <div className={`text-sm ${item.danger ? 'text-red-400' : 'text-white'}`}>{item.label}</div>
          {item.description && <div className="text-xs text-gray-500">{item.description}</div>}
        </div>
      </button>
    )
  }

  return (
    <div className={base}>
      {item.icon && <span className="text-lg w-6 text-center">{item.icon}</span>}
      <span className="flex-1 text-sm text-white">{item.label}</span>
      <span className="text-sm text-gray-500">{String(value ?? '')}</span>
    </div>
  )
}

export default SettingsPage
