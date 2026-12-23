import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// Multi-page build: the marketing landing (index.html), the standalone
// contact page (contact-us.html), the events page (events.html) and the
// pricing page (pricing.html), and the /elon playbook opt-in (elon.html).
// Paths are relative to the project root.
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        contact: 'contact-us.html',
        events: 'events.html',
        pricing: 'pricing.html',
        elon: 'elon.html',
        support: 'support.html',
      },
    },
  },
})
