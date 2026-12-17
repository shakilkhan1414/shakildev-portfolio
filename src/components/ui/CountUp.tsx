import { revealOnce } from '../../lib/reveal'
import { animate, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

/** Counts up to `to` once when scrolled into view; shows the final value at once under reduced motion. */
export function CountUp({ to, suffix = '', duration = 1.8 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, revealOnce)
  const reduced = useReducedMotionPref()
  const [value, setValue] = useState(to)

  useEffect(() => {
    // useInView with once: true never flips back, so this runs once; StrictMode re-runs restart it cleanly.
    if (reduced || !inView) return
    const controls = animate(0, to, { duration, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [reduced, inView, to, duration])

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  )
}
