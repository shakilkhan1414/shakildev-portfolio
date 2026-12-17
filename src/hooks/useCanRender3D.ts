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
    const gl = (c.getContext('webgl2') || c.getContext('webgl')) as WebGLRenderingContext | null
    // Only a probe: give the GPU context back right away (iOS in particular has little graphics memory to spare).
    gl?.getExtension?.('WEBGL_lose_context')?.loseContext()
    return !!gl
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

/**
 * Like useCanRender3D, but only turns true once the page has loaded and the main thread is idle, so heavy 3D never
 * delays first paint or input. With `enabled` false (e.g. touch devices) it never probes WebGL at all.
 */
export function useDeferred3D(enabled = true, delayMs = 1200): boolean {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    if (!enabled || !canRender3D()) return
    let cancelled = false
    let idle = 0
    const timer: { id?: ReturnType<typeof setTimeout> } = {}
    const go = () => {
      const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }
      timer.id = setTimeout(() => {
        if (w.requestIdleCallback) idle = w.requestIdleCallback(() => !cancelled && setOk(true), { timeout: 3000 })
        else if (!cancelled) setOk(true)
      }, delayMs)
    }
    if (document.readyState === 'complete') go()
    else window.addEventListener('load', go, { once: true })
    return () => {
      cancelled = true
      clearTimeout(timer.id)
      window.removeEventListener('load', go)
      const w = window as Window & { cancelIdleCallback?: (id: number) => void }
      if (idle) w.cancelIdleCallback?.(idle)
    }
  }, [enabled, delayMs])
  return ok
}
