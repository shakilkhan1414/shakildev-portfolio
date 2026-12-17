import { FINE_POINTER_QUERY } from '../hooks/useFinePointer'

/**
 * Motion's reducedMotion setting for the whole site. On touch devices transform animations (slides, scale) are
 * turned off and only fades run: while an element slides, iOS Safari/Chrome pull everything after it on the page
 * into one huge GPU layer, and parts of the page paint black while you scroll. Mouse/trackpad devices keep full
 * motion and still honour the visitor's reduced-motion setting. This is a context value, not markup, so reading
 * the device during render cannot cause a hydration mismatch.
 */
export function motionPolicy(win: Pick<Window, 'matchMedia'> | null = typeof window === 'undefined' ? null : window): 'always' | 'user' {
  if (!win) return 'user'
  return win.matchMedia(FINE_POINTER_QUERY).matches ? 'user' : 'always'
}
