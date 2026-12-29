import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ABOUT, OFFICES, ROLES, TOWNS } from '../../core/constants.js'
import { TYPES } from '../../core/contentTypes.js'
import { getDb } from '../../core/db.js'
import { deleteEverything } from '../../core/services/authService.js'
import * as site from '../../core/services/siteService.js'
import { Field } from '../../shared/Field.jsx'
import { can } from '../../core/permissions.js'
import { useAction, useFeedback, useQuery, useSession } from '../../shared/hooks.js'
import { Card, Failure, Loading, PageHeader } from '../../shared/ui.jsx'
import './manage.css'

export default function Settings() {
  const settings = useQuery(site.getSettings)
  if (settings.loading) return <Loading />
  if (settings.error) return <Failure error={settings.error} />
  return <Form initial={settings.data} />
}

function Form({ initial }) {
  const [values, setValues] = useState(initial)
  const action = useAction()
  const { ask } = useFeedback()
  const user = useSession()
  const people = key => value => setValues(current => ({ ...current, people: { ...current.people, [key]: value } }))
  const modules = { ...Object.fromEntries(Object.entries(TYPES).map(([key, info]) => [key, info.label])), reports: 'Public reports', applications: 'Applications' }
  const dirty = JSON.stringify(values) !== JSON.stringify(initial)

  async function save(event) {
    event.preventDefault()
    await action.run(() => site.saveSettings(values), 'Settings saved')
  }

  async function wipe() {
    const sure = await ask({ title: 'Delete everything in this browser?', text: 'All content, pictures, reports, people and settings saved here are removed. This cannot be undone.', confirm: 'Delete everything', danger: true })
    if (!sure) return
    deleteEverything()
    setValues(structuredClone(getDb().settings))
    action.setErrors({})
  }

  return (
    <>
      <PageHeader title="Settings" text="People, website modules and private data" />
      <form onSubmit={save} noValidate>
        <Card title="People and access">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(14rem,1fr))] gap-x-4">
            <Field field={{ key: 'role', label: 'Role for new people', type: 'select', required: true, options: site.STARTING_ROLES.map(role => ({ value: role, label: `${ROLES[role]}: ${ABOUT[role]}` })), help: 'The invite form starts with this. You can still choose another.' }} value={values.people.role} error={action.errors.role} onChange={people('role')} />
            <Field field={{ key: 'office', label: 'Office for new people', type: 'select', options: [{ value: 'all', label: 'All offices' }, ...OFFICES, ...TOWNS] }} value={values.people.office} onChange={value => people('office')(value || 'all')} />
          </div>
          <Field field={{ key: 'idleDays', label: 'Point out accounts not used for', type: 'select', required: true, options: site.IDLE_DAYS.map(days => ({ value: days, label: `${days} days` })), help: 'They get a label under Users and roles. Nothing is switched off.' }} value={values.people.idleDays} error={action.errors.idleDays} onChange={people('idleDays')} />
          <div className="actions">
            {can(user, 'users') && <Link className="btn" to="/admin/users">Users and roles</Link>}
            <Link className="btn" to="/admin/dashboards">Default dashboards</Link>
          </div>
        </Card>
        <Card title="Website modules">
          <p className="help">A module that is off is hidden from the menu and the public preview. Its content is kept.</p>
          {Object.entries(modules).map(([key, label]) => (
            <Field key={key} field={{ key, type: 'checkbox', label }} value={values.modules[key]} onChange={on => setValues(current => ({ ...current, modules: { ...current.modules, [key]: on } }))} />
          ))}
        </Card>
        <Card title="Keeping private data">
          <Field field={{ key: 'reports', label: 'Contact details on reports', type: 'select', options: ['6 months after closing', '1 year after closing', '2 years after closing'] }} value={values.retention.reports} onChange={value => setValues(current => ({ ...current, retention: { ...current.retention, reports: value } }))} />
          <Field field={{ key: 'staff', label: 'Staff accounts', type: 'select', options: ['6 months after leaving', '1 year after leaving'] }} value={values.retention.staff} onChange={value => setValues(current => ({ ...current, retention: { ...current.retention, staff: value } }))} />
        </Card>
        <Card title="Rules that cannot be switched off">
          <ul>
            <li>Alerts and new administrator access need two people.</li>
            <li>Nobody approves their own work.</li>
            <li>Every staff account uses two-step sign-in.</li>
          </ul>
        </Card>
        <div className="actions">
          <button type="submit" className="btn primary" disabled={action.busy || !dirty}>Save settings</button>
          <button type="button" className="btn danger" onClick={wipe}>Delete everything</button>
        </div>
      </form>
    </>
  )
}
