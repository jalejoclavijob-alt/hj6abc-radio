import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import sitemap from '@astrojs/sitemap'

export default defineConfig({
  site: 'https://hj6abc.lat',
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/legal/') && !page.endsWith('/sobre/')
    })
  ],
  vite: {
    plugins: [tailwindcss()]
  }
})
