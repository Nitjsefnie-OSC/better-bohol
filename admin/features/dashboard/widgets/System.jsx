// Real checks only: the server is asked, the rest comes from what is saved.
import { Link } from 'react-router-dom'
import { checkServer } from '../../../core/services/dashboardService.js'
import { useQuery } from '../../../shared/hooks.js'
import { Badge, dateTime } from '../../../shared/ui.jsx'

export default function System({ data }) {
  const server = useQuery(checkServer)
  const { connections, storage } = data
  const percent = Math.round((storage.used / storage.limit) * 100)

  return (
    <>
      <ul className="feed">
        <li>
          <span>Server<span className="help">{server.loading ? 'Asking the server…' : `Checked ${dateTime(server.data.at)}`}</span></span>
          {!server.loading && <Badge dot tone={server.data.working ? 'good' : 'problem'}>{server.data.working ? 'Working' : 'Not answering'}</Badge>}
        </li>
        <li>
          <span>Storage in this browser<span className="help">About {percent}% used. Pictures take the most room.</span></span>
          <Badge dot tone={percent < 80 ? 'good' : 'waiting'}>{percent < 80 ? 'Enough room' : 'Almost full'}</Badge>
        </li>
        {connections && (
          <li>
            <span><Link to="/admin/connections">Outside data</Link><span className="help">{connections.total ? `${connections.total} turned on` : 'No connections yet'}</span></span>
            {connections.total > 0 && <Badge dot tone={connections.failing.length ? 'problem' : 'good'}>{connections.failing.length ? `${connections.failing.length} to fix` : 'No problems'}</Badge>}
          </li>
        )}
        {connections?.failing.map(source => <li key={source.id}><span>{source.name}<span className="help">{source.message}</span></span></li>)}
      </ul>
      <button type="button" className="btn" disabled={server.loading} onClick={server.retry}>Check again</button>
    </>
  )
}
