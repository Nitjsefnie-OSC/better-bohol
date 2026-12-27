import { Router } from 'express'
import { query } from './database.js'

const router = Router()
const PUBLISHED = 'published_at IS NOT NULL AND published_at <= now()'

router.get('/', async (req, res) => {
  const items = await query(`SELECT slug, title, summary, published_at FROM news WHERE ${PUBLISHED} ORDER BY published_at DESC LIMIT 20`)
  res.json({ items })
})

router.get('/:slug', async (req, res) => {
  const [item] = await query(`SELECT slug, title, summary, body, published_at FROM news WHERE slug = $1 AND ${PUBLISHED}`, [req.params.slug])
  if (!item) return res.status(404).json({ error: 'This article was not found.' })
  res.json({ item })
})

export default router
