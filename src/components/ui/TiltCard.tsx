import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react'
import type { PointerEvent, ReactNode } from 'react'
import { useFinePointer } from '../../hooks/useFinePointer'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

/**
 * 3D tilt + cursor spotlight on mouse/trackpad devices. On touch devices (and under reduced motion) it is a
 * plain wrapper: no perspective or 3D layer, since iOS runs out of graphics memory with large 3D layers.
 */
export function TiltCard({ children, maxTilt = 8, className = '' }: { children: ReactNode; maxTilt?: number; className?: string }) {
  const reduced = useReducedMotionPref()
  const fine = useFinePointer()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rx = useSpring(useTransform(py, [0, 1], [maxTilt, -maxTilt]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(px, [0, 1], [-maxTilt, maxTilt]), { stiffness: 150, damping: 18 })
  const sx = useTransform(px, (v) => `${v * 100}%`)
  const sy = useTransform(py, (v) => `${v * 100}%`)
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${sx} ${sy}, rgba(34,211,238,0.16), transparent 60%)`

  const tilt = fine && !reduced

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (!tilt || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  function reset() {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <div className={tilt ? `[perspective:1200px] ${className}` : className} onPointerMove={onMove} onPointerLeave={reset}>
      <motion.div style={tilt ? { rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' } : undefined} className="relative">
        {children}
        {tilt && <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit]" style={{ background: spotlight }} />}
      </motion.div>
    </div>
  )
}
