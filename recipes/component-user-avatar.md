# User Avatar

Avatar component with 4 sizes (sm/md/lg/xl) and 2 shapes (rounded-full / rounded-lg). Falls back to a deterministic Unsplash face photo when no `src` is provided, keyed consistently by username hash.

## Dependencies
- Next.js `Image`
- Tailwind CSS

## Usage

```tsx
import UserAvatar from '@/components/UserAvatar'

// With explicit image
<UserAvatar src={user.avatar} name={user.name} size="md" />

// Fallback (deterministic from name)
<UserAvatar name="Jane Doe" size="lg" />

// Square for sidebar
<UserAvatar name="Admin" size="sm" rounded="lg" />
```

## Sizes

| size | px |
|------|----|
| sm   | 32 |
| md   | 40 |
| lg   | 80 |
| xl   | 48 |

## Source

```tsx
'use client'

import Image from 'next/image'

const FALLBACK_AVATARS = [
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=80&h=80&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1507591064344-4c6ce005b126?w=80&h=80&fit=crop&crop=face',
] as const

function getAvatarForName(name: string): string {
  const idx = name.split('').reduce((a, b) => (a + b.charCodeAt(0)) % FALLBACK_AVATARS.length, 0)
  return FALLBACK_AVATARS[idx]
}

interface UserAvatarProps {
  src?: string | null
  name: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  className?: string
  rounded?: 'full' | 'lg'
}

const sizeMap = { sm: 32, md: 40, lg: 80, xl: 48 } as const

export default function UserAvatar({
  src, name, size = 'md', className = '', rounded = 'full',
}: UserAvatarProps) {
  const avatarSrc = src || getAvatarForName(name)
  const px = sizeMap[size]
  const roundedClass = rounded === 'lg' ? 'rounded-lg' : 'rounded-full'

  return (
    <div
      className={`flex-shrink-0 overflow-hidden ${roundedClass} ${className}`}
      style={{ width: px, height: px }}
    >
      <Image
        src={avatarSrc}
        alt={name}
        width={px}
        height={px}
        className={`w-full h-full object-cover ${roundedClass}`}
      />
    </div>
  )
}
```

Add the Unsplash domain to `next.config.js`:

```js
images: {
  domains: ['images.unsplash.com'],
}
```
