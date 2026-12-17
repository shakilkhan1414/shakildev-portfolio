import { useEffect, useRef, useState } from 'react'
import { scrollToTop } from '../../lib/smoothScroll'
import { Icon } from './Icon'

const R = 21
const CIRCUMFERENCE = 2 * Math.PI * R

/**
 * Round "back to top" button, bottom right on every screen size. It appears once the visitor has scrolled past most of
 * the first screen, and its gradient ring fills as the page is read. While hidden it is inert, so keyboard and
 * screen-reader users never land on an invisible control. Scroll position is read at most once per frame.
 */
export function BackToTop() {
  const [show, setShow] = useState(false)
  const ring = useRef<SVGCircleElement>(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const y = window.scrollY
      const max = document.documentElement.scrollHeight - window.innerHeight
      setShow(y > window.innerHeight * 0.8)
      const read = max > 0 ? Math.min(1, y / max) : 0
      if (ring.current) ring.current.style.strokeDashoffset = (CIRCUMFERENCE * (1 - read)).toFixed(2)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      inert={!show}
      className={`fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 transition-[opacity,translate,visibility] duration-300 sm:bottom-8 sm:right-8 ${
        show ? 'visible translate-y-0 opacity-100' : 'invisible pointer-events-none translate-y-3 opacity-0'
      }`}
    >
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => {
          scrollToTop()
          document.getElementById('top')?.focus({ preventScroll: true })
        }}
        className="glass group relative grid size-12 place-items-center rounded-full text-text shadow-[0_10px_30px_-10px_rgba(34,211,238,0.55)] transition hover:-translate-y-0.5 hover:text-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan"
      >
        <svg aria-hidden="true" viewBox="0 0 48 48" className="absolute inset-0 size-full -rotate-90">
          <defs>
            <linearGradient id="back-to-top-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
          </defs>
          <circle cx="24" cy="24" r={R} fill="none" stroke="rgb(148 163 184 / 0.18)" strokeWidth="2.5" />
          <circle
            ref={ring}
            data-progress
            cx="24"
            cy="24"
            r={R}
            fill="none"
            stroke="url(#back-to-top-ring)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE.toFixed(2)}
            style={{ strokeDashoffset: CIRCUMFERENCE.toFixed(2) }}
          />
        </svg>
        <Icon name="arrowUp" className="size-5 transition group-hover:-translate-y-0.5" />
      </button>
    </div>
  )
}
