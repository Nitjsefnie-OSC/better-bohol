import express from 'express'
import newsRoutes from './newsRoutes.js'
import weatherRoutes from './weatherRoutes.js'

const app = express()
app.disable('x-powered-by')

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))
app.use('/api/news', newsRoutes)
app.use('/api/weather', weatherRoutes)

app.use('/api', (req, res) => res.status(404).json({ error: 'Not found.' }))

// Codes that mean the database cannot be reached, from Node.js and PostgreSQL.
const OFFLINE = ['DATABASE_NOT_CONFIGURED', 'ECONNREFUSED', 'ECONNRESET', 'ENOTFOUND', 'EAI_AGAIN', 'ETIMEDOUT', '53300', '57P01', '57P03']

function statusFor(error) {
  if (error.status >= 400 && error.status < 600) return error.status
  if (error.name === 'TimeoutError') return 504
  if (OFFLINE.includes(error.code) || /timeout exceeded|connection terminated/i.test(error.message)) return 503
  return 500
}

const messages = {
  500: 'Something went wrong.',
  502: 'A service we rely on gave an invalid answer.',
  503: 'This information is not available right now.',
  504: 'A service we rely on did not answer in time.',
}

app.use('/api', (error, req, res, next) => {
  if (res.headersSent) return next(error)
  const status = statusFor(error)
  if (status >= 500 && error.code !== 'DATABASE_NOT_CONFIGURED') console.error(error)
  // Visitors never see internal details; those stay in the server log.
  res.status(status).json({ error: messages[status] ?? (status < 500 ? 'The request was not valid.' : messages[500]) })
})

export default app
