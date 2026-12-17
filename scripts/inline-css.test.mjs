import { inlineStylesheets } from './inline-css.mjs'

const html = '<head><link rel="icon" href="/favicon.svg" /><link rel="stylesheet" crossorigin href="/assets/index-AB12.css"></head><body></body>'

it('replaces the render-blocking stylesheet link with the CSS itself', () => {
  const out = inlineStylesheets(html, (href) => (href === '/assets/index-AB12.css' ? 'body{color:red}' : ''))
  expect(out).toContain('<style>body{color:red}</style>')
  expect(out).not.toContain('rel="stylesheet"')
  expect(out).toContain('<link rel="icon" href="/favicon.svg" />')
})

it('refuses to inline CSS that could break out of the <style> element', () => {
  expect(() => inlineStylesheets(html, () => 'a{}</style><script>x</script>')).toThrow(/style/)
})

it('fails loudly when the build output has no stylesheet link (template changed)', () => {
  expect(() => inlineStylesheets('<head></head>', () => '')).toThrow(/stylesheet/)
})
