/**
 * Brand colours from Simple Icons (CC0). The drawings themselves live in the page sprite (SvgSprite), so the app's
 * JavaScript only carries these colours. sprite.test.tsx checks this list against the sprite and Simple Icons.
 */
export const logoHex: Record<string, string> = {
  Laravel: 'FF2D20', PHP: '777BB4', 'Spring Boot': '6DB33F', Java: '000000', JWT: '000000', React: '61DAFB',
  'Next.js': '000000', 'Vue.js': '4FC08D', TypeScript: '3178C6', JavaScript: 'F7DF1E', 'Tailwind CSS': '06B6D4',
  Bootstrap: '7952B3', HTML5: 'E34F26', CSS3: '663399', Flutter: '02569B', Dart: '0175C2', Firebase: 'DD2C00',
  MySQL: '4479A1', PostgreSQL: '4169E1', MongoDB: '47A248', Redis: 'FF4438', Docker: '6172FF', Linux: 'FCC624',
  Git: 'F03C2E', GitHub: '181717', Postman: 'FF6C37', WordPress: '21759B', 'Claude Code': 'D97757', Ollama: '000000',
}

function readable(hex: string) {
  const n = parseInt(hex, 16)
  const lum = (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
  return lum < 0.32 ? '#e6edf7' : `#${hex}`
}

/** Sprite id of a logo, e.g. "Spring Boot" → "logo-spring-boot". */
export const logoId = (name: string) => `logo-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`

/** Brand logo from Simple Icons (CC0), drawn from the page sprite, or a monogram when none exists. */
export function TechLogo({ name, className = 'size-6' }: { name: string; className?: string }) {
  const hex: string | undefined = logoHex[name]
  if (!hex) {
    const mono = name.replace(/[^A-Za-z ]/g, '').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()
    return (
      <span aria-hidden="true" className={`grid place-items-center rounded-md bg-gradient-to-br from-cyan/30 to-violet/30 font-mono text-[10px] font-bold text-text ${className}`}>
        {mono}
      </span>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill={readable(hex)}>
      <use href={`#${logoId(name)}`} />
    </svg>
  )
}
