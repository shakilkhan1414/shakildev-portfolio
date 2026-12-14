import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

export function RotatingRole({ roles, interval = 2800 }: { roles: string[]; interval?: number }) {
  const [i, setI] = useState(0)
  const reduced = useReducedMotionPref()
  useEffect(() => {
    if (reduced || roles.length < 2) return
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), interval)
    return () => clearInterval(t)
  }, [reduced, roles.length, interval])

  return (
    <>
    <span className="sr-only">{roles.join(', ')}</span>
    <span className="relative inline-grid h-[1.25em] overflow-hidden align-bottom" aria-hidden="true">
      <AnimatePresence initial={false}>
        <motion.span
          key={roles[i]}
          initial={{ y: '100%', opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: '-100%', opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-gradient col-start-1 row-start-1 whitespace-nowrap"
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
    </>
  )
}
