// Totals, buttons and small bars.
import { ClipboardCheck, FilePen, Globe, MessageSquareWarning, Plug, RefreshCw, UserCheck, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Health } from '../../manage/Analytics.jsx'

const icons = { published: Globe, drafts: FilePen, review: ClipboardCheck, recheck: RefreshCw, late: MessageSquareWarning, problems: Plug, people: Users, access: UserCheck }

export const Overview = ({ data }) => (
  <div className="metrics">
    {data.items.map(({ key, label, value, to, attention }) => {
      const Icon = icons[key]
      return <Link key={key} to={to} data-attention={attention || undefined}><span><Icon size={16} aria-hidden="true" />{label}</span><strong>{value}</strong></Link>
    })}
  </div>
)

export const Actions = ({ data }) => (
  <div className="actions">{data.items.map(item => <Link key={item.key} className="btn" to={item.to}>{item.label}</Link>)}</div>
)

export const Performance = ({ data }) => (
  <>
    <Health rows={data.bars} />
    <p className="help">Page views are not counted on this site.</p>
  </>
)

// One number for each name, as bars that share a scale.
export function Bars({ points }) {
  const top = Math.max(1, ...points.map(point => point.value))
  return (
    <ul className="amounts">
      {points.map(point => (
        <li key={point.label}>
          <span>{point.label}</span>
          <span className="amount" aria-hidden="true"><i style={{ width: `${(point.value / top) * 100}%` }} /></span>
          <strong>{point.value}</strong>
        </li>
      ))}
    </ul>
  )
}

export const People = ({ data }) => (
  <>
    <dl className="totals">
      {data.totals.map(item => <div key={item.key}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}
    </dl>
    <h3>By role</h3>
    <Bars points={data.roles} />
    <p className="widget-more"><Link to="/admin/users">Open users and roles</Link></p>
  </>
)
