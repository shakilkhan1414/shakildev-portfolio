import { useEffect, useMemo, useRef } from 'react'
import { TechLogo } from '../components/ui/TechLogo'

/** Interactive 3D sphere of tech logos: Fibonacci points, projected in JS each frame. Drag to spin; idles with auto-rotation. */
export function TechSphere({ items }: { items: string[] }) {
  const stage = useRef<HTMLDivElement>(null)
  const nodes = useRef<(HTMLLIElement | null)[]>([])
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
    let ax = -0.25
    let ay = 0
    let vx = 0.0012
    let vy = 0.0035
    let dragging = false
    let lx = 0
    let ly = 0
    let raf = 0
    let visible = true

    const frame = () => {
      if (!dragging) {
        ay += vy
        ax += vx * Math.sin(ay * 0.5)
        vy += (0.0035 - vy) * 0.02
      }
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
        node.style.opacity = String(0.2 + depth * 0.8)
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
      vy = (e.clientX - lx) * 0.004
      vx = (e.clientY - ly) * 0.002
      ay += vy
      ax = Math.max(-1.2, Math.min(1.2, ax - (e.clientY - ly) * 0.004))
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
