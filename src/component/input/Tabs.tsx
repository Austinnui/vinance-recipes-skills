'use client'

import { useState, ReactNode } from 'react'

interface TabItem {
  id: string
  label: string
  content?: ReactNode
  badge?: number
  disabled?: boolean
}

interface TabsProps {
  tabs: TabItem[]
  defaultTab?: string
  activeTab?: string
  onChange?: (id: string) => void
  variant?: 'underline' | 'pill'
  className?: string
}

export default function Tabs({
  tabs,
  defaultTab,
  activeTab: controlledActive,
  onChange,
  variant = 'underline',
  className = '',
}: TabsProps) {
  const [internalActive, setInternalActive] = useState(defaultTab ?? tabs[0]?.id ?? '')
  const active = controlledActive ?? internalActive

  const handleChange = (id: string) => {
    setInternalActive(id)
    onChange?.(id)
  }

  const activeTab = tabs.find((t) => t.id === active)

  if (variant === 'pill') {
    return (
      <div className={className}>
        <div className="flex gap-1 p-1 bg-white/5 rounded-xl w-fit mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => !tab.disabled && handleChange(tab.id)}
              disabled={tab.disabled}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 disabled:opacity-40 ${
                active === tab.id
                  ? 'bg-white text-black shadow-sm'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab.label}
              {tab.badge ? (
                <span className="ml-2 text-xs bg-blue-500 text-white px-1.5 py-0.5 rounded-full">
                  {tab.badge}
                </span>
              ) : null}
            </button>
          ))}
        </div>
        {activeTab?.content && <div>{activeTab.content}</div>}
      </div>
    )
  }

  // Underline variant (default)
  return (
    <div className={className}>
      <div className="flex border-b border-white/10 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => !tab.disabled && handleChange(tab.id)}
            disabled={tab.disabled}
            className={`relative px-4 py-3 text-sm font-medium transition-colors disabled:opacity-40 ${
              active === tab.id ? 'text-white' : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            {tab.label}
            {tab.badge ? (
              <span className="ml-2 text-xs bg-blue-500 text-white px-1.5 py-0.5 rounded-full">
                {tab.badge}
              </span>
            ) : null}
            {/* Active underline */}
            {active === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-white rounded-full" />
            )}
          </button>
        ))}
      </div>
      {activeTab?.content && <div>{activeTab.content}</div>}
    </div>
  )
}
