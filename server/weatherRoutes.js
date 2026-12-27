import { Router } from 'express'

const router = Router()
// Tagbilaran City, the provincial capital.
const SOURCE = 'https://api.open-meteo.com/v1/forecast?latitude=9.65&longitude=123.85&current=temperature_2m,weather_code,is_day&timezone=Asia%2FManila'

router.get('/', async (req, res) => {
  const response = await fetch(SOURCE, { signal: AbortSignal.timeout(5000) })
  if (!response.ok) throw new Error(`Weather service answered ${response.status}.`)
  const { current } = await response.json()
  // One reading is shared by all visitors for 10 minutes.
  res.set('Cache-Control', 'public, max-age=600, s-maxage=600')
  res.json({
    temperature: Math.round(current.temperature_2m),
    code: current.weather_code,
    isDay: current.is_day === 1,
  })
})

export default router
