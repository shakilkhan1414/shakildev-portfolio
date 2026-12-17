import { readFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'

for (const vp of [{ width: 360, height: 800 }, { width: 1440, height: 900 }]) {
  test(`no horizontal overflow and no console errors at ${vp.width}px`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(String(e)))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    await page.setViewportSize(vp)
    await page.goto('/', { waitUntil: 'networkidle' })
    for (let y = 0; y < 20000; y += 700) await page.evaluate((v) => window.scrollTo(0, v), y)
    await page.waitForTimeout(500)
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)
    expect(errors).toEqual([])
  })
}

test('mobile menu opens and Contact scrolls the contact section into view', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'Open menu' }).click()
  await page.getByRole('navigation', { name: 'Mobile' }).getByRole('link', { name: 'Contact' }).click()
  await expect(page.locator('#contact')).toBeInViewport({ ratio: 0.1, timeout: 5000 })
})

test('reduced motion renders no WebGL canvas', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(800)
  await expect(page.locator('canvas')).toHaveCount(0)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('MD Shakil Khan')
  await ctx.close()
})

test('prerendered HTML contains the content and SEO tags', async () => {
  const html = readFileSync('dist/index.html', 'utf8')
  expect(html).toContain('MD Shakil Khan')
  expect(html).toContain('300K+')
  expect(html).toMatch(/<title>[^<]*MD Shakil Khan[^<]*<\/title>/)
  expect(html).toMatch(/<meta name="description" content="[^"]{50,}"/)
  expect(html).toContain('property="og:image" content="https://shakildev.com/og.png"')
  expect(html).toContain('<link rel="canonical" href="https://shakildev.com/"')
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  expect(ld).not.toBeNull()
  expect(JSON.parse(ld![1])['@type']).toBe('Person')
})

test('the CV downloads as a PDF', async ({ request }) => {
  const res = await request.get('/cv/MD_Shakil_Khan_CV.pdf')
  expect(res.status()).toBe(200)
  expect((await res.body()).subarray(0, 4).toString()).toBe('%PDF')
})

test('prerendered sections are visible before (or without) JavaScript', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false })
  const page = await ctx.newPage()
  await page.goto('/')
  const opacity = (sel: string) => page.locator(sel).first().evaluate((el) => {
    let o = 1
    for (let e: Element | null = el; e; e = e.parentElement) o *= Number(getComputedStyle(e).opacity)
    return o
  })
  expect(await opacity('#about-title')).toBe(1)
  expect(await opacity('#work article h3')).toBe(1)
  expect(await opacity('#experience li')).toBe(1)
  await ctx.close()
})

test('glass panels are frosted (backdrop blur) on mouse/trackpad devices', async ({ browser, browserName }) => {
  test.skip(browserName !== 'chromium', 'the desktop project runs on Chromium (Edge)')
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, hasTouch: false, isMobile: false })
  const page = await ctx.newPage()
  await page.goto('/', { waitUntil: 'networkidle' })
  expect(await page.evaluate(() => matchMedia('(hover: hover) and (pointer: fine)').matches)).toBe(true)
  expect(await page.locator('.glass').first().evaluate((el) => getComputedStyle(el).backdropFilter)).toContain('blur')
  await ctx.close()
})

test('the hero orb draws its particles on desktop (plain WebGL)', async ({ browser, browserName }) => {
  test.skip(browserName !== 'chromium', 'the desktop project runs on Chromium (Edge)')
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, hasTouch: false, isMobile: false })
  const page = await ctx.newPage()
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(String(e)))
  await page.goto('/', { waitUntil: 'load' })
  const canvas = page.locator('#top canvas')
  await expect(canvas).toHaveCount(1, { timeout: 20000 })
  await page.addStyleTag({ content: '#top .pop > :not(:first-child) { visibility: hidden !important }' })
  await page.waitForTimeout(1500)
  const { default: sharp } = await import('sharp')
  const { data, info } = await sharp(await canvas.screenshot()).raw().toBuffer({ resolveWithObject: true })
  let lit = 0
  for (let i = 0; i < data.length; i += info.channels) if (Math.max(data[i], data[i + 1], data[i + 2]) > 120) lit++
  expect(lit).toBeGreaterThan(1500)
  expect(errors).toEqual([])
  await ctx.close()
})

