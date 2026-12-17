import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import type { PointerEvent } from 'react'
import { TechLogo } from '../../components/ui/TechLogo'
import { useFinePointer } from '../../hooks/useFinePointer'
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref'

// On phones (max-sm:) the outer chips sit closer in, so all six fit a 360px screen with room to drift, and the
// right-hand column sits a little lower, echoing the left one (14/42/70%) at 17/45/73%.
const chips = [
  { label: 'Laravel', cls: 'inline-flex left-[-6%] top-[14%]', delay: 0 },
  { label: 'React', cls: 'inline-flex right-[-4%] top-[8%] max-sm:top-[17%]', delay: 0.8 },
  { label: 'Next.js', cls: 'inline-flex left-[-16%] max-sm:left-[-5%] top-[42%]', delay: 1.2 },
  { label: 'TypeScript', cls: 'inline-flex right-[-16%] max-sm:right-[-5%] top-[34%] max-sm:top-[45%]', delay: 2 },
  { label: 'Spring Boot', cls: 'inline-flex right-[-10%] max-sm:right-[-6%] top-[62%] max-sm:top-[73%]', delay: 1.6 },
  { label: 'Flutter', cls: 'inline-flex left-[-8%] top-[70%]', delay: 2.4 },
]

/**
 * Width the portrait image is shown at, for picking the right file: the frame is 78vw (max 440px) and the image is
 * 122% of it, so 95vw up to 537px; on landscape phones the frame is min(32vw, 72vh). Keep index.html's preload in sync.
 */
export const PORTRAIT_SIZES = '(orientation: landscape) and (max-height: 520px) 39vw, (min-width: 564px) 537px, 95vw'

/**
 * Cut-out portrait that "pops" out of a holographic ring: one copy clipped to the circle, one to the area above its centre.
 * On mouse/trackpad devices it tilts toward the pointer in real 3D and the chips float in front of it. Touch screens
 * get flat 2D CSS animations instead (.portrait-ring / .portrait-chip in theme.css): the ring spins and the chips
 * drift. 3D layers are what made iOS run out of graphics memory and leave parts of the page black.
 */
export function PortraitFrame({ paused = false }: { paused?: boolean }) {
  const reduced = useReducedMotionPref()
  const depth = useFinePointer() && !reduced
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 14 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 14 })

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (!depth || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  const img = (style: string) => (
    <img
      src="/img/portrait/portrait-cutout-800.webp"
      srcSet="/img/portrait/portrait-cutout-400.webp 400w, /img/portrait/portrait-cutout-800.webp 800w"
      sizes={PORTRAIT_SIZES}
      width={800}
      height={745}
      alt=""
      aria-hidden="true"
      fetchPriority="high"
      className={`absolute bottom-0 left-1/2 w-[122%] max-w-none -translate-x-1/2 select-none ${style}`}
      draggable={false}
    />
  )

  return (
    <div
      className={`relative mx-auto aspect-square w-[78vw] max-w-[440px] short:w-[min(32vw,72vh)] ${depth ? '[perspective:1000px]' : ''}`}
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0)
        my.set(0)
      }}
    >
      <motion.div style={depth ? { rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' } : undefined} className="relative size-full">
        {/* rotating holographic ring */}
        <div className="portrait-ring absolute inset-0 rounded-full p-[2px] [background:conic-gradient(from_0deg,#22d3ee,#a78bfa,#f472b6,#22d3ee)] fine:motion-safe:animate-[spin_9s_linear_infinite]">
          <div className="size-full rounded-full bg-bg" />
        </div>
        <div className="absolute inset-[3%] rounded-full bg-[radial-gradient(circle_at_50%_35%,#16386a_0%,#0b1430_55%,#070b18_100%)] shadow-[inset_0_0_60px_rgba(34,211,238,0.18),0_0_80px_-10px_rgba(167,139,250,0.45)]" />
        <div className="absolute inset-[3%] overflow-hidden rounded-full opacity-40 [background:repeating-linear-gradient(0deg,rgba(34,211,238,0.08)_0_1px,transparent_1px_4px)]" />
        {/* pop-out: one element masked to (circle) ∪ (everything above the circle centre); head breaks out of the ring */}
        <div
          className="absolute inset-x-[3%] bottom-[3%] top-[-17%]"
          style={{
            transform: depth ? 'translateZ(30px)' : undefined,
            maskImage: 'radial-gradient(50% 41.2% at 50% 58.8%, #000 99.5%, transparent 100%), linear-gradient(#000, #000)',
            maskSize: '100% 100%, 100% 58.8%',
            maskRepeat: 'no-repeat',
            maskPosition: 'center, top',
            WebkitMaskImage: 'radial-gradient(50% 41.2% at 50% 58.8%, #000 99.5%, transparent 100%), linear-gradient(#000, #000)',
            WebkitMaskSize: '100% 100%, 100% 58.8%',
            WebkitMaskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center, top',
          }}
        >
          {img('')}
        </div>
        <span role="img" aria-label="Portrait of MD Shakil Khan" className="absolute inset-0" />

        {chips.map((c) => (
          <motion.span
            key={c.label}
            data-chip
            className={`portrait-chip glass absolute z-10 items-center gap-1.5 rounded-full py-1.5 pl-2 pr-3 font-mono text-xs text-text shadow-[0_0_20px_-6px_rgba(34,211,238,0.6)] ${c.cls}`}
            // Each chip starts at a different point of the touch-screen drift, so they never move in step.
            style={depth ? { z: 60 } : { animationDelay: `-${c.delay * 2}s` }}
            animate={depth && !paused ? { y: [0, -10, 0] } : depth ? { y: 0 } : undefined}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: c.delay }}
          >
            <span className="grid size-5 place-items-center rounded-full bg-white/[0.06]">
              <TechLogo name={c.label} className="size-3.5" />
            </span>
            {c.label}
          </motion.span>
        ))}
      </motion.div>
    </div>
  )
}
