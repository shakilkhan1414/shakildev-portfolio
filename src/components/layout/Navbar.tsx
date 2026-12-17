import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { navItems, profile } from '../../content'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import { Logo } from '../brand/Logo'
import { Icon } from '../ui/Icon'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useScrollSpy()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const menuRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    menuRef.current?.querySelector<HTMLElement>('a')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    // The menu only exists below md. If the screen becomes wider while it is open (a phone rotated to landscape),
    // the menu and its toggle disappear: close it so the page is not left scroll-locked with no way out.
    const wide = window.matchMedia('(min-width: 768px)')
    const onWide = (e: { matches: boolean }) => e.matches && setOpen(false)
    if (wide.matches) setOpen(false)
    wide.addEventListener?.('change', onWide)
    return () => {
      document.removeEventListener('keydown', onKey)
      wide.removeEventListener?.('change', onWide)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 transition-all duration-300 sm:px-5 ${
          scrolled ? 'glass-nav h-14 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)]' : 'h-16 border border-transparent'
        }`}
      >
        <a href="#top" className="rounded-lg" aria-label="Shakil, back to top">
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? 'true' : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${
                    active === n.id ? 'text-text' : 'text-muted hover:text-text'
                  }`}
                >
                  {active === n.id && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/[0.07] ring-1 ring-cyan/30" />
                  )}
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.cvUrl}
            download
            className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-violet px-4 py-2 text-sm font-semibold text-bg shadow-[0_0_24px_-6px_rgba(34,211,238,0.7)] transition hover:brightness-110 sm:inline-flex"
          >
            <Icon name="download" /> CV
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="grid size-10 place-items-center rounded-xl text-text ring-1 ring-line md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'close' : 'menu'} className="size-5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            ref={menuRef}
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="glass-nav mx-auto mt-2 max-w-6xl rounded-2xl p-3 md:hidden"
          >
            <ul className="grid gap-1">
              {navItems.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-lg text-text hover:bg-white/5">
                    {n.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={profile.cvUrl}
                  download
                  onClick={() => setOpen(false)}
                  className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan to-violet px-4 py-3 font-semibold text-bg"
                >
                  <Icon name="download" /> Download CV
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
