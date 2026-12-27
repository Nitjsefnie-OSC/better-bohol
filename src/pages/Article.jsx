import { Link, useParams } from 'react-router-dom'
import PageTitle from '../components/PageTitle.jsx'
import { formatDate } from '../formatDate.js'
import { useApi } from '../useApi.js'

export default function Article() {
  const { slug } = useParams()
  const { data, error, loading } = useApi(`/api/news/${encodeURIComponent(slug)}`)
  if (loading) return <p role="status">Loading article…</p>
  if (error) return <><PageTitle intro={error}>Article unavailable</PageTitle><Link to="/news">All news</Link></>
  const { item } = data
  return (
    <article>
      <PageTitle intro={item.summary}>{item.title}</PageTitle>
      <time dateTime={item.published_at}>{formatDate(item.published_at)}</time>
      {/* The body is plain text. Clean any HTML on the server before showing it. */}
      <div className="article-body">{item.body}</div>
      <Link to="/news">All news</Link>
    </article>
  )
}
