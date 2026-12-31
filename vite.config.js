import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Social crawlers need absolute URLs. Vercel exposes the production domain at
// build time; elsewhere, set SITE_URL. With neither, the tags are left out.
function absoluteSocialTags() {
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const site = process.env.SITE_URL ?? (host && `https://${host}`)

  return {
    name: 'absolute-social-tags',
    transformIndexHtml() {
      if (!site) return []
      const url = new URL('/', site).href
      const image = new URL('/og.jpg', site).href
      return [
        { tag: 'link', attrs: { rel: 'canonical', href: url }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:url', content: url }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image', content: image }, injectTo: 'head' },
      ]
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), absoluteSocialTags()],
  // three.js loads on its own, after the page is already usable.
  build: { chunkSizeWarningLimit: 600 },
})
