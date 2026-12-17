import { expect, test, type Page } from '@playwright/test'

/** Cumulative opacity of an element (its own and every ancestor's). */
const visibility = (page: Page, sel: string) =>
  page.locator(sel).evaluateAll((els) =>
    els.map((el) => {
      let o = 1
      for (let e: Element | null = el; e; e = e.parentElement) o *= Number(getComputedStyle(e).opacity)
      return { id: el.id || el.tagName, o }
    }),
  )

/** Waits until scrolling (including smooth-scroll easing) has stopped. */
const settle = (page: Page) =>
  page.waitForFunction(() => new Promise<boolean>((ok) => { const y = scrollY; setTimeout(() => ok(Math.abs(scrollY - y) < 1), 250) }))

/** Every section heading must become fully visible (within a few seconds; slow engines deliver scroll events late). */
const expectNoBlankSections = (page: Page) =>
  expect.poll(async () => (await visibility(page, "main section h2")).filter((h) => h.o < 0.99), { timeout: 6000 }).toEqual([])

test('on a phone, sections you scroll past are never left blank', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true })
  const page = await ctx.newPage()
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.waitForFunction(() => document.querySelectorAll('[data-island]:not([data-ready])').length === 0)
  await page.waitForTimeout(500)
  // a fast flick: jump straight to the bottom without passing through the sections in between
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
  await settle(page)
  await expectNoBlankSections(page)
  await ctx.close()
})

const sizes = [
  { name: 'small phone', width: 320, height: 640, touch: true },
  { name: 'phone landscape', width: 844, height: 390, touch: true },
  { name: 'iPad portrait', width: 820, height: 1180, touch: true },
  { name: 'iPad landscape', width: 1180, height: 820, touch: true },
  { name: 'laptop', width: 1366, height: 768, touch: false },
  { name: '4K desktop', width: 2560, height: 1440, touch: false },
]

for (const s of sizes) {
  test(`${s.name} (${s.width}x${s.height}): fits the screen, navigable, nothing left blank`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: s.width, height: s.height }, hasTouch: s.touch })
    const page = await ctx.newPage()
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(String(e)))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    await page.goto('/', { waitUntil: 'networkidle' })
    await expect(page.getByRole('heading', { level: 1 })).toBeInViewport()
    const menu = page.getByRole('button', { name: 'Open menu' })
    if (s.width < 768) await expect(menu).toBeVisible()
    else await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible()
    for (let y = 0; y < 30000; y += Math.round(s.height * 0.8)) await page.evaluate((v) => window.scrollTo(0, v), y)
    await settle(page)
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)
    await expectNoBlankSections(page)
    expect(errors).toEqual([])
    await ctx.close()
  })
}
