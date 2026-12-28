import { Link, useSearchParams } from 'react-router-dom'
import PageTitle from '../components/PageTitle.jsx'
import SearchForm from '../components/SearchForm.jsx'
import { search } from '../search.js'
import { useApi } from '../useApi.js'

export default function SearchResults() {
  const [params] = useSearchParams()
  const query = (params.get('q') ?? '').trim()
  const { data, loading } = useApi('/api/news')
  const results = search(query, data)

  return (
    <>
      <meta name="robots" content="noindex" />
      <PageTitle>Search</PageTitle>
      <SearchForm key={query} defaultValue={query} />
      {query && (
        // Keeps what people type away from the translation service.
        <p role="status" className="notranslate" translate="no">
          {results.length === 0 && loading ? 'Searching…' : `${results.length} ${results.length === 1 ? 'result' : 'results'} for “${query}”`}
        </p>
      )}
      {results.length > 0 && (
        <ul className="cards">
          {results.map(item => (
            <li key={item.to}>
              <small>{item.type}</small>
              <h2><Link to={item.to}>{item.label}</Link></h2>
              {item.text && <p>{item.text}</p>}
            </li>
          ))}
        </ul>
      )}
      {query && results.length === 0 && !loading && <p>Try fewer or different words, or see the <Link to="/sitemap">sitemap</Link>.</p>}
    </>
  )
}
