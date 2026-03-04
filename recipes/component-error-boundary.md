# Error Boundary

React class component `ErrorBoundary` that catches rendering errors in its subtree. Shows a default "Something went wrong" screen with a reload button, or a custom `fallback` prop. Use around any section that might throw (async data, third-party widgets, etc.).

## Dependencies
- React (`Component`)
- Tailwind CSS

## Usage

```tsx
import { ErrorBoundary } from '@/components/ErrorBoundary'

// Basic — shows default error screen
<ErrorBoundary>
  <RiskyComponent />
</ErrorBoundary>

// Custom fallback
<ErrorBoundary fallback={<div className="p-4 text-red-500">Failed to load</div>}>
  <Chart data={data} />
</ErrorBoundary>
```

## Source

```tsx
'use client'

import { Component, ReactNode } from 'react'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: unknown) {
    console.error('Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
              <p className="text-gray-600 mb-4">
                {this.state.error?.message || 'An unexpected error occurred'}
              </p>
              <button
                onClick={() => window.location.reload()}
                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
              >
                Reload Page
              </button>
            </div>
          </div>
        )
      )
    }
    return this.props.children
  }
}
```

## Tips

- Wrap each major page section or data-dependent widget independently
- Use a custom `fallback` for inline errors (keep the rest of the page visible)
- For Next.js App Router, you can also use the built-in `error.tsx` convention for page-level errors — `ErrorBoundary` is best for sub-page sections
