// Widgets that are a list of links, each with a status or a time.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { dueLabel } from '../../../core/selectors.js'
import { Badge, date, dateTime } from '../../../shared/ui.jsx'

function Row({ row }) {
  return (
    <li>
      <span>
        {row.to ? <Link to={row.to}>{row.title}</Link> : row.title}
        {row.help && <span className="help">{row.help}</span>}
      </span>
      <span className="row-side">
        {row.badge && <Badge tone={row.badge.tone}>{row.badge.label}</Badge>}
        {row.due !== undefined && <Badge tone={row.due < 0 ? 'problem' : row.due === 0 ? 'waiting' : 'info'}>{dueLabel(row.due)}</Badge>}
        {row.at && <time dateTime={row.at}>{row.day ? date(row.at) : dateTime(row.at)}</time>}
      </span>
    </li>
  )
}

function Feed({ data, count, empty }) {
  const [all, setAll] = useState(false)
  if (!data.rows.length) return <p className="panel-empty">{empty}</p>
  const more = data.rows.length > count
  return (
    <>
      <ul className="feed">{(all ? data.rows : data.rows.slice(0, count)).map(row => <Row key={row.id} row={row} />)}</ul>
      {more && (
        <button type="button" className="btn" aria-expanded={all} onClick={() => setAll(!all)}>
          {all ? 'Show fewer' : data.total > data.rows.length ? `Show ${data.rows.length} of ${data.total}` : `Show all ${data.total}`}
        </button>
      )}
    </>
  )
}

const More = ({ link }) => link && <p className="widget-more"><Link to={link.to}>{link.label}</Link></p>

export const ListWidget = ({ data, settings, empty }) => (
  <>
    <Feed data={data} count={Number(settings.rows)} empty={empty} />
    <More link={data.link} />
  </>
)

export const Publishing = ({ data, settings }) => (
  <>
    {data.groups.map(group => (
      <div key={group.title} className="widget-group">
        <h3>{group.title}</h3>
        <Feed data={group} count={Number(settings.rows)} empty={group.empty} />
      </div>
    ))}
    <More link={data.link} />
  </>
)
