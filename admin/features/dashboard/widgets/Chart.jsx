// Plain HTML columns or bars: every value is written out, so no chart library, tooltip or table is needed.
import { Link } from 'react-router-dom'
import { Bars } from './Numbers.jsx'

const short = new Intl.DateTimeFormat('en-PH', { month: 'short', timeZone: 'UTC' })
const long = new Intl.DateTimeFormat('en-PH', { month: 'long', year: 'numeric', timeZone: 'UTC' })

function Months({ points }) {
  const top = Math.max(1, ...points.map(point => point.value))
  return (
    <ol className="months" data-many={points.length > 6 || undefined}>
      {points.map(({ month, value }) => {
        const at = new Date(`${month}-01T00:00:00Z`)
        return (
          <li key={month} title={`${long.format(at)}: ${value}`}>
            <span className="visually-hidden">{long.format(at)}: {value}</span>
            <strong aria-hidden="true">{value}</strong>
            <i style={{ height: `${(value / top) * 8}rem` }} />
            <span className="month" aria-hidden="true">{short.format(at)}</span>
          </li>
        )
      })}
    </ol>
  )
}

export default function Chart({ data, settings }) {
  const some = data.points.some(point => point.value)
  return (
    <>
      <h3>{data.title}</h3>
      {!some && <p className="panel-empty">Nothing to show yet. Published items appear here.</p>}
      {some && (settings.chart === 'types' ? <Bars points={data.points} /> : <Months points={data.points} />)}
      <p className="widget-more"><Link to="/admin/analytics">See all numbers</Link></p>
    </>
  )
}
