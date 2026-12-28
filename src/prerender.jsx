// Server-side render of every page, used only at build time by
// scripts/prerender.mjs. Each key matches a page's HTML file in dist/.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import Pricing from './components/Pricing.jsx'
import Events from './components/Events.jsx'
import ContactUs from './components/ContactUs.jsx'
import ElonOptin from './components/ElonOptin.jsx'
import Support from './components/Support.jsx'

const PAGES = {
  'index.html': App,
  'pricing.html': Pricing,
  'events.html': Events,
  'contact-us.html': ContactUs,
  'elon.html': ElonOptin,
  'support.html': Support,
}

export function render(page) {
  const Page = PAGES[page]
  return renderToString(
    <StrictMode>
      <Page />
    </StrictMode>,
  )
}

export const pages = Object.keys(PAGES)
