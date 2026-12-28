import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle.jsx'
import { sitemap, site } from '../site.js'
import { useApi } from '../useApi.js'

export default function Sitemap() {
  const { data } = useApi('/api/news')
  const news = (data?.items ?? []).map(item => ({ to: `/news/${item.slug}`, label: item.title }))
  const groups = [...sitemap, { title: 'News articles', links: news }].filter(group => group.links.length > 0)

  return (
    <>
      <PageTitle intro={`Find your way around ${site.name}.`}>Sitemap</PageTitle>
      <div className="sitemap">
        {groups.map(group => (
          <section key={group.title} className={group.wide ? 'wide' : undefined}>
            <h2>{group.title}</h2>
            <ul>
              {group.links.map(link => <li key={link.to}><Link to={link.to}>{link.label}</Link></li>)}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
