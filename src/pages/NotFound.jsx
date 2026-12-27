import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle.jsx'

export default function NotFound() {
  return (
    <>
      <PageTitle intro="The address may be wrong, or the page may have moved.">Page not found</PageTitle>
      <Link className="button" to="/">Go to the homepage</Link>
    </>
  )
}
