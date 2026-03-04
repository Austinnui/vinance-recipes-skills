# Dashboard Layout

Sidebar + main layout pattern for a Next.js platform dashboard. `PlatformSidebar` is a 56-wide fixed sidebar with grouped navigation sections, active state highlighting, user avatar, and logout button.

## Dependencies
- Next.js App Router (`usePathname`, `Link`)
- `useAuthStore` from `@/lib/store/auth`
- `UserAvatar` component

## Usage

```tsx
// app/platform/layout.tsx
import PlatformSidebar from '@/components/PlatformSidebar'

export default function PlatformLayout({ children }) {
  return (
    <div className="flex h-screen bg-[#0a0a0a] text-white overflow-hidden">
      <PlatformSidebar />
      <main className="flex-1 overflow-y-auto">{children}</main>
    </div>
  )
}

// Use manage variant to hide main nav items and show Back button
<PlatformSidebar variant="manage" />
```

## Nav Sections (default dashboard variant)
- **Main**: Home, Search, Inbox
- **Metrics**: Industry, Topic, Model, Citation, Improve
- **Manage**: Brands, Reports, Team, Integrations, API

## Source

```tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuthStore } from '@/lib/store/auth'
import UserAvatar from './UserAvatar'

interface NavItem { icon: string; name: string; href: string; badge?: number }

const mainNavItems: NavItem[] = [
  { icon: '🏠', name: 'Home',   href: '/platform/dashboard' },
  { icon: '🔍', name: 'Search', href: '/platform/dashboard/search' },
  { icon: '📥', name: 'Inbox',  href: '/platform/dashboard/inbox' },
]

const metricsNavItems: NavItem[] = [
  { icon: '📊', name: 'Industry', href: '/platform/dashboard/industry' },
  { icon: '💬', name: 'Topic',    href: '/platform/dashboard/topic' },
  { icon: '🤖', name: 'Model',    href: '/platform/dashboard/model' },
  { icon: '🔗', name: 'Citation', href: '/platform/dashboard/citation' },
  { icon: '📈', name: 'Improve',  href: '/platform/dashboard/improve' },
]

const manageNavItems: NavItem[] = [
  { icon: '🏢', name: 'Brands',       href: '/platform/brands' },
  { icon: '📊', name: 'Reports',      href: '/platform/reports' },
  { icon: '👥', name: 'Team',         href: '/platform/team' },
  { icon: '🔌', name: 'Integrations', href: '/platform/integrations' },
  { icon: '🔑', name: 'API',          href: '/platform/api-docs' },
]

const bottomNavItems: NavItem[] = [
  { icon: '⚙️', name: 'Settings', href: '/platform/settings' },
  { icon: '💳', name: 'Billing',  href: '/platform/billing' },
]

interface PlatformSidebarProps { variant?: 'dashboard' | 'manage' }

export default function PlatformSidebar({ variant = 'dashboard' }: PlatformSidebarProps) {
  const { user } = useAuthStore()
  const pathname = usePathname()
  const isActive = (href: string) => pathname === href

  const NavLink = ({ item }: { item: NavItem }) => (
    <Link
      href={item.href}
      className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-lg mb-1 transition-colors ${
        isActive(item.href)
          ? 'bg-white/10 text-white'
          : 'text-gray-400 hover:text-white hover:bg-white/5'
      }`}
    >
      <span>{item.icon}</span>
      <span className="text-sm flex-1">{item.name}</span>
      {item.badge ? (
        <span className="bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full">{item.badge}</span>
      ) : null}
    </Link>
  )

  return (
    <aside className="w-56 bg-[#0a0a0a] border-r border-white/5 flex flex-col">
      <div className="p-4">
        <Link
          href="/platform/dashboard"
          className="flex items-center gap-2 w-full p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
        >
          <UserAvatar src={(user as { avatar?: string })?.avatar} name={user?.name || 'User'} size="sm" rounded="lg" />
          <span className="text-sm font-medium flex-1 text-left truncate">{user?.name || 'User'}</span>
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
          </svg>
        </Link>
      </div>

      <nav className="flex-1 px-2 overflow-y-auto">
        {variant === 'manage' && (
          <Link href="/platform/dashboard" className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg mb-4 text-gray-400 hover:text-white hover:bg-white/5">
            <span>←</span>
            <span className="text-sm">Back to Dashboard</span>
          </Link>
        )}
        {variant === 'dashboard' && (
          <>
            {mainNavItems.map((item) => <NavLink key={item.name} item={item} />)}
            <div className="mt-6 mb-2 px-3">
              <span className="text-xs text-gray-500 uppercase tracking-wider">Metrics</span>
            </div>
            {metricsNavItems.map((item) => <NavLink key={item.name} item={item} />)}
          </>
        )}
        <div className="mt-6 mb-2 px-3">
          <span className="text-xs text-gray-500 uppercase tracking-wider">Manage</span>
        </div>
        {manageNavItems.map((item) => <NavLink key={item.name} item={item} />)}
      </nav>

      <div className="p-2 border-t border-white/5">
        {bottomNavItems.map((item) => <NavLink key={item.name} item={item} />)}
        <button
          onClick={() => { useAuthStore.getState().logout(); window.location.href = '/platform/login' }}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          <span>🚪</span>
          <span className="text-sm">Logout</span>
        </button>
      </div>
    </aside>
  )
}
```
