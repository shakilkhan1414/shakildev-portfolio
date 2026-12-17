import { AnimatePresence, motion, type Variants } from 'motion/react'
import { useEffect, useState } from 'react'
import { useFinePointer } from '../../hooks/useFinePointer'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

const ease = [0.22, 1, 0.36, 1] as const

const word: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.028 } },
  exit: { transition: { staggerChildren: 0.012 } },
}
const letter: Variants = {
  hidden: { opacity: 0, y: '0.55em', filter: 'blur(8px)' },
  show: { opacity: 1, y: '0em', filter: 'blur(0px)', transition: { duration: 0.55, ease } },
  exit: { opacity: 0, y: '-0.45em', filter: 'blur(6px)', transition: { duration: 0.3, ease: 'easeIn' } },
}
/** Touch devices: the same rise and fade without the blur filter, which is costly to paint per letter on phones. */
const letterPlain: Variants = {
  hidden: { opacity: 0, y: '0.55em' },
  show: { opacity: 1, y: '0em', transition: { duration: 0.55, ease } },
  exit: { opacity: 0, y: '-0.45em', transition: { duration: 0.3, ease: 'easeIn' } },
}

/**
 * Role headline: each role sweeps in letter by letter (rise + de-blur), the old one drifts up and out,
 * and a thin bar fills while a role is shown, hinting that the next one is coming. The line reserves
 * the size of the longest role, so nothing below it ever moves.
 */
/** `paused` stops the rotation, e.g. while the hero is scrolled out of view. */
export function RotatingRole({ roles, interval = 3200, paused = false }: { roles: string[]; interval?: number; paused?: boolean }) {
  const reduced = useReducedMotionPref()
  const fine = useFinePointer()
  const [i, setI] = useState(0)
  const animate = !reduced && roles.length > 1

  useEffect(() => {
    if (!animate || paused) return
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), interval)
    return () => clearInterval(t)
  }, [animate, paused, roles.length, interval])

  const longest = roles.reduce((a, b) => (b.length > a.length ? b : a), '')
  const role = roles[i] ?? ''

  return (
    <>
      <span className="sr-only">{roles.join(', ')}</span>
      <span aria-hidden="true" className="relative inline-grid align-top">
        <span data-spacer className="invisible col-start-1 row-start-1 whitespace-pre">
          {longest}
        </span>
        <AnimatePresence initial={false}>
          <motion.span
            key={role}
            data-role={role}
            variants={word}
            initial="hidden"
            animate="show"
            exit="exit"
            className="col-start-1 row-start-1 whitespace-pre text-center lg:text-left"
          >
            {[...role].map((ch, k) => (
              <motion.span key={k} variants={fine ? letter : letterPlain} className="text-gradient inline-block whitespace-pre">
                {ch}
              </motion.span>
            ))}
          </motion.span>
        </AnimatePresence>
        {animate && (
          <span className="pointer-events-none absolute -bottom-2 left-1/2 h-[2px] w-16 -translate-x-1/2 overflow-hidden rounded-full bg-white/10 lg:left-0 lg:translate-x-0">
            <motion.span
              key={i}
              className="block h-full origin-left rounded-full bg-gradient-to-r from-cyan via-violet to-pink"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: interval / 1000, ease: 'linear' }}
            />
          </span>
        )}
      </span>
    </>
  )
}
