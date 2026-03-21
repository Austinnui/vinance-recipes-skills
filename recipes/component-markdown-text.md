# MarkdownText

Lightweight markdown renderer with AI thinking indicator. No external library required. Supports headings, bold, italic, inline code, code blocks, lists, blockquotes, links, and horizontal rules.

## Usage

```tsx
import { MarkdownText, ThinkingIndicator } from '@/components/MarkdownText'

// Basic usage
<MarkdownText content={markdownString} />

// With size variant
<MarkdownText content={markdownString} size="sm" />

// AI thinking animation
<ThinkingIndicator label="Thinking…" />
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| content | string | — | Markdown string to render |
| size | 'sm' \| 'md' \| 'lg' | 'md' | Text size variant |
| className | string | '' | Additional CSS classes |

### ThinkingIndicator Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| size | 'sm' \| 'md' \| 'lg' | 'md' | Dot size variant |
| label | string | — | Optional label next to dots |

## Source

```tsx
'use client'

import { useMemo } from 'react'

interface MarkdownTextProps {
  content: string
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function parseInline(text: string): string {
  return escapeHtml(text)
    .replace(/\*\*\*(.*?)\*\*\*/g, '<strong><em>$1</em></strong>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code class="bg-white/10 px-1 py-0.5 rounded text-sm font-mono">$1</code>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">$1</a>')
}

function parseMarkdown(md: string): string {
  const lines = md.split('\n')
  const html: string[] = []
  let inCodeBlock = false
  let codeLines: string[] = []
  let inList = false
  let listItems: string[] = []

  const flushList = () => {
    if (listItems.length > 0) {
      html.push(`<ul class="list-disc list-inside space-y-1 my-3">${listItems.map(li => `<li>${li}</li>`).join('')}</ul>`)
      listItems = []
      inList = false
    }
  }

  for (const line of lines) {
    if (line.startsWith('```')) {
      if (inCodeBlock) {
        html.push(`<pre class="bg-black/40 border border-white/10 rounded-lg p-4 my-4 overflow-x-auto text-sm font-mono text-gray-300 whitespace-pre">${escapeHtml(codeLines.join('\n'))}</pre>`)
        codeLines = []
        inCodeBlock = false
      } else {
        flushList()
        inCodeBlock = true
      }
      continue
    }
    if (inCodeBlock) { codeLines.push(line); continue }

    if (/^---+$/.test(line.trim())) { flushList(); html.push('<hr class="border-white/10 my-4" />'); continue }

    const h = line.match(/^(#{1,6})\s+(.+)/)
    if (h) {
      flushList()
      const level = h[1].length
      const sizes = ['text-2xl font-bold mt-6 mb-2', 'text-xl font-semibold mt-5 mb-2', 'text-lg font-semibold mt-4 mb-1', 'text-base font-semibold mt-3 mb-1', 'text-sm font-semibold mt-2', 'text-sm font-medium mt-2']
      html.push(`<h${level} class="${sizes[level - 1]}">${parseInline(h[2])}</h${level}>`)
      continue
    }
    if (line.startsWith('> ')) { flushList(); html.push(`<blockquote class="border-l-4 border-white/20 pl-4 my-3 text-gray-400 italic">${parseInline(line.slice(2))}</blockquote>`); continue }
    if (/^[-*+]\s+/.test(line) || /^\d+\.\s+/.test(line)) {
      inList = true
      listItems.push(parseInline(line.replace(/^[-*+]\s+/, '').replace(/^\d+\.\s+/, '')))
      continue
    }
    if (inList) flushList()
    if (line.trim() === '') { html.push('<div class="h-2" />'); continue }
    html.push(`<p class="leading-relaxed">${parseInline(line)}</p>`)
  }
  flushList()
  return html.join('\n')
}

export function MarkdownText({ content, className = '', size = 'md' }: MarkdownTextProps) {
  const html = useMemo(() => parseMarkdown(content), [content])
  const sizeClass = { sm: 'text-sm', md: 'text-base', lg: 'text-lg' }[size]
  return (
    <div
      className={`text-gray-300 ${sizeClass} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}

interface ThinkingIndicatorProps {
  className?: string
  size?: 'sm' | 'md' | 'lg'
  label?: string
}

export function ThinkingIndicator({ className = '', size = 'md', label }: ThinkingIndicatorProps) {
  const dotSize = { sm: 'w-1.5 h-1.5', md: 'w-2 h-2', lg: 'w-2.5 h-2.5' }[size]
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="flex items-center gap-1">
        {[0, 1, 2].map((i) => (
          <span key={i} className={`${dotSize} rounded-full bg-gray-400 animate-bounce`}
            style={{ animationDelay: `${i * 150}ms`, animationDuration: '800ms' }} />
        ))}
      </div>
      {label && <span className="text-xs text-gray-500">{label}</span>}
    </div>
  )
}

export default MarkdownText
```
