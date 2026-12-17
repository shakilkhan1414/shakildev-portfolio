import { useEffect, useState } from 'react'

/**
 * Returns the id of the section currently in the reading band of the viewport. It watches every section on the
 * page (`main section[id]`), not only the ones in the menu: while a section without a menu entry is in view
 * (the hero, Clients, Fiverr), no menu item stays wrongly highlighted.
 */
export function useScrollSpy(selector = 'main section[id]'): string {
  const [active, setActive] = useState('')
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>(selector)]
    if (!els.length) return
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [selector])
  return active
}
