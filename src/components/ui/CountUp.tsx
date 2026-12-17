import { revealOnce } from '../../lib/reveal'
import { cubicBezier, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

const easeOut = cubicBezier(0.16, 1, 0.3, 1)

/**
 * Counts up to `to` once when scrolled into view; shows the final value at once under reduced motion.
 * A plain frame loop: motion's animate() would pull its whole timeline engine into the bundle for one number.
 */
export function CountUp({ to, suffix = '', duration = 1.8 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, revealOnce)
  const reduced = useReducedMotionPref()
  const [value, setValue] = useState(to)

  useEffect(() => {
    // useInView with once: true never flips back, so this runs once; StrictMode re-runs restart it cleanly.
    if (reduced || !inView) return
    let frame = 0
    let start: number | undefined
    const tick = (now: number) => {
      start ??= now
      const t = Math.min((now - start) / (duration * 1000), 1)
      setValue(Math.round(easeOut(t) * to))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [reduced, inView, to, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  )
}
