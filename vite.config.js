import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { PRICING_FAQS } from './src/prices.js'

// Writes the pricing FAQs into pricing.html as FAQPage structured data, so
// search engines see them without running the page's JavaScript.
function pricingFaqSchema() {
  return {
    name: 'pricing-faq-schema',
    transformIndexHtml(html, ctx) {
      if (!ctx.path.endsWith('pricing.html')) return html
      const schema = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: PRICING_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }
      return html.replace(
        '</head>',
        `  <script type="application/ld+json">${JSON.stringify(schema)}</script>\n  </head>`,
      )
    },
  }
}

// https://vite.dev/config/
// Multi-page build: the marketing landing (index.html), the standalone
// contact page (contact-us.html), the events page (events.html) and the
// pricing page (pricing.html), and the /elon playbook opt-in (elon.html).
// Paths are relative to the project root.
export default defineConfig({
  plugins: [react(), pricingFaqSchema()],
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
