import { useId } from 'react'

type Props = { variant?: 'mark' | 'full'; className?: string }

/** Hexagon "S" mark built from code chevrons, plus the "shakildev" wordmark. */
export function Logo({ variant = 'full', className = '' }: Props) {
  const id = useId().replace(/:/g, '')
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="size-9 shrink-0 drop-shadow-[0_0_10px_rgba(34,211,238,0.35)]">
        <defs>
          <linearGradient id={`lg${id}`} x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#22d3ee" />
            <stop offset=".55" stopColor="#a78bfa" />
            <stop offset="1" stopColor="#f472b6" />
          </linearGradient>
        </defs>
        <path d="M32 4 56.2 18v28L32 60 7.8 46V18Z" stroke={`url(#lg${id})`} strokeWidth="3.5" strokeLinejoin="round" />
        <path d="M41 21H28l-6 6.5 6 5.5h8l6 5.5-6 6.5H23" stroke={`url(#lg${id})`} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {variant === 'full' && (
        <span className="font-display text-xl font-semibold tracking-tight text-text">
          shakil<span className="text-gradient">dev</span>
        </span>
      )}
      <span className="sr-only">MD Shakil Khan, home</span>
    </span>
  )
}
