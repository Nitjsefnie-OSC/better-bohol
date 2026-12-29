// What each role starts with. People who made their own dashboard keep it.
import { useState } from 'react'
import { ROLES } from '../../core/constants.js'
import * as service from '../../core/services/dashboardService.js'
import { useFeedback, useQuery } from '../../shared/hooks.js'
import { Failure, Loading, PageHeader, Tabs } from '../../shared/ui.jsx'
import DashboardEditor from './DashboardEditor.jsx'
import './Dashboard.css'

function RoleEditor({ role, onDirty }) {
  const query = useQuery(() => service.getRoleDashboard(role), [role])
  if (query.loading) return <Loading />
  if (query.error) return <Failure error={query.error} />
  const keep = async work => {
    const answer = await work
    query.replace(answer)
    return answer
  }
  return (
    <DashboardEditor saved={query.data.layout} widgets={query.data.widgets} live={false} onDirty={onDirty}
      save={layout => keep(service.saveRoleDashboard(role, layout))}
      reset={{
        off: !query.data.changed, label: 'Restore original', title: `Restore the original ${ROLES[role]} dashboard?`, text: 'People who made their own dashboard keep it.',
        run: () => keep(service.resetRoleDashboard(role)),
      }} />
  )
}

export default function RoleDashboards() {
  const { ask } = useFeedback()
  const [role, setRole] = useState('viewer')
  const [dirty, setDirty] = useState(false)

  async function choose(next) {
    if (next === role) return
    if (dirty && !await ask({ title: 'Leave without saving?', text: `Your changes for ${ROLES[role]} are not saved.`, confirm: 'Leave', cancel: 'Keep editing', danger: true })) return
    setRole(next)
  }

  return (
    <>
      <PageHeader title="Default dashboards" text="What people see until they make their own. Changes here never replace a dashboard somebody made." />
      <Tabs label="Role" tabs={Object.entries(ROLES).map(([key, label]) => ({ key, label }))} value={role} onChange={choose} />
      <RoleEditor key={role} role={role} onDirty={setDirty} />
    </>
  )
}
