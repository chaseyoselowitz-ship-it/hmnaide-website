import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'

// Starts a page. In a production build the page's HTML is already filled in
// by scripts/prerender.mjs (so search engines and AI crawlers can read it),
// and React takes over that HTML. In dev the page starts empty.
export function mount(node) {
  const root = document.getElementById('root')
  const app = <StrictMode>{node}</StrictMode>
  if (root.hasChildNodes()) hydrateRoot(root, app)
  else createRoot(root).render(app)

  // Links like /#faq from another page: jump to the section once it exists.
  const id = decodeURIComponent(window.location.hash.slice(1))
  if (id) {
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }
}
