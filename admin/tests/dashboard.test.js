// The Home dashboard: who may use which widget, whose layout changes, and what every widget shows.
import assert from 'node:assert/strict'
import { beforeEach, test } from 'node:test'
import { ROLES } from '../core/constants.js'
import { builtInLayout, checkLayout, newItem, plainRole, WIDGETS, widgetsFor } from '../core/dashboard.js'
import { commit, configure, createEmpty, getDb, memoryStorage } from '../core/db.js'
import { endSession, startSession } from '../core/services/authService.js'
import * as content from '../core/services/contentService.js'
import * as dashboard from '../core/services/dashboardService.js'
import * as site from '../core/services/siteService.js'
import { createSeed } from './sampleData.js'

let storage
let clock
beforeEach(() => {
  storage = memoryStorage()
  clock = Date.parse('2026-12-28T02:00:00Z')
  configure({ storage, latency: 0, now: () => clock, offline: false, start: createSeed })
  endSession()
})

const login = id => {
  const { name, email, twoStep } = getDb().users.find(user => user.id === id)
  startSession({ id, name, email, twoStep })
}
const keys = layout => layout.map(item => item.key)
const data = (key, settings) => dashboard.getWidgetData(key, settings)
const everyChoice = widget => widget.settings.reduce((all, setting) => all.flatMap(chosen => setting.options.map(([value]) => ({ ...chosen, [setting.key]: value }))), [{}])

test('every role starts with widgets it may use, and can add only those', () => {
  const allowed = Object.fromEntries(Object.keys(ROLES).map(role => [role, widgetsFor(plainRole(role)).map(widget => widget.key)]))
  for (const role of Object.keys(ROLES)) {
    assert.equal(checkLayout(plainRole(role), builtInLayout(role)), null, role)
    assert.ok(builtInLayout(role).length >= 5, role)
  }
  // Administrators run the site. They do not see content, and nobody below them sees people or the log.
  for (const role of ['admin', 'superadmin']) for (const key of ['drafts', 'submissions', 'publishing', 'calendar']) assert.ok(!allowed[role].includes(key), `${role} ${key}`)
  for (const role of ['editor', 'reviewer', 'author', 'viewer']) for (const key of ['people', 'audit', 'system']) assert.ok(!allowed[role].includes(key), `${role} ${key}`)
  assert.ok(!allowed.viewer.includes('drafts') && !allowed.viewer.includes('approvals') && !allowed.author.includes('analytics'))
})

test('every widget answers for every person who may use it, with every setting, and refuses the rest', async () => {
  for (const { id } of getDb().users.filter(user => user.status === 'active')) {
    login(id)
    const mine = await dashboard.listWidgets()
    for (const widget of WIDGETS) {
      const available = mine.find(item => item.key === widget.key)
      if (!available) await assert.rejects(data(widget.key), { code: 'forbidden' }, `${id} ${widget.key}`)
      else for (const settings of everyChoice(available)) assert.ok(await data(widget.key, settings), `${id} ${widget.key}`)
    }
  }
})

test('an empty browser has an answer for every widget', async () => {
  configure({ storage: memoryStorage(), start: createEmpty })
  startSession({ id: 'user_1', name: 'Ren Cruz', email: 'ren@example.com', twoStep: true })
  for (const widget of await dashboard.listWidgets()) for (const settings of everyChoice(widget)) assert.ok(await data(widget.key, settings), widget.key)
  assert.deepEqual((await data('tasks')).rows, [])
})

test('signed out, nothing is answered or saved', async () => {
  for (const call of [dashboard.getDashboard, dashboard.listWidgets, () => data('tasks'), () => dashboard.saveDashboard([]), dashboard.resetDashboard, () => dashboard.getRoleDashboard('viewer')]) {
    await assert.rejects(call(), { code: 'signed-out' })
  }
})

