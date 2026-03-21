'use client'

import { useEffect, useRef, useState } from 'react'

// ── ChatView ──────────────────────────────────────────────────────────────────
// Full-featured chat UI: message list, input bar, AI typing indicator,
// streaming support via SSE, and copy-to-clipboard. No external library.
// Web equivalent of ShipSwift's SWChat module.

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: Date
  status?: 'sending' | 'sent' | 'error'
}

interface ChatViewProps {
  /** Initial messages to display */
  initialMessages?: ChatMessage[]
  /** POST endpoint for AI responses. If omitted, you manage messages yourself. */
  apiUrl?: string
  /** Extra headers (e.g. Authorization) */
  headers?: Record<string, string>
  /** Placeholder text in input */
  placeholder?: string
  /** AI assistant name shown above messages */
  assistantName?: string
  /** Called when a new user message is sent */
  onSend?: (message: string, history: ChatMessage[]) => void
  /** Called when AI response arrives (non-streaming) */
  onResponse?: (message: ChatMessage) => void
  className?: string
}

function generateId() {
  return Math.random().toString(36).slice(2)
}

export function ChatView({
  initialMessages = [],
  apiUrl,
  headers = {},
  placeholder = 'Ask anything…',
  assistantName = 'AI',
  onSend,
  onResponse,
  className = '',
}: ChatViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const [streamingId, setStreamingId] = useState<string | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, thinking])

  const sendMessage = async () => {
    const text = input.trim()
    if (!text || thinking) return
    setInput('')

    const userMsg: ChatMessage = {
      id: generateId(),
      role: 'user',
      content: text,
      timestamp: new Date(),
      status: 'sent',
    }

    setMessages(prev => [...prev, userMsg])
    onSend?.(text, [...messages, userMsg])

    if (!apiUrl) return

    setThinking(true)

    try {
      const res = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify({ message: text, history: messages.map(m => ({ role: m.role, content: m.content })) }),
      })

      if (!res.ok) throw new Error(`HTTP ${res.status}`)

      const contentType = res.headers.get('content-type') ?? ''

      // Streaming response (SSE or text/plain chunked)
      if (contentType.includes('text/event-stream') || contentType.includes('text/plain')) {
        const id = generateId()
        setStreamingId(id)
        const assistantMsg: ChatMessage = { id, role: 'assistant', content: '', timestamp: new Date(), status: 'sent' }
        setMessages(prev => [...prev, assistantMsg])
        setThinking(false)

        const reader = res.body?.getReader()
        const decoder = new TextDecoder()
        if (reader) {
          while (true) {
            const { done, value } = await reader.read()
            if (done) break
            const chunk = decoder.decode(value)
            const lines = chunk.split('\n')
            for (const line of lines) {
              const data = line.startsWith('data: ') ? line.slice(6) : line
              if (data === '[DONE]' || !data.trim()) continue
              try {
                const parsed = JSON.parse(data)
                const delta = parsed.choices?.[0]?.delta?.content ?? parsed.text ?? data
                setMessages(prev => prev.map(m => m.id === id ? { ...m, content: m.content + delta } : m))
              } catch {
                setMessages(prev => prev.map(m => m.id === id ? { ...m, content: m.content + data } : m))
              }
            }
          }
        }
        setStreamingId(null)
      } else {
        // JSON response
        const json = await res.json()
        const content = json.content ?? json.message ?? json.text ?? JSON.stringify(json)
        const assistantMsg: ChatMessage = { id: generateId(), role: 'assistant', content, timestamp: new Date(), status: 'sent' }
        setMessages(prev => [...prev, assistantMsg])
        onResponse?.(assistantMsg)
        setThinking(false)
      }
    } catch {
      setMessages(prev => [...prev, {
        id: generateId(),
        role: 'assistant',
        content: 'Sorry, something went wrong. Please try again.',
        timestamp: new Date(),
        status: 'error',
      }])
      setThinking(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className={`flex flex-col h-full ${className}`}>
      {/* Message list */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 min-h-0">
        {messages.filter(m => m.role !== 'system').map(msg => (
          <MessageBubble key={msg.id} msg={msg} assistantName={assistantName} isStreaming={msg.id === streamingId} />
        ))}
        {thinking && <ThinkingBubble name={assistantName} />}
        <div ref={bottomRef} />
      </div>

      {/* Input bar */}
      <div className="border-t border-white/10 px-4 py-3 flex gap-3 items-end shrink-0">
        <textarea
          ref={inputRef}
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          rows={1}
          className="flex-1 resize-none bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-white/25 leading-relaxed max-h-32 overflow-y-auto"
          style={{ fieldSizing: 'content' } as React.CSSProperties}
        />
        <button
          onClick={sendMessage}
          disabled={!input.trim() || thinking}
          className="shrink-0 w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center disabled:opacity-40 hover:bg-gray-100 transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 2L11 13" /><path d="M22 2L15 22 11 13 2 9l20-7z" />
          </svg>
        </button>
      </div>
    </div>
  )
}

// ── Message Bubble ────────────────────────────────────────────────────────────

function MessageBubble({ msg, assistantName, isStreaming }: { msg: ChatMessage; assistantName: string; isStreaming: boolean }) {
  const isUser = msg.role === 'user'
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(msg.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
      {/* Avatar */}
      <div className={`w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-xs font-bold mt-0.5 ${isUser ? 'bg-white text-black' : 'bg-white/10 text-gray-300'}`}>
        {isUser ? 'U' : assistantName[0].toUpperCase()}
      </div>

      {/* Bubble */}
      <div className={`group max-w-[80%] relative ${isUser ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
        {!isUser && <span className="text-xs text-gray-500 ml-1">{assistantName}</span>}
        <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
          isUser
            ? 'bg-white text-black rounded-tr-sm'
            : 'bg-white/8 text-gray-200 rounded-tl-sm border border-white/8'
        }`}>
          {msg.content}
          {isStreaming && <span className="inline-block w-1 h-4 bg-gray-400 ml-0.5 animate-pulse" />}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-600">
            {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          {!isUser && (
            <button onClick={copy} className="text-xs text-gray-600 hover:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
              {copied ? '✓ Copied' : 'Copy'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

function ThinkingBubble({ name }: { name: string }) {
  return (
    <div className="flex gap-3">
      <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold text-gray-300">
        {name[0].toUpperCase()}
      </div>
      <div className="bg-white/8 border border-white/8 px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-1">
        {[0, 1, 2].map(i => (
          <span key={i} className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce"
            style={{ animationDelay: `${i * 150}ms`, animationDuration: '800ms' }} />
        ))}
      </div>
    </div>
  )
}

export default ChatView
