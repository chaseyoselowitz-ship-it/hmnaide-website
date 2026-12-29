import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { PRICING_FAQS } from './src/prices.js'
import { HOME_FAQS, faqText } from './src/faqs.js'
import { BUSINESS, PAGES, eventSchemas, headTags } from './src/seo.js'

// Each page's FAQs, written as FAQPage structured data.
const FAQ_PAGES = {
  'index.html': HOME_FAQS.map((f) => ({ q: f.q, a: faqText(f) })),
  'pricing.html': PRICING_FAQS,
}

const faqPage = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})

const ldJson = (data) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`

// Writes each page's title, description, canonical link, social preview tags
// and structured data into its HTML, so search engines and AI crawlers see
// them without running the page's JavaScript. Page details live in src/seo.js.
function seoHead() {
  return {
    name: 'seo-head',
    transformIndexHtml(html, ctx) {
      const page = ctx.path.split('/').pop() || 'index.html'
      // Pages not listed in src/seo.js (like /booked, which is noindex) keep
      // their own head untouched.
      if (!PAGES[page]) return html
      const schemas = [BUSINESS]
      if (FAQ_PAGES[page]) schemas.push(faqPage(FAQ_PAGES[page]))
      if (page === 'events.html') schemas.push(...eventSchemas())
      const tags = [headTags(page), ...schemas.map(ldJson)].filter(Boolean)
      return html.replace('</head>', `    ${tags.join('\n    ')}\n  </head>`)
    },
  }
}

export default defineConfig({
  plugins: [react(), seoHead()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        contact: 'contact-us.html',
        events: 'events.html',
        pricing: 'pricing.html',
        elon: 'elon.html',
        support: 'support.html',
        booked: 'booked.html',
      },
    },
  },
})
