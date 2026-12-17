import { StrictMode, startTransition } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/theme.css'
import App from './App'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The production build ships prerendered HTML; hydrate it. In dev the root is empty.
// Hydrating inside a transition lets React yield to the browser, keeping the page responsive on slow phones.
// The build writes the logo/icon sprite into the page (see entry-server.tsx). In dev there is no build step, so add it here.
if (import.meta.env.DEV) {
  void import('./components/ui/SvgSprite').then(({ SvgSprite }) => {
    const holder = document.body.insertBefore(document.createElement('div'), root)
    createRoot(holder).render(<SvgSprite />)
  })
}

if (root.firstElementChild) startTransition(() => void hydrateRoot(root, app))
else createRoot(root).render(app)
