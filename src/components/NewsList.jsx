import { Link } from 'react-router-dom'
import { errorFor } from '../data/errors.js'
import { formatDate } from '../formatDate.js'
import { useApi } from '../useApi.js'

export default function NewsList({ limit }) {
  const { data, code, loading } = useApi('/api/news')
  if (loading) return <p role="status">Loading news…</p>
  if (code) {
    return (
      <p className="notice" role="status">
        News could not be loaded. {errorFor(code).text}{Number(code) > 0 && ` (Error ${code})`}
      </p>
    )
  }
  if (!data.items.length) return <p className="notice">No news has been published yet.</p>
  return (
    <ul className="cards">
      {data.items.slice(0, limit).map(item => (
        <li key={item.slug}>
          <time dateTime={item.published_at}>{formatDate(item.published_at)}</time>
          <h3><Link to={`/news/${encodeURIComponent(item.slug)}`}>{item.title}</Link></h3>
          <p>{item.summary}</p>
        </li>
      ))}
    </ul>
  )
}
