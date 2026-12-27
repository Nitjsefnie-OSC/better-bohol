import NewsList from '../components/NewsList.jsx'
import PageTitle from '../components/PageTitle.jsx'

export default function News() {
  return (
    <>
      <PageTitle intro="Updates and announcements.">News</PageTitle>
      <h2 className="visually-hidden">All news</h2>
      <NewsList />
    </>
  )
}
