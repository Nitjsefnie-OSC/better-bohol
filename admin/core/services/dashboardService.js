// The Home dashboard: each person's own layout, the default of each role, and what the widgets show.
// Each function is one future API call. The checks here are the ones the server must repeat.
import { ROLES } from '../constants.js'
import { builtInLayout, checkLayout, checkSettings, mayUse, newItem, plainRole, visibleLayout, widgetData, widgetOf, widgetsFor } from '../dashboard.js'
import { log, now, nowIso, read, ServiceError, storageUse, write } from '../db.js'
import { requireUser } from './authService.js'

const roleLayout = (db, role) => db.dashboards.roles[role]?.layout || builtInLayout(role)

const answer = (db, user) => {
  const own = db.dashboards.users[user.id]
  return { layout: visibleLayout(user, own ? own.layout : roleLayout(db, user.role)), customized: Boolean(own) }
}

// Refuses a wrong layout, and keeps only the fields we know.
const accept = (user, layout) => {
  const problem = checkLayout(user, layout)
  if (problem) throw new ServiceError(problem.message, problem.code)
  return layout.map(({ key, width, hidden, settings }) => newItem(key, { width, hidden, settings }))
}

const knownRole = role => {
  if (!Object.hasOwn(ROLES, role)) throw new ServiceError('This role does not exist.', 'missing')
  return role
}

// ---- My dashboard. Always the signed-in person's own: no function takes the id of somebody else. ----

export const getDashboard = async () => {
  const user = requireUser()
  return read(db => answer(db, user))
}

export const listWidgets = async () => {
  const user = requireUser()
  return read(() => widgetsFor(user))
}

export const saveDashboard = layout => write(db => {
  const user = requireUser()
  db.dashboards.users[user.id] = { layout: accept(user, layout), updatedAt: nowIso() }
  return answer(db, user)
})

// Goes back to the default of the role, also when that default changes later.
export const resetDashboard = () => write(db => {
  const user = requireUser()
  delete db.dashboards.users[user.id]
  return answer(db, user)
})

export const getWidgetData = async (key, settings = {}) => {
  const user = requireUser()
  const widget = widgetOf(key)
  if (!widget) throw new ServiceError('This widget does not exist.', 'missing')
  if (!mayUse(user, widget)) throw new ServiceError(`${widget.name} needs more access.`, 'forbidden')
  const problem = checkSettings(user, widget, settings)
  if (problem) throw new ServiceError(problem, 'invalid')
  return read(db => widgetData(db, user, key, settings, now(), storageUse()))
}

// Asks the real server, so this one is live already.
export const checkServer = async () => {
  try {
    const response = await fetch('/api/health', { cache: 'no-store', signal: AbortSignal.timeout(10000) })
    const { status } = await response.json()
    return { working: response.ok && Boolean(status), at: nowIso() }
  } catch {
    return { working: false, at: nowIso() }
  }
}

// ---- Defaults of each role. These never touch a layout that somebody made for themselves. ----

const roleAnswer = (db, role) => {
  const person = plainRole(role)
  return { layout: visibleLayout(person, roleLayout(db, role)), changed: Boolean(db.dashboards.roles[role]), widgets: widgetsFor(person) }
}

export const getRoleDashboard = async role => {
  requireUser('settings')
  knownRole(role)
  return read(db => roleAnswer(db, role))
}

export const saveRoleDashboard = (role, layout) => write(db => {
  const user = requireUser('settings')
  db.dashboards.roles[knownRole(role)] = { layout: accept(plainRole(role), layout), updatedAt: nowIso(), by: user.id }
  log(db, user, 'changed the default dashboard', ROLES[role])
  return roleAnswer(db, role)
})

export const resetRoleDashboard = role => write(db => {
  const user = requireUser('settings')
  delete db.dashboards.roles[knownRole(role)]
  log(db, user, 'restored the original dashboard', ROLES[role])
  return roleAnswer(db, role)
})
