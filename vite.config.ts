import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

import { seo } from './scripts/seo-plugin'
import { site } from './src/site.config'

/**
 * base '/' cobre o domínio próprio (www.letzdesignstudio.com.br) e as rotas
 * aninhadas (/curso). Para publicar em user.github.io/repo, defina VITE_BASE_PATH.
 */
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react(), tailwindcss(), seo(site)],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
