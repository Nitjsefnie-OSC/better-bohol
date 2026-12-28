import { copyFile } from 'node:fs/promises'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vercel answers unknown addresses with 404.html and a 404 status.
// It is a copy of the app, which then shows its own "Page not found" page.
const notFoundPage = {
  name: 'not-found-page',
  apply: 'build',
  closeBundle: () => copyFile('dist/index.html', 'dist/404.html'),
}

export default defineConfig({ plugins: [react(), notFoundPage] })
