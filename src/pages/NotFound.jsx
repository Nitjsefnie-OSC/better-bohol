import ButtonLink from '../components/ButtonLink.jsx'
import PageTitle from '../components/PageTitle.jsx'

export default function NotFound() {
  return (
    <>
      <PageTitle intro="The address may be wrong, or the page may have moved.">Page not found</PageTitle>
      <ButtonLink to="/">Go to the homepage</ButtonLink>
    </>
  )
}
