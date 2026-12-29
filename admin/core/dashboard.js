// The Home dashboard without React: which widgets exist, who may use them, what each role starts with,
// and what every widget shows. The backend must repeat checkLayout, mayUse and widgetData.
import { ROLES } from './constants.js'
import { TYPES } from './contentTypes.js'
import { can, inScope } from './permissions.js'
import { healthFor, recordPath, summaryFor, tasksFor } from './selectors.js'
import { daysUntil } from './text.js'
import { recheckDue, statusOf } from './workflow.js'

const DAY = 86400000

// Widths are twelfths of the row. Narrow screens use one or two columns instead.
export const WIDTHS = { 4: 'One third', 6: 'Half', 8: 'Two thirds', 12: 'Full width' }

const rows = { key: 'rows', label: 'Items to show', options: [['5', '5'], ['10', '10'], ['20', '20']], value: '5' }
const days = (label, value, ...choices) => ({ key: 'days', label, value, options: choices.map(count => [String(count), `${count} days`]) })
const whose = { key: 'whose', label: 'Show', value: 'mine', options: [['mine', 'My work'], ['office', 'Everything I can see']] }

// needs: any one of these permissions is enough. An empty list means every signed-in staff member.
// A setting's option can need a permission too: [value, label, permission].
export const WIDGETS = [
  { key: 'overview', name: 'Overview', about: 'Totals for content, requests and people, each linked to its list', needs: ['content.view', 'reports', 'connections', 'users'], widths: [6, 8, 12], width: 12, settings: [] },
  { key: 'tasks', name: 'My tasks', about: 'What needs you, latest first', needs: [], widths: [4, 6, 8, 12], width: 6, settings: [rows] },
  { key: 'approvals', name: 'Pending approvals', about: 'Reviews, alerts, access and deletions that wait for a second person', needs: ['content.review', 'alert.manage', 'users', 'content.delete-public'], widths: [4, 6, 8, 12], width: 6, settings: [rows] },
  { key: 'actions', name: 'Quick actions', about: 'Buttons for what you do most', needs: [], widths: [4, 6, 8, 12], width: 6, settings: [] },
  { key: 'drafts', name: 'My drafts', about: 'Drafts you can continue', needs: ['content.create', 'content.edit'], widths: [4, 6, 8, 12], width: 6, settings: [{ ...whose, options: [['mine', 'My drafts'], ['office', 'Every draft I can edit']] }, rows] },
  { key: 'submissions', name: 'Recent submissions', about: 'Items sent for review, and how far they are', needs: ['content.view'], widths: [4, 6, 8, 12], width: 6, settings: [whose, rows] },
  { key: 'publishing', name: 'Publishing activity', about: 'What is ready or scheduled, and what went live', needs: ['content.view'], widths: [4, 6, 8, 12], width: 6, settings: [
    { key: 'part', label: 'Show', value: 'both', options: [['both', 'Queue and published'], ['queue', 'Only the queue'], ['published', 'Only what was published']] }, rows] },
  { key: 'performance', name: 'Content performance', about: 'How much is checked, translated and answered on time', needs: ['content.view', 'analytics'], widths: [4, 6, 8, 12], width: 6, settings: [] },
  { key: 'analytics', name: 'Analytics', about: 'Charts of public content by month or by type', needs: ['analytics'], widths: [6, 8, 12], width: 6, settings: [
    { key: 'chart', label: 'Chart', value: 'months', options: [['months', 'Published by month'], ['types', 'Public items by type']] },
    { key: 'months', label: 'Months to show', value: '6', options: [['6', '6 months'], ['12', '12 months']] }] },
  { key: 'people', name: 'User statistics', about: 'Accounts by status and role', needs: ['users'], widths: [4, 6, 8, 12], width: 6, settings: [] },
  { key: 'notifications', name: 'Notifications', about: 'Alerts that are live, and what others did with your work', needs: [], widths: [4, 6, 8, 12], width: 6, settings: [days('Look back', '14', 7, 14, 30), rows] },
  { key: 'calendar', name: 'Calendar', about: 'Coming events, publishing, take-downs and rechecks', needs: ['content.view'], widths: [4, 6, 8, 12], width: 6, settings: [days('Look ahead', '30', 7, 30, 90), rows] },
  { key: 'activity', name: 'Recent activity', about: 'Your own actions, or the latest changes to content', needs: [], widths: [4, 6, 8, 12], width: 6, settings: [
    { key: 'whose', label: 'Show', value: 'mine', options: [['mine', 'What I did'], ['content', 'Latest content changes', 'content.view']] }, rows] },
  { key: 'audit', name: 'Audit log', about: 'Everything people did in the admin', needs: ['activity'], widths: [6, 8, 12], width: 6, settings: [rows] },
  { key: 'system', name: 'System health', about: 'Whether the server, outside data and storage work', needs: ['settings', 'connections'], widths: [4, 6, 8, 12], width: 6, settings: [] },
]

