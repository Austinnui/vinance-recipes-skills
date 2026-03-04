# Feature Icons

Collection of product feature SVG icons organised by section color. Each icon is a self-contained React component accepting an optional `color` prop. Includes named icon maps (`AgentsFeatureIcons`, etc.) for iterating over feature lists.

## Dependencies
- React

## Usage

```tsx
import {
  UserGroupIcon, MagnifyingGlassIcon, BarChartIcon,
  AgentsFeatureIcons, AnswerEngineFeatureIcons,
  IconColors,
} from '@/components/Icons'

// Single icon with section color
<UserGroupIcon color={IconColors.agents} />

// Render a feature list
{AgentsFeatureIcons.map(({ icon: Icon, label }) => (
  <div key={label} className="flex items-center gap-2">
    <Icon color={IconColors.agents} />
    <span>{label}</span>
  </div>
))}
```

## Icon Categories

| Category | Color | Icons |
|----------|-------|-------|
| Agents | `#935DFF` (purple) | UserGroupIcon, DocumentDuplicateIcon, ArrowRightLeftIcon, SquarePlusIcon |
| Answer Engine | `#23FFBD` (green) | MagnifyingGlassIcon, DiagonalArrowChartIcon, BarChartIcon, CursorClickIcon |
| Prompt Volumes | `#ED3A70` (pink) | (see source) |
| Agent Analytics | `#67CAF2` (blue) | PieChartIcon, LampIcon |
| Shopping | `#FFEA35` (yellow) | ChatBubbleIcon, TagIcon |

## Source

See `frontend/components/Icons.tsx` for all 20+ SVG icons. Below is the pattern to follow when adding new icons:

```tsx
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
```
