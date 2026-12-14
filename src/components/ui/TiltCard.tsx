import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react'
import type { PointerEvent, ReactNode } from 'react'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

/** 3D tilt + cursor spotlight on mouse; static on touch and under reduced motion. */
export function TiltCard({ children, maxTilt = 8, className = '' }: { children: ReactNode; maxTilt?: number; className?: string }) {
  const reduced = useReducedMotionPref()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rx = useSpring(useTransform(py, [0, 1], [maxTilt, -maxTilt]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(px, [0, 1], [-maxTilt, maxTilt]), { stiffness: 150, damping: 18 })
  const sx = useTransform(px, (v) => `${v * 100}%`)
  const sy = useTransform(py, (v) => `${v * 100}%`)
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${sx} ${sy}, rgba(34,211,238,0.16), transparent 60%)`

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  function reset() {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <div className={`[perspective:1200px] ${className}`} onPointerMove={onMove} onPointerLeave={reset}>
      <motion.div style={reduced ? undefined : { rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} className="relative">
        {children}
        {!reduced && <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit]" style={{ background: spotlight }} />}
      </motion.div>
    </div>
  )
}