const byKey = new Map(WIDGETS.map(widget => [widget.key, widget]))
export const widgetOf = key => byKey.get(key)

// ---- The top of Home ----

const fullDate = new Intl.DateTimeFormat('en-PH', { dateStyle: 'full', timeZone: 'Asia/Manila' })

// Follows Philippine time. An account without a name in Clerk has its email address or username as its name.
export function welcome(user, tasks, now) {
  const hour = new Date(now + 8 * 3600000).getUTCHours()
  const hello = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'
  const first = user.name.trim().split(/\s+/)[0]
  const late = tasks.filter(task => task.days < 0).length
  const waiting = tasks.length ? `You have ${tasks.length} task${tasks.length === 1 ? '' : 's'}${late ? `, ${late} late` : ''}.` : 'Nothing is waiting for you.'
  return { title: first.includes('@') || user.name === 'No name' ? hello : `${hello}, ${first}`, text: `${fullDate.format(now)}. ${waiting}` }
}

// ---- Who may use what ----

export const mayUse = (user, widget) => Boolean(user && widget) && (!widget.needs.length || widget.needs.some(ability => can(user, ability)))

const optionsFor = (user, setting) => setting.options.filter(([, , ability]) => !ability || can(user, ability))

// The widgets this person may add, with only the choices they may use.
export const widgetsFor = user => WIDGETS.filter(widget => mayUse(user, widget)).map(widget => ({
  ...widget, settings: widget.settings.map(setting => ({ ...setting, options: optionsFor(user, setting) })),
}))

// A role without duties or custom permissions. Its default may only hold what everybody with the role can see.
export const plainRole = role => ({ id: '', name: ROLES[role], role, office: 'all', duties: [], custom: {} })

// ---- Layouts ----
// A layout is a list in reading order: [{ key, width, hidden, settings }]. Each widget is in it at most once.

export function newItem(key, options = {}) {
  const widget = byKey.get(key)
  const { width = widget.width, hidden = false, settings = {} } = options
  return { key, width, hidden, settings: { ...Object.fromEntries(widget.settings.map(setting => [setting.key, setting.value])), ...settings } }
}

const DEFAULTS = {
  superadmin: [['overview'], ['tasks'], ['approvals'], ['actions'], ['system'], ['people'], ['analytics'], ['audit']],
  admin: [['overview'], ['tasks'], ['approvals'], ['people'], ['actions'], ['analytics'], ['audit'], ['system']],
  editor: [['overview'], ['tasks'], ['drafts', { settings: { whose: 'office' } }], ['publishing'], ['activity', { settings: { whose: 'content' } }], ['calendar'], ['performance']],
  reviewer: [['overview'], ['approvals'], ['submissions', { settings: { whose: 'office' } }], ['publishing'], ['notifications']],
  author: [['actions', { width: 12 }], ['tasks'], ['drafts'], ['submissions'], ['notifications'], ['activity']],
  viewer: [['overview'], ['notifications'], ['publishing', { settings: { part: 'published' } }], ['calendar'], ['performance'], ['tasks']],
}
export const builtInLayout = role => DEFAULTS[role].map(([key, options]) => newItem(key, options))

// Reading: leaves out whatever this person may not see now, for example after their role changed.
export function visibleLayout(user, layout) {
  const seen = new Set()
  return layout.flatMap(item => {
    const widget = byKey.get(item.key)
    if (!mayUse(user, widget) || seen.has(item.key)) return []
    seen.add(item.key)
    const allowed = widget.settings.filter(setting => optionsFor(user, setting).some(([value]) => value === item.settings?.[setting.key]))
    return [newItem(item.key, {
      width: widget.widths.includes(item.width) ? item.width : widget.width,
      hidden: item.hidden === true,
      settings: Object.fromEntries(allowed.map(setting => [setting.key, item.settings[setting.key]])),
    })]
  })
}

