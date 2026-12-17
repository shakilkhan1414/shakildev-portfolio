import {
  siClaude, siCss, siDart, siDocker, siFirebase, siFlutter, siGit, siGithub, siHtml5, siJavascript, siJsonwebtokens,
  siLaravel, siLinux, siMongodb, siMysql, siNextdotjs, siOllama, siOpenjdk, siPhp, siPostgresql, siPostman, siReact,
  siRedis, siSpringboot, siTailwindcss, siTypescript, siVuedotjs, siWordpress, siBootstrap,
} from 'simple-icons'

type SimpleIcon = { path: string; hex: string; title: string }

// Named imports keep the bundle small (the package has 3000+ icons).
const map: Record<string, SimpleIcon> = {
  Laravel: siLaravel, PHP: siPhp, 'Spring Boot': siSpringboot, Java: siOpenjdk, JWT: siJsonwebtokens,
  React: siReact, 'Next.js': siNextdotjs, 'Vue.js': siVuedotjs, TypeScript: siTypescript, JavaScript: siJavascript,
  'Tailwind CSS': siTailwindcss, Bootstrap: siBootstrap, HTML5: siHtml5, CSS3: siCss, Flutter: siFlutter, Dart: siDart,
  Firebase: siFirebase, MySQL: siMysql, PostgreSQL: siPostgresql, MongoDB: siMongodb, Redis: siRedis, Docker: siDocker,
  Linux: siLinux, Git: siGit, GitHub: siGithub, Postman: siPostman, WordPress: siWordpress, 'Claude Code': siClaude, Ollama: siOllama,
}

function readable(hex: string) {
  const n = parseInt(hex, 16)
  const lum = (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
  return lum < 0.32 ? '#e6edf7' : `#${hex}`
}

/** Sprite id of a logo, e.g. "Spring Boot" → "logo-spring-boot". */
const logoId = (name: string) => `logo-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`

/** Every logo drawing once, as <symbol>s for the page sprite (see SvgSprite). */
export function LogoSymbols() {
  return (
    <>
      {Object.entries(map).map(([name, icon]) => (
        <symbol key={name} id={logoId(name)} viewBox="0 0 24 24">
          <path d={icon.path} />
        </symbol>
      ))}
    </>
  )
}

/** Brand logo from Simple Icons (CC0), drawn from the page sprite, or a monogram when none exists. */
export function TechLogo({ name, className = 'size-6' }: { name: string; className?: string }) {
  const icon: SimpleIcon | undefined = map[name]
  if (!icon) {
    const mono = name.replace(/[^A-Za-z ]/g, '').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase()
    return (
      <span aria-hidden="true" className={`grid place-items-center rounded-md bg-gradient-to-br from-cyan/30 to-violet/30 font-mono text-[10px] font-bold text-text ${className}`}>
        {mono}
      </span>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill={readable(icon.hex)}>
      <use href={`#${logoId(name)}`} />
    </svg>
  )
}
