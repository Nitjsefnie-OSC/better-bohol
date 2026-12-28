import { sitemap } from './site.js'

const siteItems = sitemap.flatMap(section => section.groups.flatMap(group => group.links.map(link => ({ ...link, type: section.title }))))

// Shown in the search window before anything is typed.
const popularPages = ['/services#certificates', '/services#health', '/services#social-welfare', '/bohol/hotlines', '/bohol/municipalities', '/travel#chocolate-hills']
export const popular = popularPages.map(to => siteItems.find(item => item.to === to)).filter(Boolean)

export const resultsPage = query => `/search?q=${encodeURIComponent(query)}`

// Searches in the browser, so what people type is not sent to a search service.
// "news" is the answer from /api/news, if there is one.
export function search(query, news) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (words.length === 0) return []
  const newsItems = (news?.items ?? []).map(item => ({ to: `/news/${item.slug}`, label: item.title, text: item.summary, type: 'News' }))
  return [...siteItems, ...newsItems]
    .filter(item => words.every(word => `${item.label} ${item.text ?? ''} ${item.more ?? ''} ${item.type}`.toLowerCase().includes(word)))
}