// Settings that are not known or not allowed. Returns a message, or '' when all is well.
export function checkSettings(user, widget, settings) {
  if (!settings || typeof settings !== 'object' || Array.isArray(settings)) return `The settings of ${widget.name} cannot be read.`
  for (const [key, value] of Object.entries(settings)) {
    const setting = widget.settings.find(item => item.key === key)
    if (!setting || !optionsFor(user, setting).some(([option]) => option === value)) return `${widget.name} has a setting that is not possible.`
  }
  return ''
}

// Saving: refuses instead of repairing. Returns { code, message }, or null when the layout is fine.
export function checkLayout(user, layout) {
  const invalid = message => ({ code: 'invalid', message })
  if (!Array.isArray(layout) || layout.length > WIDGETS.length) return invalid('This layout cannot be read.')
  const seen = new Set()
  for (const item of layout) {
    const widget = byKey.get(item?.key)
    if (!widget) return invalid('This layout has a widget that does not exist.')
    if (seen.has(widget.key)) return invalid(`${widget.name} is in the layout twice.`)
    seen.add(widget.key)
    if (!mayUse(user, widget)) return { code: 'forbidden', message: `${widget.name} needs more access.` }
    if (!widget.widths.includes(item.width)) return invalid(`${widget.name} cannot have that width.`)
    if (typeof item.hidden !== 'boolean') return invalid(`${widget.name} must be shown or hidden.`)
    const problem = checkSettings(user, widget, item.settings)
    if (problem) return invalid(problem)
  }
  return null
}

// ---- What each widget shows ----
// List widgets answer { rows: [{ id, title, to, help, badge: { tone, label }, at, day }], total, link }.

const LIMIT = 50
const list = (all, link) => ({ rows: all.slice(0, LIMIT), total: all.length, ...(link && { link }) })
const newest = (a, b) => b.at.localeCompare(a.at)
const status = record => { const { label, tone } = statusOf(record); return { label, tone } }
const place = record => `${TYPES[record.type].label}, ${record.office}`
const recordRow = (record, at, more) => ({ id: record.id, title: record.data.title, to: recordPath(record), help: place(record), badge: status(record), at, ...more })
const taskRow = task => ({ id: task.id, title: task.text, to: task.to, help: task.from, due: task.days })
const entryRow = entry => ({ id: entry.id, title: `${entry.userName} ${entry.action}${entry.target ? ` ${entry.target}` : ''}`, at: entry.at })

const visible = (db, user) => (can(user, 'content.view') ? db.records.filter(record => inScope(user, record)) : [])
const isPublic = record => Boolean(record.live) && record.stage !== 'archived'
const isMine = (record, user) => record.ownerId === user.id || record.submittedBy === user.id

const APPROVALS = ['review', 'alert', 'delete', 'access']

