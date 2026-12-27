import path from 'node:path'
import express from 'express'
import app from './server/app.js'

const dev = process.argv.includes('--dev')
const port = Number(process.env.PORT) || 3000

if (dev) {
  const { createServer } = await import('vite')
  const vite = await createServer({ server: { middlewareMode: true } })
  app.use(vite.middlewares)
} else {
  const dist = path.join(import.meta.dirname, 'dist')
  app.use(express.static(dist))
  // Every other address is a page, so React Router decides what to show.
  app.use((req, res) => res.sendFile(path.join(dist, 'index.html')))
}

// Local development is only reachable from this computer.
app.listen(port, dev ? '127.0.0.1' : undefined, error => {
  if (error) throw error
  console.log(`Better Bohol is running at http://localhost:${port}`)
})
