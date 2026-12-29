// What the public homepage says and features. Editors change it: it is content, not a setting.
import { useState } from 'react'
import { TYPES } from '../../core/contentTypes.js'
import { getDb } from '../../core/db.js'
import { can } from '../../core/permissions.js'
import * as site from '../../core/services/siteService.js'
import { Field } from '../../shared/Field.jsx'
import { useAction, useQuery, useSession } from '../../shared/hooks.js'
import { Card, Failure, Loading, NoAccess, PageHeader } from '../../shared/ui.jsx'

export default function Homepage() {
  const user = useSession()
  const homepage = useQuery(site.getHomepage)
  if (!can(user, 'content.publish', site.HOMEPAGE)) return <NoAccess user={user} ability="content.publish" />
  if (homepage.loading) return <Loading />
  if (homepage.error) return <Failure error={homepage.error} />
  return <Form initial={homepage.data} />
}

function Form({ initial }) {
  const [values, setValues] = useState(initial)
  const action = useAction()
  const set = key => value => setValues(current => ({ ...current, [key]: value }))
  const items = getDb().records.filter(record => record.live && record.stage !== 'archived' && record.type !== 'alerts')
  const dirty = JSON.stringify(values) !== JSON.stringify(initial)

  async function save(event) {
    event.preventDefault()
    const saved = await action.run(() => site.saveHomepage(values), 'Homepage saved')
    if (saved) setValues(saved)
  }

  return (
    <>
      <PageHeader title="Homepage" text="What visitors see first" />
      <form onSubmit={save} noValidate>
        <Card>
          <Field field={{ key: 'overview', label: 'One line about the site' }} value={values.overview} error={action.errors.overview} onChange={set('overview')} />
          {items.length > 0 && <Field field={{ key: 'featured', label: 'Featured on the homepage', type: 'checks', options: items.map(record => ({ value: record.id, label: `${record.live.title} (${TYPES[record.type].label})` })) }} value={values.featured} onChange={set('featured')} />}
          {items.length === 0 && <p className="help">Published items can be featured here. Nothing is published yet.</p>}
          <Field field={{ key: 'links', label: 'Important links', type: 'list', help: 'One per line, as Name | https://address' }} value={values.links} error={action.errors.links} onChange={set('links')} />
        </Card>
        <button type="submit" className="btn primary" disabled={action.busy || !dirty}>Save homepage</button>
      </form>
    </>
  )
}
