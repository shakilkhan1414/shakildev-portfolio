import { StrictMode } from 'react'
import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from './App'
import { SvgSprite } from './components/ui/SvgSprite'

/** Used at build time by scripts/prerender.mjs to produce static HTML for SEO and fast first paint. */
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

/** The logo and icon sprite. prerender.mjs writes it into the page outside the app, so the app's JS never carries it. */
export function renderSprite(): string {
  return renderToStaticMarkup(<SvgSprite />)
}
