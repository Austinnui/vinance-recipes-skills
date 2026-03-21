// icons.tsx
import React from 'react'

export const IconColors = {
  agents:        '#935DFF',
  answerEngine:  '#23FFBD',
  promptVolumes: '#ED3A70',
  agentAnalytics:'#67CAF2',
  shopping:      '#FFEA35',
}

export const UserGroupIcon = ({ color = 'currentColor' }: { color?: string }) => (
  <svg viewBox="0 0 24 24" fill={color} className="w-4 h-4">
    <path fillRule="evenodd"
      d="M8.25 6.75a3.75 3.75 0 1 1 7.5 0 3.75 3.75 0 0 1-7.5 0ZM15.75 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM2.25 9.75a3 3 0 1 1 6 0 3 3 0 0 1-6 0ZM6.31 15.117A6.745 6.745 0 0 1 12 12a6.745 6.745 0 0 1 6.709 7.498.75.75 0 0 1-.372.568A12.696 12.696 0 0 1 12 21.75c-2.305 0-4.47-.612-6.337-1.684a.75.75 0 0 1-.372-.568 6.787 6.787 0 0 1 1.019-4.38Z"
      clipRule="evenodd"
    />
  </svg>
)

// Feature icon map for iterating
export const AgentsFeatureIcons = [
  { icon: UserGroupIcon,        label: 'Refine your audience' },
  { icon: DocumentDuplicateIcon, label: 'Dozens of templates' },
  { icon: ArrowRightLeftIcon,   label: 'Control your agents' },
  { icon: SquarePlusIcon,       label: 'Integrate with your stack' },
]
