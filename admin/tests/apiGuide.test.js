// The API guide is only useful while it names everything the backend has to build.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { ROLES } from '../core/constants.js'
import { TYPES } from '../core/contentTypes.js'
import * as content from '../core/services/contentService.js'
import * as requests from '../core/services/requestService.js'
import * as site from '../core/services/siteService.js'

const guide = await readFile(new URL('../../docs/api.md', import.meta.url), 'utf8')

test('docs/api.md names every service function, content type and role', () => {
  const functions = [content, requests, site].flatMap(service => Object.entries(service)).filter(([, value]) => typeof value === 'function').map(([name]) => name)
  assert.ok(functions.length > 50)
  const missing = [...functions, ...Object.keys(TYPES), ...Object.keys(ROLES)].filter(name => !guide.includes(`\`${name}\``))
  assert.deepEqual(missing, [])
})

test('docs/api.md gives each address to one function only', () => {
  const rows = guide.split('\n').filter(line => /^\| `\w+`/.test(line)).map(line => line.split('|').map(cell => cell.trim()))
  // One address may take different fields, so what is sent counts too.
  const calls = rows.map(cells => `${cells[2]} ${cells[3]}`)
  assert.deepEqual(calls.filter((call, index) => calls.indexOf(call) !== index), [])
})

test('docs/api.md links to files that exist', async () => {
  const files = [...guide.matchAll(/\]\((\.\.\/[^)#]+)\)/g)].map(match => match[1]).filter(path => !path.endsWith('/'))
  assert.ok(files.length > 5)
  await Promise.all(files.map(path => readFile(new URL(`../../docs/${path}`, import.meta.url))))
})
