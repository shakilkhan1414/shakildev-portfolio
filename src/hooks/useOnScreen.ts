import { useEffect, useState, type RefObject } from 'react'

/**
 * Whether the element is in the viewport. Starts `true` (so prerendered HTML and the first render never mark the
 * element as paused) and follows every report from its own observer, including a first "not visible" one when
 * the page is opened further down (e.g. at #contact).
 */
export function useOnScreen(ref: RefObject<Element | null>): boolean {
  const [on, setOn] = useState(true)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [ref])
  return on
}
