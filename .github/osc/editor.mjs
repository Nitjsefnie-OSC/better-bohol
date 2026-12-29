// node editor.mjs BASE : unsaved text in the admin editor, when a file of the page is gone
import { createRequire } from 'node:module'
const { chromium } = createRequire(process.cwd() + '/')('playwright-core')
const base = process.argv[2]
const browser = await chromium.launch(process.env.CI ? { channel: 'chrome' } : {})
let bad = 0
const check = (name, got, want) => { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) bad++; console.log(ok ? 'ok  ' : 'BAD ', name, JSON.stringify(got), ok ? '' : 'wanted ' + JSON.stringify(want)) }
const page = await (await browser.newContext()).newPage()
let loads = 0
page.on('load', () => { loads++ })
const answers = []
page.on('dialog', dialog => { const answer = answers.shift(); console.log('     dialog', dialog.type(), answer); return answer === 'leave' ? dialog.accept() : dialog.dismiss() })
await page.goto(base + '/admin/news/new')
const title = page.locator('.editor input').first()
await title.waitFor({ timeout: 12000 }).catch(async e => { console.log((await page.locator("body").innerText()).slice(0, 600)); throw e })
await title.click()
await page.keyboard.type('Text that nobody saved')
const missing = () => page.evaluate(() => { window.dispatchEvent(new Event('vite:preloadError', { cancelable: true })) })
loads = 0
answers.push('stay')
await missing()
await page.waitForTimeout(1500)
check('stay: loads and text', [loads, await title.inputValue()], [0, 'Text that nobody saved'])
answers.push('leave')
await missing()
await page.getByText('Restore them').click({ timeout: 8000 })
check('leave: loads and text', [loads, await title.inputValue()], [1, 'Text that nobody saved'])
check('dialogs answered', answers, [])
await missing()
await page.waitForTimeout(1500)
check('again: no second reload', loads, 1)
await browser.close()
process.exit(bad ? 1 : 0)
