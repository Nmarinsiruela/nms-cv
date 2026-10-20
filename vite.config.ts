import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Served from https://nmarinsiruela.github.io/nms-cv/ (GitHub Pages project site).
  base: '/nms-cv/',
  plugins: [react()],
})
