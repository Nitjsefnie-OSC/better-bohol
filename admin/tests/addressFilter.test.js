import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { readFilter, saveFilter, useAddressFilter } from '../../src/addressFilter.js'

const state = { key: 'router', idx: 2 }

// A browser window with one address, which only replaceState can change.
function open(address) {
  const location = new URL(address, 'https://betterbohol.org')
  globalThis.window = {
    location,
    history: { state, replaceState: (kept, title, next) => { assert.equal(kept, state); location.href = new URL(next, location).href } },
  }
  return () => location.pathname + location.search + location.hash
}

test('filters are kept in the address', () => {
  const address = open('/services#passport')
  saveFilter('q', 'birth & death')
  assert.equal(address(), '/services?q=birth+%26+death')
  saveFilter('category', 'Civil registry')
  assert.equal(address(), '/services?q=birth+%26+death&category=Civil+registry')
  assert.equal(readFilter('q'), 'birth & death')
  saveFilter('q', '')
  assert.equal(address(), '/services?category=Civil+registry')
  saveFilter('category', '')
  assert.equal(address(), '/services')
})

test('a page starts with the filter in its address', () => {
  const Filter = () => useAddressFilter('q')[0]
  open('/services?q=passport')
  assert.equal(renderToString(createElement(Filter)), 'passport')
  open('/services')
  assert.equal(renderToString(createElement(Filter)), '')
})