test('a saved layout stays after a reload, belongs to one person, and can be reset', async () => {
  login('maria')
  const before = await dashboard.getDashboard()
  assert.equal(before.customized, false)
  const layout = [newItem('calendar', { width: 12, settings: { days: '7' } }), newItem('tasks', { hidden: true })]
  await dashboard.saveDashboard(layout)

  configure({ storage }) // Reads the storage again, like a refresh.
  login('maria')
  assert.deepEqual(await dashboard.getDashboard(), { layout, customized: true })

  login('joel')
  assert.deepEqual(await dashboard.getDashboard(), before)

  login('maria')
  assert.deepEqual(await dashboard.resetDashboard(), before)
})

test('wrong layouts are refused and change nothing', async () => {
  login('maria')
  const { layout } = await dashboard.getDashboard()
  const refused = [
    ['invalid', null], ['invalid', {}], ['invalid', [null]], ['invalid', [{ ...layout[0], key: 'secret' }]], ['invalid', [{ ...layout[0], key: 'constructor' }]],
    ['invalid', [layout[0], layout[0]]], ['invalid', [{ ...layout[0], width: 5 }]], ['invalid', [{ ...layout[0], width: '12' }]], ['invalid', [{ ...layout[0], hidden: 'no' }]],
    ['invalid', [{ ...layout[1], settings: { rows: '5000' } }]], ['invalid', [{ ...layout[1], settings: { other: '5' } }]], ['invalid', [{ ...layout[1], settings: null }]],
    ['forbidden', [newItem('audit')]], ['forbidden', [newItem('people')]],
  ]
  for (const [code, wrong] of refused) await assert.rejects(dashboard.saveDashboard(wrong), { code }, JSON.stringify(wrong))
  await assert.rejects(data('secret'), { code: 'missing' })
  await assert.rejects(data('tasks', { rows: '5000' }), { code: 'invalid' })
  assert.deepEqual(await dashboard.getDashboard(), { layout, customized: false })

  // Fields we do not know are not kept.
  await dashboard.saveDashboard([{ ...layout[0], role: 'superadmin' }])
  assert.deepEqual(Object.keys(getDb().dashboards.users.maria.layout[0]).sort(), ['hidden', 'key', 'settings', 'width'])
})

test('a layout never gives access: permissions are checked again each time', async () => {
  login('maria')
  await dashboard.saveDashboard([newItem('drafts'), newItem('analytics'), newItem('activity', { settings: { whose: 'content' } })])
  commit(db => { Object.assign(db.users.find(user => user.id === 'maria'), { role: 'viewer', custom: { analytics: false } }) })
  assert.deepEqual(keys((await dashboard.getDashboard()).layout), ['activity'])
  await assert.rejects(data('drafts'), { code: 'forbidden' })
  await assert.rejects(data('analytics'), { code: 'forbidden' })

  // Losing content also takes away the choice that shows content.
  commit(db => { db.users.find(user => user.id === 'maria').custom['content.view'] = false })
  assert.equal((await dashboard.getDashboard()).layout[0].settings.whose, 'mine')
  await assert.rejects(data('activity', { whose: 'content' }), { code: 'invalid' })

  // A custom permission adds a widget without a new role.
  commit(db => { db.users.find(user => user.id === 'maria').custom.activity = true })
  assert.ok((await dashboard.listWidgets()).some(widget => widget.key === 'audit'))
})

test('role defaults reach people who changed nothing, and leave everyone else alone', async () => {
  login('joel')
  const own = [newItem('tasks')]
  await dashboard.saveDashboard(own)

  login('admin')
  await dashboard.saveRoleDashboard('editor', [newItem('calendar')])
  assert.equal(getDb().activity[0].action, 'changed the default dashboard')

  login('maria')
  assert.deepEqual(keys((await dashboard.getDashboard()).layout), ['calendar'])
  login('joel')
  assert.deepEqual((await dashboard.getDashboard()).layout, own)
  assert.deepEqual(keys((await dashboard.resetDashboard()).layout), ['calendar'])

  login('admin')
  const restored = await dashboard.resetRoleDashboard('editor')
  assert.deepEqual([restored.changed, keys(restored.layout)], [false, keys(builtInLayout('editor'))])
})

