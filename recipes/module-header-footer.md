# Header & Footer

`Header` — fixed navbar with scroll-hide behavior, backdrop blur on scroll, 3 hover mega-dropdowns (Platform, Solutions, Resources), mobile hamburger menu, and LanguageSwitcher.

`Footer` — grid footer with logo, Resources, Company, Social columns, and system status indicator.

## Dependencies
- Next.js (`Link`)
- `LanguageSwitcher` component

## Usage

```tsx
// app/layout.tsx
import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  )
}
```

## Header Source

```tsx
'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import LanguageSwitcher from './LanguageSwitcher'

export default function Header() {
  const [platformOpen, setPlatformOpen] = useState(false)
  const [resourcesOpen, setResourcesOpen] = useState(false)
  const [solutionsOpen, setSolutionsOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [visible, setVisible] = useState(true)
  const lastScrollY = useRef(0)
  const platformRef = useRef<HTMLDivElement>(null)
  const resourcesRef = useRef<HTMLDivElement>(null)
  const solutionsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      setScrolled(currentScrollY > 20)
      if (currentScrollY > lastScrollY.current && currentScrollY > 100) setVisible(false)
      else setVisible(true)
      lastScrollY.current = currentScrollY
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (platformRef.current && !platformRef.current.contains(e.target as Node)) setPlatformOpen(false)
      if (resourcesRef.current && !resourcesRef.current.contains(e.target as Node)) setResourcesOpen(false)
      if (solutionsRef.current && !solutionsRef.current.contains(e.target as Node)) setSolutionsOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
        scrolled ? 'bg-black/90 backdrop-blur-xl border-b border-white/10 shadow-lg' : 'bg-transparent'
      } ${visible ? 'translate-y-0' : '-translate-y-full'}`}
    >
      <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center transition-transform group-hover:scale-105">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 3h3a5 5 0 0 1 0 10H4V3zm2 2v6h1a3 3 0 0 0 0-6H6z" fill="black"/>
            </svg>
          </div>
          <span className="text-white font-semibold text-lg hidden sm:block">DigitAI</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {/* Add dropdown menus here — see full source in frontend/components/Header.tsx */}
        </nav>

        {/* Right: language + auth */}
        <div className="hidden lg:flex items-center gap-3">
          <LanguageSwitcher />
          <Link href="/platform/login" className="text-[15px] text-gray-400 hover:text-white px-4 py-2 transition-colors">
            Log in
          </Link>
          <Link href="/contact-sales" className="px-4 py-2 bg-white text-black text-[15px] font-medium rounded-full hover:bg-gray-100 transition-colors">
            Get a Demo
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden text-gray-400 hover:text-white p-2">
          {mobileMenuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-white/5 px-6 py-4 space-y-2">
          <Link href="/platform/login" className="block py-2 text-gray-300 hover:text-white">Log in</Link>
          <Link href="/contact-sales" className="block py-2 text-gray-300 hover:text-white">Get a Demo</Link>
        </div>
      )}
    </header>
  )
}
```

## Footer Source

```tsx
'use client'

import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="py-12 px-6 bg-black border-t border-white/5">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          {/* Logo */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M4 3h3a5 5 0 0 1 0 10H4V3zm2 2v6h1a3 3 0 0 0 0-6H6z" fill="black"/>
                </svg>
              </div>
            </Link>
          </div>
          {/* Resources */}
          <div>
            <h4 className="text-sm text-gray-400 mb-4">Resources</h4>
            <ul className="space-y-3">
              <li><Link href="/blog" className="text-sm text-gray-500 hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/customers" className="text-sm text-gray-500 hover:text-white transition-colors">Customers</Link></li>
              <li><Link href="/resources" className="text-sm text-gray-500 hover:text-white transition-colors">Resources</Link></li>
            </ul>
          </div>
          {/* Company */}
          <div>
            <h4 className="text-sm text-gray-400 mb-4">Company</h4>
            <ul className="space-y-3">
              <li><Link href="/careers" className="text-sm text-gray-500 hover:text-white transition-colors">Careers</Link></li>
              <li><Link href="mailto:team@yourapp.com" className="text-sm text-gray-500 hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          {/* Social */}
          <div>
            <h4 className="text-sm text-gray-400 mb-4">Social</h4>
            <ul className="space-y-3">
              <li>
                <Link href="https://x.com" className="text-sm text-gray-500 hover:text-white transition-colors inline-flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                  Twitter
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 gap-4">
          <p className="text-sm text-gray-500">© 2026 YourApp</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            <span className="text-sm text-gray-500">All systems normal</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
```
