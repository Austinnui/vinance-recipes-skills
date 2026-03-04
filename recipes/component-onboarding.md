# Onboarding Flow

Multi-step onboarding wizard with progress indicator, animated slide transitions between steps, skip button, and completion callback. Self-contained — no router dependency.

## Dependencies
- React (`useState`)
- Tailwind CSS

## Usage

```tsx
import OnboardingFlow from '@/components/OnboardingFlow'

const steps = [
  {
    title: 'Welcome to DigitAI',
    description: 'Track how AI models mention your brand across millions of queries.',
    icon: '🎯',
  },
  {
    title: 'Connect Your Brand',
    description: 'Add your brand name and competitors to start monitoring.',
    icon: '🏢',
  },
  {
    title: "You're All Set",
    description: 'Your first report will be ready in 24 hours.',
    icon: '✅',
  },
]

<OnboardingFlow
  steps={steps}
  onComplete={() => router.push('/platform/dashboard')}
  onSkip={() => router.push('/platform/dashboard')}
/>
```

## Source

Create `frontend/components/OnboardingFlow.tsx`:

```tsx
'use client'

import { useState } from 'react'

interface OnboardingStep {
  title: string
  description: string
  icon?: string
  content?: React.ReactNode
}

interface OnboardingFlowProps {
  steps: OnboardingStep[]
  onComplete: () => void
  onSkip?: () => void
}

export default function OnboardingFlow({ steps, onComplete, onSkip }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [direction, setDirection] = useState<'forward' | 'back'>('forward')

  const isLast = currentStep === steps.length - 1

  const goNext = () => {
    setDirection('forward')
    if (isLast) {
      onComplete()
    } else {
      setCurrentStep((s) => s + 1)
    }
  }

  const goBack = () => {
    setDirection('back')
    setCurrentStep((s) => Math.max(0, s - 1))
  }

  const step = steps[currentStep]

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        {/* Progress dots */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === currentStep
                  ? 'w-8 bg-white'
                  : i < currentStep
                  ? 'w-4 bg-white/40'
                  : 'w-4 bg-white/10'
              }`}
            />
          ))}
        </div>

        {/* Step content */}
        <div
          key={currentStep}
          className="text-center space-y-6 animate-in fade-in duration-300"
        >
          {step.icon && (
            <div className="text-6xl mb-6">{step.icon}</div>
          )}
          <h1 className="text-3xl md:text-4xl font-bold text-white">{step.title}</h1>
          <p className="text-gray-400 text-lg leading-relaxed">{step.description}</p>
          {step.content && <div className="mt-6">{step.content}</div>}
        </div>

        {/* Navigation */}
        <div className="mt-12 flex items-center justify-between">
          <button
            onClick={goBack}
            className={`px-5 py-2.5 text-sm text-gray-400 hover:text-white transition-colors ${
              currentStep === 0 ? 'invisible' : ''
            }`}
          >
            ← Back
          </button>

          <button
            onClick={goNext}
            className="px-8 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-100 transition-colors text-sm"
          >
            {isLast ? 'Get Started' : 'Continue →'}
          </button>
        </div>

        {/* Skip */}
        {onSkip && !isLast && (
          <div className="mt-6 text-center">
            <button
              onClick={onSkip}
              className="text-sm text-gray-500 hover:text-gray-300 transition-colors"
            >
              Skip for now
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
```
