import assert from 'node:assert/strict'
import { test } from 'node:test'
import { loginUrl, returnTo } from '../../src/returnTo.js'

const origin = 'https://betterbohol.org'
const to = value => returnTo(`?sysparm_url=${encodeURIComponent(value)}`, origin)

test('signing in opens the admin, or the page that was asked for', () => {
  assert.equal(returnTo('', origin), '/admin')
  assert.equal(to('/admin/news?stage=draft'), '/admin/news?stage=draft')
  assert.equal(to('https://betterbohol.org/contact'), '/contact')
  assert.equal(returnTo('?sysparm_uri=%2Fadmin%2Fmedia', origin), '/admin/media')
  const link = loginUrl('/admin/news?stage=draft&office=Health')
  assert.equal(returnTo(link.slice(link.indexOf('?')), origin), '/admin/news?stage=draft&office=Health')
})

test('signing in never leaves this site or returns to the login page', () => {
  for (const bad of ['https://evil.example', '//evil.example', '/\\evil.example', '\\\\evil.example', '/.//evil.example', 'javascript:alert(1)', 'data:text/html,x', 'https://betterbohol.org.evil.example', 'https://betterbohol.org@evil.example', 'http://', '/login', '/auth/v1/login?sysparm_url=%2Flogin', '/auth/v1/login/']) {
    assert.equal(to(bad), '/admin', bad)
  }
})
