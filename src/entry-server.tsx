import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

/** Used at build time by scripts/prerender.mjs to produce static HTML for SEO and fast first paint. */
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}
