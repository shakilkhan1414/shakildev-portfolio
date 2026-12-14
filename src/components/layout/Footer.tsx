import { profile } from '../../content'
import { Logo } from '../brand/Logo'
import { Icon } from '../ui/Icon'

export function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 py-10 sm:flex-row sm:px-8">
        <div className="flex flex-col items-center gap-2 sm:items-start">
          <Logo />
          <p className="text-sm text-muted">
            © <span suppressHydrationWarning>{new Date().getFullYear()}</span> {profile.name}. Built with React, Three.js and a lot of coffee.
          </p>
        </div>
        <ul className="flex items-center gap-2">
          {profile.socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target={s.icon === 'mail' ? undefined : '_blank'}
                rel={s.icon === 'mail' ? undefined : 'noopener noreferrer'}
                className="grid size-10 place-items-center rounded-xl text-muted ring-1 ring-line transition hover:text-cyan hover:ring-cyan/50"
              >
                <Icon name={s.icon} label={s.label} className="size-[18px]" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
