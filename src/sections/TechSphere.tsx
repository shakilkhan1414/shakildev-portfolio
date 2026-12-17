import { useEffect, useMemo, useRef } from 'react'
import { TechLogo } from '../components/ui/TechLogo'
import { useFinePointer } from '../hooks/useFinePointer'
import { chipOpacity, IDLE, idleStep, type SphereState } from './sphereMotion'

/**
 * Interactive 3D sphere of tech logos: Fibonacci points, projected in JS each frame. Drag to spin; idles with
 * auto-rotation. Touch devices redraw every other frame (two motion steps per draw, so the same speed): it halves
 * the style and paint work on phones, where this section otherwise keeps the main thread ~35% busy.
 */
export function TechSphere({ items }: { items: string[] }) {
  const stage = useRef<HTMLDivElement>(null)
  const nodes = useRef<(HTMLLIElement | null)[]>([])
  const fine = useFinePointer()
  const fineRef = useRef(fine)
  fineRef.current = fine
  const points = useMemo(() => {
    const n = items.length
    const golden = Math.PI * (3 - Math.sqrt(5))
    return items.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      return [Math.cos(golden * i) * r, y, Math.sin(golden * i) * r] as const
    })
  }, [items])

  useEffect(() => {
    const el = stage.current
    if (!el) return
    let s: SphereState = { ax: -0.25, ay: 0, vx: IDLE.vx, vy: IDLE.vy }
    let tick = 0
    let dragging = false
    let lx = 0
    let ly = 0
    let raf = 0
    let visible = true

    const frame = () => {
      const every = fineRef.current ? 1 : 2
      if ((tick++ % every) !== 0) {
        if (visible) raf = requestAnimationFrame(frame)
        return
      }
      if (!dragging) for (let k = 0; k < every; k++) s = idleStep(s)
      const { ax, ay } = s
      const R = el.clientWidth * 0.4
      const [sx, cx, sy, cy] = [Math.sin(ax), Math.cos(ax), Math.sin(ay), Math.cos(ay)]
      points.forEach(([x, y, z], i) => {
        const x1 = x * cy + z * sy
        const z1 = -x * sy + z * cy
        const y2 = y * cx - z1 * sx
        const z2 = y * sx + z1 * cx
        const depth = (z2 + 1) / 2
        const node = nodes.current[i]
        if (!node) return
        // 2D transform + opacity only: no per-chip GPU layer or blur, which iOS Safari can't afford x40 every frame.
        node.style.transform = `translate(-50%, -50%) translate(${x1 * R}px, ${y2 * R}px) scale(${0.55 + depth * 0.65})`
        node.style.opacity = String(chipOpacity(depth))
        node.style.zIndex = String(Math.round(depth * 100))
      })
      if (visible) raf = requestAnimationFrame(frame)
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible) raf = requestAnimationFrame(frame)
    })
    io.observe(el)

    const down = (e: PointerEvent) => {
      dragging = true
      lx = e.clientX
      ly = e.clientY
      el.setPointerCapture(e.pointerId)
    }
    const move = (e: PointerEvent) => {
      if (!dragging) return
      const vy = (e.clientX - lx) * 0.004
      s = { ax: Math.max(-1.2, Math.min(1.2, s.ax - (e.clientY - ly) * 0.004)), ay: s.ay + vy, vx: (e.clientY - ly) * 0.002, vy }
      lx = e.clientX
      ly = e.clientY
    }
    const up = () => {
      dragging = false
    }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
    }
  }, [points])

  return (
    <div
      ref={stage}
      data-testid="tech-sphere"
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-[300px] cursor-grab touch-pan-y select-none active:cursor-grabbing sm:max-w-[420px] lg:max-w-[520px]"
    >
      <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.12),transparent_65%)]" />
      <div className="absolute inset-[9%] rounded-full border border-cyan/10" />
      <ul className="absolute left-1/2 top-1/2">
        {items.map((name, i) => (
          <li
            key={name}
            ref={(n) => {
              nodes.current[i] = n
            }}
            className="absolute left-0 top-0 flex items-center gap-2 whitespace-nowrap rounded-xl border border-line bg-[#0e1530] p-1.5 sm:px-2.5"
          >
            <TechLogo name={name} className="size-5" />
            <span className="hidden text-xs font-medium text-text sm:inline">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
