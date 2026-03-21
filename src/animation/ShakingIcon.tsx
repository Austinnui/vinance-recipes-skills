'use client'

import { useRef, useState } from 'react'

// ── ShakingIcon ───────────────────────────────────────────────────────────────
// An icon that shakes/wobbles to draw attention — notification badge style.
// Trigger: hover, click, or programmatic via ref.
// Web equivalent of ShipSwift's SWShakingIcon.

type ShakePreset = 'notify' | 'error' | 'wobble' | 'bounce'

interface ShakingIconProps {
  children: React.ReactNode
  /** What triggers the shake */
  trigger?: 'hover' | 'click' | 'auto'
  /** Preset shake style */
  preset?: ShakePreset
  /** Animation repeat count */
  repeat?: number
  /** Show a notification badge dot */
  badge?: boolean | number
  /** Badge color */
  badgeColor?: string
  className?: string
  onClick?: () => void
}

const KEYFRAMES: Record<ShakePreset, string> = {
  notify: `
    0%,100%{transform:rotate(0deg)}
    10%     {transform:rotate(-15deg)}
    20%     {transform:rotate(15deg)}
    30%     {transform:rotate(-12deg)}
    40%     {transform:rotate(12deg)}
    50%     {transform:rotate(-8deg)}
    60%     {transform:rotate(8deg)}
    70%     {transform:rotate(-4deg)}
    80%     {transform:rotate(4deg)}
    90%     {transform:rotate(-2deg)}
  `,
  error: `
    0%,100%{transform:translateX(0)}
    10%    {transform:translateX(-8px)}
    30%    {transform:translateX(8px)}
    50%    {transform:translateX(-6px)}
    70%    {transform:translateX(6px)}
    90%    {transform:translateX(-2px)}
  `,
  wobble: `
    0%,100%{transform:rotate(0deg) scale(1)}
    25%    {transform:rotate(-5deg) scale(1.05)}
    75%    {transform:rotate(5deg) scale(1.05)}
  `,
  bounce: `
    0%,100%{transform:translateY(0)}
    30%    {transform:translateY(-8px)}
    60%    {transform:translateY(-4px)}
    80%    {transform:translateY(-2px)}
  `,
}

export function ShakingIcon({
  children,
  trigger = 'hover',
  preset = 'notify',
  repeat = 1,
  badge,
  badgeColor = '#ef4444',
  className = '',
  onClick,
}: ShakingIconProps) {
  const [shaking, setShaking] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout>>()
  const id = useRef(`shake-${Math.random().toString(36).slice(2)}`).current

  const startShake = () => {
    setShaking(false)
    clearTimeout(timerRef.current)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setShaking(true)
        timerRef.current = setTimeout(() => setShaking(false), 700 * repeat)
      })
    })
  }

  const handleClick = () => {
    if (trigger === 'click' || trigger === 'auto') startShake()
    onClick?.()
  }

  return (
    <>
      <style>{`
        @keyframes ${id}-shake {${KEYFRAMES[preset]}}
        .${id}-shaking { animation: ${id}-shake 0.7s ease both ${repeat > 1 ? repeat : ''}; }
      `}</style>
      <div
        className={`relative inline-flex items-center justify-center ${className} ${trigger === 'hover' ? 'group' : ''}`}
        onClick={handleClick}
        style={{ cursor: onClick || trigger === 'click' ? 'pointer' : 'default' }}
      >
        <div className={shaking || trigger === 'hover' ? '' : ''}>
          <div className={`${shaking ? `${id}-shaking` : ''} ${trigger === 'hover' ? `group-hover:${id}-shaking` : ''}`}>
            {/* For hover we use pure CSS; for click we toggle class */}
            {trigger === 'hover' ? (
              <>
                <style>{`.${id}-wrap:hover > .${id}-inner { animation: ${id}-shake 0.7s ease; }`}</style>
                <div className={`${id}-wrap`}>
                  <div className={`${id}-inner`}>{children}</div>
                </div>
              </>
            ) : (
              <div style={{ animation: shaking ? `${id}-shake 0.7s ease ${repeat}` : 'none' }}>
                {children}
              </div>
            )}
          </div>
        </div>

        {/* Badge */}
        {badge !== undefined && badge !== false && (
          <div
            className="absolute -top-1 -right-1 min-w-[16px] h-4 rounded-full flex items-center justify-center text-[10px] font-bold text-white px-1"
            style={{ background: badgeColor }}
          >
            {typeof badge === 'number' ? (badge > 99 ? '99+' : badge) : ''}
          </div>
        )}
      </div>
    </>
  )
}

// ── ShakeButton ───────────────────────────────────────────────────────────────
// Button that shakes on error/validation failure.

interface ShakeButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  shakeOn?: 'error' | 'click'
  shake?: boolean
}

export function ShakeButton({ children, shakeOn = 'click', shake = false, className = '', ...props }: ShakeButtonProps) {
  const [shaking, setShaking] = useState(false)
  const id = useRef(`sbtn-${Math.random().toString(36).slice(2)}`).current

  const trigger = () => {
    setShaking(false)
    requestAnimationFrame(() => requestAnimationFrame(() => {
      setShaking(true)
      setTimeout(() => setShaking(false), 600)
    }))
  }

  return (
    <>
      <style>{`@keyframes ${id}-err {
        0%,100%{transform:translateX(0)}
        20%{transform:translateX(-8px)}
        40%{transform:translateX(8px)}
        60%{transform:translateX(-5px)}
        80%{transform:translateX(5px)}
      }`}</style>
      <button
        style={{ animation: (shaking || shake) ? `${id}-err 0.5s ease` : 'none' }}
        onClick={e => { if (shakeOn === 'click') trigger(); props.onClick?.(e) }}
        className={className}
        {...props}
      >
        {children}
      </button>
    </>
  )
}

export default ShakingIcon
