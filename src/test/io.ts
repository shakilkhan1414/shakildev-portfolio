/** Replaces IntersectionObserver with one the test drives: `show(el, true)` reports el entering the viewport. */
export function controllableIO() {
  const observers: { cb: IntersectionObserverCallback; els: Set<Element>; self: IntersectionObserver }[] = []
  class IO {
    cb: IntersectionObserverCallback
    els = new Set<Element>()
    constructor(cb: IntersectionObserverCallback) {
      this.cb = cb
      observers.push({ cb, els: this.els, self: this as unknown as IntersectionObserver })
    }
    observe(el: Element) { this.els.add(el) }
    unobserve(el: Element) { this.els.delete(el) }
    disconnect() { this.els.clear() }
    takeRecords() { return [] }
  }
  const prev = window.IntersectionObserver
  window.IntersectionObserver = IO as never
  globalThis.IntersectionObserver = IO as never
  return {
    observed: () => observers.flatMap((o) => [...o.els]),
    show(el: Element, isIntersecting: boolean, top = 0) {
      for (const o of observers)
        if (o.els.has(el))
          o.cb([{ target: el, isIntersecting, intersectionRatio: isIntersecting ? 1 : 0, boundingClientRect: { top } as DOMRect } as IntersectionObserverEntry], o.self)
    },
    restore() {
      window.IntersectionObserver = prev
      globalThis.IntersectionObserver = prev
    },
  }
}
