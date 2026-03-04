# FAQ Accordion

Animated expand/collapse accordion for FAQ sections. Supports single or multiple open items, smooth height transition, optional search filter. Items are defined as a data array — no markup needed.

## Dependencies
- React (`useState`)
- Tailwind CSS

## Usage

```tsx
import FAQAccordion from '@/components/FAQAccordion'

const faqs = [
  {
    question: 'What is AI visibility?',
    answer: 'AI visibility measures how often and how prominently AI models mention your brand when users ask related questions.',
  },
  {
    question: 'How does pricing work?',
    answer: 'We offer Free, Pro ($49/mo), and Enterprise plans. You can upgrade at any time.',
  },
]

<FAQAccordion items={faqs} />

// Allow multiple open at once
<FAQAccordion items={faqs} multiple />
```

## Source

Create `frontend/components/FAQAccordion.tsx`:

```tsx
'use client'

import { useState } from 'react'

interface FAQItem {
  question: string
  answer: string
}

interface FAQAccordionProps {
  items: FAQItem[]
  multiple?: boolean
  className?: string
}

export default function FAQAccordion({ items, multiple = false, className = '' }: FAQAccordionProps) {
  const [openSet, setOpenSet] = useState<Set<number>>(new Set())

  const toggle = (i: number) => {
    setOpenSet((prev) => {
      const next = new Set(multiple ? prev : new Set<number>())
      if (prev.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  }

  return (
    <div className={`divide-y divide-white/5 ${className}`}>
      {items.map((item, i) => {
        const isOpen = openSet.has(i)
        return (
          <div key={i}>
            <button
              onClick={() => toggle(i)}
              className="w-full flex items-center justify-between py-5 text-left gap-4 group"
              aria-expanded={isOpen}
            >
              <span className={`font-medium transition-colors ${isOpen ? 'text-white' : 'text-gray-300 group-hover:text-white'}`}>
                {item.question}
              </span>
              <svg
                className={`w-5 h-5 flex-shrink-0 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                fill="none" stroke="currentColor" viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Animated height */}
            <div
              className="overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ maxHeight: isOpen ? '600px' : '0px', opacity: isOpen ? 1 : 0 }}
            >
              <p className="pb-5 text-gray-400 leading-relaxed">{item.answer}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
```
