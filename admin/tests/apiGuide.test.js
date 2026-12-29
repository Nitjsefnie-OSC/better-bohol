// The API reference is only useful while it names everything the backend has to build.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { ROLES } from '../core/constants.js'
import { TYPES } from '../core/contentTypes.js'
import * as content from '../core/services/contentService.js'
import * as dashboard from '../core/services/dashboardService.js'
import * as requests from '../core/services/requestService.js'
import * as site from '../core/services/siteService.js'

const page = path => readFile(new URL(`../../docs/${path}`, import.meta.url), 'utf8')
const reference = await page('api-reference.md')
const guide = await page('api.md')

test('docs/api-reference.md names every service function, content type and role', () => {
  const functions = [content, dashboard, requests, site].flatMap(service => Object.entries(service)).filter(([, value]) => typeof value === 'function').map(([name]) => name)
  assert.ok(functions.length > 50)
  const missing = [...functions, ...Object.keys(TYPES), ...Object.keys(ROLES)].filter(name => !reference.includes(`\`${name}\``))
  assert.deepEqual(missing, [])
})

test('docs/api-reference.md gives each address to one function only', () => {
  const rows = reference.split('\n').filter(line => /^\| `\w+`/.test(line)).map(line => line.split('|').map(cell => cell.trim()))
  // One address may take different fields, so what is sent counts too.
  const calls = rows.map(cells => `${cells[2]} ${cells[3]}`)
  assert.deepEqual(calls.filter((call, index) => calls.indexOf(call) !== index), [])
})

test('links in both API pages lead somewhere', async () => {
  const anchors = text => [...text.matchAll(/^#+ (.+)$/gm)].map(match => match[1].toLowerCase().replace(/[^a-z0-9 -]/g, '').replaceAll(' ', '-'))
  const pages = { 'api.md': guide, 'api-reference.md': reference }
  for (const [name, text] of Object.entries(pages)) {
    for (const [, path, anchor] of text.matchAll(/\]\((?!https?:|mailto:)([^)#]*)#?([^)]*)\)/g)) {
      if (path.endsWith('/')) continue
      const target = path ? pages[path] ?? await page(path) : text
      if (anchor) assert.ok(anchors(target).includes(anchor), `${name}: ${path}#${anchor}`)
    }
  }
})