test('only people who may change settings touch role defaults, within what the role may see', async () => {
  for (const id of ['maria', 'carlo', 'ana', 'nina']) {
    login(id)
    await assert.rejects(dashboard.getRoleDashboard('viewer'), { code: 'forbidden' })
    await assert.rejects(dashboard.saveRoleDashboard('viewer', []), { code: 'forbidden' })
    await assert.rejects(dashboard.resetRoleDashboard('viewer'), { code: 'forbidden' })
  }
  login('sofia')
  await assert.rejects(dashboard.saveRoleDashboard('viewer', [newItem('audit')]), { code: 'forbidden' })
  for (const role of ['owner', 'toString', '__proto__']) await assert.rejects(dashboard.saveRoleDashboard(role, []), { code: 'missing' })
})

test('people of one office see only its items, and only their own actions', async () => {
  login('ana')
  const own = getDb().records.filter(record => record.office === 'Education').map(record => record.id)
  for (const [key, settings] of [['submissions', { whose: 'office' }], ['drafts', { whose: 'office' }], ['activity', { whose: 'content' }]]) {
    const { rows } = await data(key, settings)
    assert.ok(rows.length && rows.every(row => own.includes(row.id)), key)
  }
  await content.create('news', { title: 'A test by Ana', summary: 'Short.', body: '<p>x</p>', office: 'Education', category: 'News' })
  login('ben')
  assert.ok((await data('activity')).rows.every(row => !row.title.includes('Ana')))
})

test('a writer hears when somebody asks for changes, and reviewers see what waits', async () => {
  login('carlo')
  const waiting = (await data('approvals')).rows
  const item = getDb().records.find(record => record.ownerId === 'ana' && record.stage === 'in_review')
  assert.ok(waiting.some(row => row.id === item.id))
  await content.requestChanges(item.id, 'Add the phone number')
  assert.ok(!(await data('approvals')).rows.some(row => row.id === item.id))
  login('ana')
  const notice = (await data('notifications')).rows.find(row => row.title.includes('asked for changes'))
  assert.equal(notice.help, 'Add the phone number')
})

test('an administrator sees that new access waits, but a second Super Admin confirms it', async () => {
  login('sofia')
  await site.setAccess('maria', { role: 'admin', office: 'all', duties: [], custom: {} })
  login('admin')
  const row = (await data('approvals')).rows.find(entry => entry.id === 'access-maria')
  assert.equal(row.badge.label, 'Waits for a second Super Admin')
})

test('totals agree with the records', async () => {
  login('maria')
  const open = getDb().records.filter(record => record.live && record.stage !== 'archived' && record.type !== 'alerts')
  const sum = points => points.reduce((total, point) => total + point.value, 0)
  assert.equal(sum((await data('analytics', { chart: 'types' })).points), open.length)
  const year = (await data('analytics', { months: '12' })).points
  assert.deepEqual([year.length, year.at(-1).month, year[0].month], [12, '2026-12', '2026-01'])
  assert.equal((await data('overview')).items.find(item => item.key === 'published').value, open.length)
  login('sofia')
  assert.equal((await data('people')).total, getDb().users.length)
  assert.ok((await data('overview')).items.every(item => !/content|review/.test(item.to)))
})

test('the calendar shows only what comes in the chosen time', async () => {
  login('maria')
  const [week, quarter] = [await data('calendar', { days: '7' }), await data('calendar', { days: '90' })]
  assert.ok(quarter.total > week.total)
  assert.ok(week.rows.every(row => Date.parse(row.at) < clock + 8 * 86400000))
})

test('removing a person removes their layout', async () => {
  login('nina')
  await dashboard.saveDashboard([])
  login('sofia')
  await site.removeUser('nina')
  assert.equal(getDb().dashboards.users.nina, undefined)
})

test('browsers with data from before the dashboard keep it', async () => {
  login('sofia')
  const { dashboards, ...old } = getDb()
  assert.ok(dashboards)
  const older = memoryStorage()
  older.setItem('bb-admin-db-3', JSON.stringify(old))
  configure({ storage: older })
  assert.equal(getDb().records.length, old.records.length)
  assert.equal((await dashboard.getDashboard()).customized, false)
})
