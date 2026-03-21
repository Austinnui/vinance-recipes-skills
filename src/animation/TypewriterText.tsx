'use client'

import { useState, useEffect } from 'react'

interface TypewriterTextProps {
  text?: string
  texts?: string[]
  typingSpeed?: number
  deletingSpeed?: number
  pauseMs?: number
  className?: string
  cursorClassName?: string
}

export default function TypewriterText({
  text,
  texts,
  typingSpeed = 70,
  deletingSpeed = 40,
  pauseMs = 1800,
  className = '',
  cursorClassName = 'text-purple-400',
}: TypewriterTextProps) {
  const strings = texts ?? (text ? [text] : [''])
  const [displayText, setDisplayText] = useState('')
  const [stringIndex, setStringIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [isPausing, setIsPausing] = useState(false)

  useEffect(() => {
    if (isPausing) return

    const current = strings[stringIndex]

    if (!isDeleting) {
      if (charIndex < current.length) {
        const timer = setTimeout(() => {
          setDisplayText(current.slice(0, charIndex + 1))
          setCharIndex((c) => c + 1)
        }, typingSpeed)
        return () => clearTimeout(timer)
      } else {
        // Finished typing — pause then delete (if more than one string)
        if (strings.length > 1) {
          setIsPausing(true)
          const timer = setTimeout(() => {
            setIsPausing(false)
            setIsDeleting(true)
          }, pauseMs)
          return () => clearTimeout(timer)
        }
      }
    } else {
      if (charIndex > 0) {
        const timer = setTimeout(() => {
          setDisplayText(current.slice(0, charIndex - 1))
          setCharIndex((c) => c - 1)
        }, deletingSpeed)
        return () => clearTimeout(timer)
      } else {
        setIsDeleting(false)
        setStringIndex((i) => (i + 1) % strings.length)
      }
    }
  }, [charIndex, isDeleting, isPausing, stringIndex, strings, typingSpeed, deletingSpeed, pauseMs])

  return (
    <span className={className}>
      {displayText}
      <span
        className={`inline-block w-[2px] h-[1em] ml-0.5 align-middle animate-[blink_1s_step-end_infinite] ${cursorClassName}`}
      />
    </span>
  )
}
