// Home: the widgets this person chose, or the ones their role starts with.
import { ChevronDown, LayoutDashboard, Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
import { welcome } from '../../core/dashboard.js'
import * as service from '../../core/services/dashboardService.js'
import { getDb, now } from '../../core/db.js'
import { tasksFor } from '../../core/selectors.js'
import Menu from '../../shared/Menu.jsx'
import { useQuery, useSession } from '../../shared/hooks.js'
import { Empty, Failure, Loading, PageHeader } from '../../shared/ui.jsx'
import { createActions } from '../shell/nav.js'
import DashboardEditor from './DashboardEditor.jsx'
import Widget from './Widget.jsx'
import './Dashboard.css'

const load = async () => {
  const [mine, widgets] = await Promise.all([service.getDashboard(), service.listWidgets()])
  return { ...mine, widgets }
}

// The greeting and the date stay right when the page is open all day.
function Welcome({ user, children }) {
  const [at, setAt] = useState(now)
  useEffect(() => {
    const timer = setInterval(() => setAt(now()), 60000)
    return () => clearInterval(timer)
  }, [])
  return <PageHeader {...welcome(user, tasksFor(getDb(), user, at), at)}>{children}</PageHeader>
}

export default function Dashboard() {
  const user = useSession()
  const [editing, setEditing] = useState(false)
  const query = useQuery(load)
  const edit = <button type="button" className="btn" disabled={!query.data} onClick={() => setEditing(true)}><LayoutDashboard size={18} aria-hidden="true" />Edit dashboard</button>
  if (query.error) return <Failure error={query.error} />

  // Shows the answer at once instead of waiting for the next load.
  const finish = async work => {
    const answer = await work
    query.replace({ ...query.data, ...answer })
    setEditing(false)
    return answer
  }

  if (editing) {
    const { layout, customized, widgets } = query.data
    return (
      <>
        <PageHeader title="Edit dashboard" text="Only you see these changes" />
        <DashboardEditor live saved={layout} widgets={widgets}
          save={next => finish(service.saveDashboard(next))}
          cancel={() => setEditing(false)}
          reset={{
            off: !customized, label: 'Reset to default', title: 'Reset to default?', text: 'Your own layout is removed and you get the dashboard of your role again.',
            run: () => finish(service.resetDashboard()),
          }} />
      </>
    )
  }

  const shown = query.data?.layout.filter(item => !item.hidden)
  return (
    <>
      <Welcome user={user}>
        {edit}
        <Menu
          label="Create new"
          className="btn primary"
          trigger={<><Plus size={18} aria-hidden="true" />Create new<ChevronDown size={14} aria-hidden="true" /></>}
          groups={[createActions(user, getDb())]}
        />
      </Welcome>
      {!shown && <Loading />}
      {shown?.length === 0 && <div className="card"><Empty title="Your dashboard is empty" text="Choose Edit dashboard, then Add widget." /></div>}
      {shown && <div className="dash"><ul className="dash-grid">{shown.map(item => <Widget key={item.key} item={item} />)}</ul></div>}
    </>
  )
}
