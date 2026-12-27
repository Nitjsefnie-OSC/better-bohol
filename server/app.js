import express from 'express'
import newsRoutes from './newsRoutes.js'
import weatherRoutes from './weatherRoutes.js'

const app = express()
app.disable('x-powered-by')

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))
app.use('/api/news', newsRoutes)
app.use('/api/weather', weatherRoutes)

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }))
app.use('/api', (error, req, res, next) => {
  if (res.headersSent) return next(error)
  if (error.code !== 'DATABASE_NOT_CONFIGURED') console.error(error)
  // Visitors never see internal details; those stay in the server log.
  res.status(503).json({ error: 'This information is not available right now.' })
})

export default app
