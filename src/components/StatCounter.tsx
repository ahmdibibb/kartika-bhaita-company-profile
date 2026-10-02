'use client'

import { useEffect, useRef, useState } from 'react'

interface StatCounterProps {
  value: string
  duration?: number
  className?: string
}

export function StatCounter({ value, duration = 2200, className }: StatCounterProps) {
  const [displayValue, setDisplayValue] = useState<string>(value)
  const hasAnimatedRef = useRef(false)
  const elementRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    // Parse the value: e.g. "55+", "500+", "20+", "$1,000", "98%"
    const match = value.match(/^([^\d]*)([\d,.]+)([^\d]*)$/)
    if (!match) return

    const prefix = match[1] || ''
    const rawDigits = match[2]
    const suffix = match[3] || ''
    const hasCommas = rawDigits.includes(',')
    const targetNumber = parseFloat(rawDigits.replace(/,/g, ''))

    if (isNaN(targetNumber)) return

    // Set initial display to 0 once mounted on client before viewport intersection
    if (!hasAnimatedRef.current) {
      setDisplayValue(`${prefix}0${suffix}`)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true

          let startTimestamp: number | null = null

          const step = (timestamp: number) => {
            if (!startTimestamp) startTimestamp = timestamp
            const elapsed = timestamp - startTimestamp
            const progress = Math.min(elapsed / duration, 1)

            // Smooth easeOutExpo curve for dynamic rolling deceleration
            const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
            const current = Math.floor(ease * targetNumber)

            const formatted = hasCommas ? current.toLocaleString('en-US') : current.toString()
            setDisplayValue(`${prefix}${formatted}${suffix}`)

            if (progress < 1) {
              requestAnimationFrame(step)
            } else {
              setDisplayValue(value)
            }
          }

          requestAnimationFrame(step)
        }
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
      }
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [value, duration])

  return (
    <span ref={elementRef} className={className}>
      {displayValue}
    </span>
  )
}