const DATA = {
  overview(db, user, _, now) {
    const summary = summaryFor(db, user, now)
    const { modules } = db.settings
    const active = db.users.filter(person => person.status === 'active').length
    const waiting = db.users.filter(person => person.pending).length
    return { items: [
      can(user, 'content.view') && { key: 'published', label: 'Published', value: summary.published, to: '/admin/content?tab=published' },
      can(user, 'content.view') && { key: 'drafts', label: 'Drafts', value: summary.drafts, to: '/admin/content?tab=draft' },
      can(user, 'content.view') && { key: 'review', label: 'In review', value: summary.review, attention: summary.review > 0, to: '/admin/review?tab=in_review' },
      can(user, 'content.view') && { key: 'recheck', label: 'To recheck', value: summary.recheck, to: '/admin/content?tab=recheck' },
      can(user, 'reports') && modules.reports && { key: 'late', label: 'Late reports', value: summary.late, attention: summary.late > 0, to: '/admin/reports?tab=late' },
      can(user, 'connections') && { key: 'problems', label: 'Data to fix', value: summary.problems, attention: summary.problems > 0, to: '/admin/connections' },
      can(user, 'users') && { key: 'people', label: 'Active people', value: active, to: '/admin/users' },
      can(user, 'users') && { key: 'access', label: 'Access to confirm', value: waiting, attention: waiting > 0, to: '/admin/users' },
    ].filter(Boolean) }
  },

  tasks: (db, user, _, now) => list(tasksFor(db, user, now).map(taskRow), can(user, 'content.view') && { to: '/admin/review', label: 'Open review queue' }),

  approvals(db, user, _, now) {
    const mine = tasksFor(db, user, now).filter(task => APPROVALS.includes(task.kind)).map(taskRow)
    const others = can(user, 'users') ? db.users.filter(person => person.pending && !mine.some(row => row.id === `access-${person.id}`)) : []
    return list([
      ...mine,
      ...others.map(person => ({ id: `access-${person.id}`, title: `New access for ${person.name}`, to: '/admin/users', help: 'Users', badge: { tone: 'waiting', label: 'Waits for a second Super Admin' } })),
    ], can(user, 'content.view') && { to: '/admin/review?tab=in_review', label: 'Open review queue' })
  },

  actions(db, user) {
    const { modules } = db.settings
    const make = Object.entries(TYPES).filter(([type]) => modules[type] && can(user, type === 'alerts' ? 'alert.manage' : 'content.create'))
    return { items: [
      ...make.map(([type, info]) => ({ key: type, label: info.newLabel, to: `/admin/${type}/new` })),
      can(user, 'media.upload') && { key: 'media', label: 'Add a picture', to: '/admin/media' },
      can(user, 'content.review') && { key: 'review', label: 'Review items', to: '/admin/review?tab=in_review' },
      can(user, 'reports') && modules.reports && { key: 'reports', label: 'Answer reports', to: '/admin/reports' },
      can(user, 'applications') && modules.applications && { key: 'applications', label: 'Process applications', to: '/admin/applications' },
      can(user, 'connections') && { key: 'connections', label: 'Check outside data', to: '/admin/connections' },
      can(user, 'portals') && { key: 'portals', label: 'Check town portals', to: '/admin/portals' },
      can(user, 'users') && { key: 'users', label: 'Manage people', to: '/admin/users' },
      can(user, 'analytics') && { key: 'analytics', label: 'See analytics', to: '/admin/analytics' },
      { key: 'site', label: 'Preview the site', to: '/admin/site' },
    ].filter(Boolean) }
  },

  drafts(db, user, settings) {
    const drafts = visible(db, user).filter(record => record.stage === 'draft' && can(user, 'content.edit', record) && (settings.whose === 'office' || isMine(record, user) || record.contributors.includes(user.id)))
    return list(drafts.map(record => recordRow(record, record.updatedAt, { day: true })).sort(newest), { to: '/admin/content?tab=draft', label: 'View all drafts' })
  },

  submissions(db, user, settings) {
    const sent = visible(db, user).filter(record => record.submittedAt && (settings.whose === 'office' || isMine(record, user)))
    return list(sent.map(record => recordRow(record, record.submittedAt, { day: true })).sort(newest))
  },

  publishing(db, user, settings) {
    const records = visible(db, user)
    const queue = records.filter(record => ['approved', 'scheduled'].includes(record.stage))
      .map(record => recordRow(record, record.publishAt || record.updatedAt, record.publishAt ? {} : { day: true })).sort((a, b) => a.at.localeCompare(b.at))
    const published = records.filter(isPublic).map(record => ({ ...recordRow(record, record.liveAt, { day: true }), title: record.live.title, badge: undefined })).sort(newest)
    // A published item with approved changes is in both lists.
    const groups = [
      settings.part !== 'published' && { title: 'Ready or scheduled', empty: 'Nothing is waiting to be published.', ...list(queue) },
      settings.part !== 'queue' && { title: 'Went live', empty: 'Nothing is public yet.', ...list(published) },
    ].filter(Boolean)
    return { groups, link: { to: '/admin/review?tab=ready', label: 'Open publishing queue' } }
  },

  performance(db, user, _, now) {
    const everything = can(user, 'analytics')
    const health = healthFor(everything ? db : { ...db, records: visible(db, user) }, now)
    return { bars: everything || can(user, 'reports') ? health : health.filter(row => row.key !== 'reports') }
  },

  analytics(db, user, settings, now) {
    const open = db.records.filter(record => isPublic(record) && record.type !== 'alerts')
    if (settings.chart === 'types') {
      return { title: 'Public items by type', points: Object.entries(TYPES).filter(([type]) => type !== 'alerts').map(([type, info]) => ({ label: info.label, value: open.filter(record => record.type === type).length })) }
    }
    const month = at => new Date(at + 8 * 3600000).toISOString().slice(0, 7) // Philippine time
    const [year, index] = month(now).split('-').map(Number)
    const count = Number(settings.months)
    const points = Array.from({ length: count }, (_unused, back) => {
      const key = new Date(Date.UTC(year, index - count + back, 1)).toISOString().slice(0, 7)
      return { month: key, value: open.filter(record => month(Date.parse(record.liveAt)) === key).length }
    })
    return { title: 'Public items by the month they last went live', points }
  },

  people(db) {
    const count = (key, value) => db.users.filter(person => person[key] === value).length
    return {
      totals: [['active', 'Active'], ['invited', 'Invited'], ['paused', 'Paused']].map(([key, label]) => ({ key, label, value: count('status', key) })),
      roles: Object.entries(ROLES).map(([role, label]) => ({ label, value: count('role', role) })),
      total: db.users.length,
    }
  },

  notifications(db, user, settings, now) {
    const since = new Date(now - Number(settings.days) * DAY).toISOString()
    const records = visible(db, user)
    const alerts = records.filter(record => record.type === 'alerts' && isPublic(record))
      .map(record => ({ id: record.id, title: record.live.title, to: recordPath(record), help: 'Public alert', badge: { tone: 'problem', label: 'Live now' }, at: record.liveAt }))
    const mine = records.filter(record => record.ownerId === user.id)
    const comments = mine.flatMap(record => record.comments.filter(comment => comment.by !== user.name && comment.at >= since)
      .map(comment => ({ id: comment.id, title: `${comment.by} ${comment.kind === 'return' ? 'asked for changes on' : 'commented on'} “${record.data.title}”`, to: recordPath(record), help: comment.text, at: comment.at })))
    // The log has titles, not ids, so an entry only counts when no other item has that title.
    const titles = new Map(mine.filter(record => db.records.every(other => other === record || other.data.title !== record.data.title)).map(record => [record.data.title, record]))
    const news = ['approved', 'published', 'published on schedule', 'unpublished', 'archived', 'archived automatically', 'confirmed an alert', 'ended an alert']
    const entries = db.activity.filter(entry => entry.userId !== user.id && entry.at >= since && news.includes(entry.action) && titles.has(entry.target))
      .map(entry => ({ id: entry.id, title: entry.userId ? `${entry.userName} ${entry.action} “${entry.target}”` : `“${entry.target}” was ${entry.action}`, to: recordPath(titles.get(entry.target)), at: entry.at }))
    return list([...alerts, ...[...comments, ...entries].sort(newest)])
  },

  calendar(db, user, settings, now) {
    const until = Number(settings.days)
    const found = []
    const add = (record, kind, tone, at, title = record.data.title) => {
      const left = at ? daysUntil(at, now) : NaN
      if (left <= until && (left >= 0 || kind === 'Recheck')) found.push({ id: `${kind}-${record.id}`, title, to: recordPath(record), help: place(record), badge: { tone, label: kind }, at, day: kind === 'Recheck', due: left < 0 ? left : undefined })
    }
    for (const record of visible(db, user)) {
      if (record.stage === 'scheduled') add(record, 'Publish', 'info', record.publishAt)
      if (!isPublic(record)) continue
      const { title } = record.live
      if (record.type === 'events') {
        // An event that has started but not ended is still on.
        const on = Date.parse(record.live.startsAt) <= now && Date.parse(record.live.endsAt) > now
        add(record, 'Event', 'good', on ? new Date(now).toISOString() : record.live.startsAt, title)
        if (on) Object.assign(found.at(-1), { at: record.live.startsAt, badge: { tone: 'good', label: 'On now' } })
      }
      if (record.type === 'alerts') add(record, 'Alert ends', 'waiting', record.live.endsAt, title)
      if (record.takeDownAt) add(record, 'Take down', 'waiting', record.takeDownAt, title)
      add(record, 'Recheck', 'neutral', recheckDue(record, now)?.due, title)
    }
    return list(found.sort((a, b) => a.at.localeCompare(b.at)))
  },

  activity(db, user, settings) {
    if (settings.whose === 'content') return list(visible(db, user).map(record => recordRow(record, record.updatedAt)).sort(newest))
    return list(db.activity.filter(entry => entry.userId === user.id).map(entry => ({ ...entryRow(entry), title: `You ${entry.action}${entry.target ? ` ${entry.target}` : ''}` })))
  },

  audit: db => list(db.activity.map(entryRow), { to: '/admin/activity', label: 'Open activity log' }),

  system(db, user, _, now, storage) {
    const failing = db.connections.filter(source => source.enabled && ['failed', 'attention'].includes(source.status))
    return {
      storage,
      connections: can(user, 'connections') ? { total: db.connections.filter(source => source.enabled).length, failing: failing.map(source => ({ id: source.id, name: source.name, message: source.message })) } : null,
    }
  },
}

// Only called after mayUse and checkSettings. storage says how full this browser is.
export const widgetData = (db, user, key, settings, now, storage) => DATA[key](db, user, newItem(key, { settings }).settings, now, storage)
