import Lenis from 'lenis'
import { prefersReducedMotion } from '../hooks/useCanRender3D'

let lenis: Lenis | null = null

/** Starts Lenis smooth scrolling (skipped under reduced motion and on touch screens, where native scrolling is better). Anchor links are handled by Lenis' anchors option. */
export function startSmoothScroll(): () => void {
  if (prefersReducedMotion() || lenis || window.matchMedia('(pointer: coarse)').matches) return () => {}
  lenis = new Lenis({ anchors: { offset: -72 }, lerp: 0.11 })
  let raf = 0
  const loop = (t: number) => {
    lenis?.raf(t)
    raf = requestAnimationFrame(loop)
  }
  raf = requestAnimationFrame(loop)
  return () => {
    cancelAnimationFrame(raf)
    lenis?.destroy()
    lenis = null
  }
}

/** Scrolls back to the top: through Lenis where it runs (desktop), natively elsewhere; instantly under reduced motion. */
export function scrollToTop(): void {
  if (lenis) lenis.scrollTo(0)
  else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}
