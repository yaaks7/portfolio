import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { sitePages } from './.design-system/scripts/site-pages.ts'
import { PAGES, SITE_URL } from './src/site.ts'

export default defineConfig({
  plugins: [react(), tailwindcss(), sitePages({ url: SITE_URL, pages: PAGES })],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: { port: 3000, open: true },
})
