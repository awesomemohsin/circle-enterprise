'use client'

import { useEffect, useRef, useState } from 'react'

type AnimatedCounterProps = {
  target: number
  padZero?: boolean
  durationMs?: number
}

export function AnimatedCounter({
  target,
  padZero = true,
  durationMs = 900,
}: AnimatedCounterProps) {
  const [value, setValue] = useState(0)
  const startedRef = useRef(false)
  const ref = useRef<HTMLSpanElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setValue(target)
      return
    }

    const runAnimation = () => {
      if (startedRef.current) return
      startedRef.current = true

      const start = performance.now()
      const step = (now: number) => {
        const elapsed = now - start
        const t = Math.min(1, elapsed / durationMs)
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - t, 3)
        setValue(Math.round(eased * target))
        if (t < 1) {
          requestAnimationFrame(step)
        }
      }
      requestAnimationFrame(step)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            runAnimation()
            observer.disconnect()
          }
        }
      },
      { threshold: 0.3 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [target, durationMs])

  const formatted =
    padZero && value < 10 ? `0${value}` : String(value)

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
    </span>
  )
}
