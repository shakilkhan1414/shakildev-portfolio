import { useEffect, useRef } from 'react'
import { createOrbRenderer, type OrbRenderer } from './orb/renderer'
import { currentHeroSceneSettings } from './sceneSettings'

const clamp = (v: number) => Math.max(-1, Math.min(1, v))

/**
 * WebGL particle orb behind the portrait (desktop only; see Hero). Loaded lazily, drawn with plain WebGL,
 * paused while scrolled out of view, and it leans toward the mouse.
 */
export default function HeroScene() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const settings = currentHeroSceneSettings()
    let made: OrbRenderer | null = null
    try {
      made = createOrbRenderer(canvas, settings)
    } catch {
      made = null // a shader the GPU rejects: the static glow behind the portrait is enough
    }
    if (!made) return
    const orb = made

    const fit = () => {
      const r = canvas.getBoundingClientRect()
      orb.resize(r.width, r.height, Math.min(window.devicePixelRatio || 1, settings.dpr[1]))
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(canvas)

    // The canvas ignores pointer events (it sits behind the portrait), so follow the mouse on the window.
    const pointer = { x: 0, y: 0 }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const r = canvas.getBoundingClientRect()
      pointer.x = clamp(((e.clientX - r.left) / r.width) * 2 - 1)
      pointer.y = clamp(-(((e.clientY - r.top) / r.height) * 2 - 1))
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    let raf = 0
    let last = 0
    const loop = (t: number) => {
      const dt = last ? Math.min((t - last) / 1000, 0.1) : 0
      last = t
      orb.frame(dt, pointer)
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (raf) return
      last = 0
      raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()))
    io.observe(canvas)
    start()

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      orb.dispose()
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 size-full" />
}
