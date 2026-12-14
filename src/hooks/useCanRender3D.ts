import { useEffect, useState } from 'react'

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Whether this device should get the WebGL scenes: motion allowed, WebGL present, not a weak or data-saving device. */
export function canRender3D(): boolean {
  if (typeof window === 'undefined' || prefersReducedMotion()) return false
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } }
  if (nav.connection?.saveData) return false
  if ((nav.hardwareConcurrency ?? 4) <= 2) return false
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

/** Starts false so server-rendered HTML and the first client render match; then settles to the real capability. */
export function useCanRender3D(): boolean {
  const [ok, setOk] = useState(false)
  useEffect(() => setOk(canRender3D()), [])
  return ok
}
