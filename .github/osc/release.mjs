// node release.mjs with|without : a tab that was open while the files of the site changed
import { chromium } from 'playwright-core'
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
const want = process.argv[2] === 'with'
const browser = await chromium.launch({ channel: 'chrome' })
let bad = 0
const check = (name, got, wanted) => { const ok = JSON.stringify(got) === JSON.stringify(wanted); if (!ok) bad++; console.log(ok ? 'ok  ' : 'BAD ', name, JSON.stringify(got), ok ? '' : 'wanted ' + JSON.stringify(wanted)) }
// Like Vercel: a page address gives index.html, and a file that is not there gives 404.html with a 404.
const types = { js: 'text/javascript', css: 'text/css', html: 'text/html', svg: 'image/svg+xml', json: 'application/json' }
const serve = async (from, port) => {
  const dir = `site-${port}`
  cpSync(from, dir, { recursive: true })
  await new Promise(up => createServer((request, response) => {
    const { pathname } = new URL(request.url, 'http://x')
    const asked = dir + pathname
    const file = /\.\w+$/.test(pathname) || pathname.startsWith('/api/') ? asked : dir + '/index.html'
    const there = existsSync(file) && statSync(file).isFile()
    const sent = there ? file : dir + '/404.html'
    response.writeHead(there ? 200 : 404, { 'content-type': types[sent.split('.').pop()] ?? 'application/octet-stream', 'cache-control': 'no-store' })
    response.end(readFileSync(sent))
  }).listen(port, 'localhost', up))
  return dir
}
const town = dir => readdirSync(dir + '/assets').filter(name => /^Town-.*\.js$/.test(name))
const link = '/bohol/municipalities/panglao'
async function run(port, change, { offline = false } = {}) {
  const dir = await serve('dist-one', port)
  const base = `http://localhost:${port}`
  const context = await browser.newContext()
  const page = await context.newPage()
  const seen = []
  await page.exposeFunction('sawError', text => { seen.push(text) })
  await page.addInitScript(() => new MutationObserver(() => { const box = document.querySelector('.error-page h1'); if (box && !box.seen) { box.seen = true; window.sawError(box.textContent) } }).observe(document, { childList: true, subtree: true }))
  let loads = 0
  page.on('load', () => { loads++ })
  await page.goto(base + '/bohol/municipalities')
  await page.locator('.leaflet-container').first().waitFor({ timeout: 15000 })
  change(dir)
  if (offline) await context.setOffline(true)
  loads = 0
  await page.evaluate(to => { const a = [...document.querySelectorAll('a')].find(a => a.getAttribute('href') === to); if (!a) throw new Error('no link'); a.click() }, link)
  await page.waitForTimeout(4000)
  const result = { loads, errors: seen.length, heading: await page.locator('main h1').first().innerText().catch(() => '(none)') }
  await context.close()
  return result
}
console.log('chunks', town('dist-one'), town('dist-two'))
const [released, gone, offline] = await Promise.all([
  run(4181, dir => { rmSync(dir, { recursive: true }); cpSync('dist-two', dir, { recursive: true }) }),
  run(4182, dir => town(dir).forEach(name => rmSync(`${dir}/assets/${name}`))),
  run(4183, () => {}, { offline: true }),
])
console.log(JSON.stringify({ released, gone, offline }))
check('after a release: loads and error pages', [released.loads, released.errors], want ? [1, 0] : [0, 1])
check('after a release: the town is shown', /panglao/i.test(released.heading), want)
check('a file that stays away: loads', gone.loads, want ? 1 : 0)
check('a file that stays away: the error page', gone.errors >= 1 && !/panglao/i.test(gone.heading), true)
check('offline: loads and error page', [offline.loads, offline.errors], [0, 1])
await browser.close()
process.exit(bad ? 1 : 0)
