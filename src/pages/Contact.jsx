import PageTitle from '../components/PageTitle.jsx'
import { site } from '../site.js'

export default function Contact() {
  return (
    <>
      <PageTitle intro="Questions and feedback are welcome.">Contact</PageTitle>
      {site.email
        ? <p>Email <a href={`mailto:${site.email}`}>{site.email}</a></p>
        : <p className="notice">Contact details have not been added yet.</p>}
    </>
  )
}
