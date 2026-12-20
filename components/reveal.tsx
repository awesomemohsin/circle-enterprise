'use client'

import { useEffect, useRef, useState } from 'react'

export type RevealVariant = 'up' | 'left' | 'right' | 'scale' | 'line'

type RevealProps = {
  children?: React.ReactNode
  className?: string
  delayMs?: number
  variant?: RevealVariant
}

export function Reveal({
  children,
  className = '',
  delayMs = 0,
  variant = 'up',
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.unobserve(el)
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const hiddenClass =
    variant === 'left'
      ? 'reveal-left-hidden'
      : variant === 'right'
        ? 'reveal-right-hidden'
        : variant === 'scale'
          ? 'reveal-scale-hidden'
          : variant === 'line'
            ? 'reveal-line-hidden'
            : 'reveal-up-hidden'

  const visibleClass =
    variant === 'line' ? 'reveal-line-visible' : 'reveal-visible'

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`${visible ? visibleClass : hiddenClass} ${className}`}
    >
      {children}
    </div>
  )
}