test('every logo and icon points at a drawing in the page sprite, and draws', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' })
  const result = await page.evaluate(() => {
    const uses = [...document.querySelectorAll<SVGUseElement>('use')]
    const missing = uses.map((u) => u.getAttribute('href')!).filter((h) => !document.querySelector(h))
    const shown = uses.filter((u) => u.closest('svg')!.getBoundingClientRect().width > 0)
    const blank = shown.filter((u) => u.getBBox().width === 0).map((u) => u.getAttribute('href'))
    return { count: uses.length, shown: shown.length, missing, blank }
  })
  expect(result.count).toBeGreaterThan(30)
  expect(result.shown).toBeGreaterThan(10)
  expect(result.missing).toEqual([])
  expect(result.blank).toEqual([])
})

// Guards the iOS black-area bug: on a phone the page must not need giant GPU layers or much more graphics memory than
// the page itself, with the hero's touch animations running and anywhere down the page. Measured in Edge with an
// iPhone profile (WebKit has no layer inspection); this is how the bug was found and its fixes were checked.
test('on a phone, the page needs no giant GPU layers and little extra graphics memory', async ({ browser, browserName }) => {
  test.skip(browserName !== 'chromium', 'layer inspection needs Chromium')
  const { devices } = await import('@playwright/test')
  const ctx = await browser.newContext({ ...devices['iPhone 13'] })
  const page = await ctx.newPage()
  const cdp = await ctx.newCDPSession(page)
  await page.goto('/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(1500)
  let layers: { width: number; height: number; drawsContent: boolean }[] = []
  cdp.on('LayerTree.layerTreeDidChange', (e) => { if (e.layers) layers = e.layers })
  await cdp.send('LayerTree.enable')
  const height = await page.evaluate(() => document.documentElement.scrollHeight)
  for (const at of [0, 0.25, 0.5, 0.75]) {
    await page.evaluate((y) => window.scrollTo(0, y), height * at)
    // Let the sections' one-off fade-ins finish: they hold short-lived layers while they run, on the old page too.
    await page.waitForTimeout(2000)
    await page.evaluate(() => window.scrollBy(0, 1))
    await page.waitForTimeout(500)
    const drawn = layers.filter((l) => l.drawsContent)
    // The page's own scrolling layer is the only one allowed to be taller than two screens.
    const giant = drawn.filter((l) => l.height > 2 * 844 && l.height < height - 10).map((l) => `${l.width}x${l.height}`)
    const pageLayer = drawn.reduce((s, l) => (l.height >= height - 10 ? s + l.width * l.height : s), 0)
    const extraMB = ((drawn.reduce((s, l) => s + l.width * l.height, 0) - pageLayer) * 4 * 9) / 1e6
    expect(giant, `giant layers at ${at * 100}%`).toEqual([])
    expect(extraMB, `graphics memory beyond the page layer at ${at * 100}%`).toBeLessThan(40)
  }
  await ctx.close()
})

for (const width of [360, 390]) {
  test(`on a ${width}px phone, all six tech chips sit on screen without covering each other`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width, height: 800 }, hasTouch: true, isMobile: true })
    const page = await ctx.newPage()
    await page.goto('/', { waitUntil: 'networkidle' })
    await page.waitForTimeout(800)
    // Room for the drift (7px each way) is included.
    const boxes = await page.locator('[data-chip]').evaluateAll((els) =>
      els.filter((e) => getComputedStyle(e).display !== 'none').map((e) => {
        const r = e.getBoundingClientRect()
        return { name: e.textContent, left: r.left - 7, right: r.right + 7, top: r.top - 9, bottom: r.bottom + 9 }
      }),
    )
    expect(boxes.map((b) => b.name)).toHaveLength(6)
    for (const b of boxes) {
      expect(b.left, `${b.name} left edge`).toBeGreaterThanOrEqual(0)
      expect(b.right, `${b.name} right edge`).toBeLessThanOrEqual(width)
    }
    for (const a of boxes) for (const b of boxes) {
      if (a === b) continue
      const overlap = a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom
      expect(overlap, `${a.name} overlaps ${b.name}`).toBe(false)
    }
    await ctx.close()
  })
}

for (const vp of [{ width: 360, height: 740 }, { width: 1440, height: 900 }]) {
  test(`a back-to-top button appears after scrolling and returns to the top (${vp.width}px)`, async ({ page }) => {
    await page.setViewportSize(vp)
    await page.goto('/', { waitUntil: 'networkidle' })
    const button = page.getByRole('button', { name: 'Back to top' })
    await expect(button).toBeHidden()
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight * 0.6))
    await expect(button).toBeVisible()
    const box = (await button.boundingBox())!
    expect(box.width).toBeGreaterThanOrEqual(44)
    expect(box.x + box.width).toBeLessThanOrEqual(vp.width)
    expect(box.y + box.height).toBeLessThanOrEqual(vp.height)
    await button.click()
    await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 5000 }).toBeLessThan(5)
    await expect(button).toBeHidden()
  })
}
