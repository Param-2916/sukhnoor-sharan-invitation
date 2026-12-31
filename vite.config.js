import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import c from './src/config/invitation.js'
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  const site = (env.VITE_SITE_URL || '/').replace(/\/?$/, '/')
  const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
  return {
    base: env.VITE_BASE || './',
    plugins: [react(), { name: 'seo', transformIndexHtml: h => h.replaceAll('%TITLE%', esc(c.seo.title)).replaceAll('%DESC%', esc(c.seo.description)).replaceAll('%SITE%', site) }]
  }
})
