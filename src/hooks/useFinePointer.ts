import { useEffect, useState } from 'react'

/** Mouse/trackpad devices. Same query as the CSS `fine` variant in theme.css. */
export const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'

/**
 * Whether the device has a mouse or trackpad. Hover-only effects (3D tilt, cursor spotlight) and endless
 * decorative animations run only there: on phones they cannot be used, and on iOS they cost graphics
 * layers that make parts of the page paint black. Starts false so server-rendered HTML and the first
 * client render match (touch-safe), then settles to the real value.
 */
export function useFinePointer(): boolean {
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia(FINE_POINTER_QUERY)
    setFine(mq.matches)
    const on = (e: MediaQueryListEvent) => setFine(e.matches)
    mq.addEventListener?.('change', on)
    return () => mq.removeEventListener?.('change', on)
  }, [])
  return fine
}
