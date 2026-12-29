import { Link } from 'react-router-dom'
import EmailLink from '../components/EmailLink.jsx'
import PageTitle from '../components/PageTitle.jsx'
import { emails, site } from '../site.js'

export default function Contact() {
  return (
    <>
      <PageTitle intro="Questions and feedback are welcome. Choose the address that fits best.">Contact</PageTitle>
      <p className="notice prose">{site.name} is not a government office and cannot take emergency reports. In an emergency, see the <Link to="/bohol/hotlines">hotlines</Link>.</p>
      <dl className="contact-list">
        {Object.values(emails).map(({ label, address }) => (
          <div key={address}><dt>{label}</dt><dd><EmailLink>{address}</EmailLink></dd></div>
        ))}
      </dl>
      <p className="prose">Please do not send passwords, sign-in codes or ID numbers by email.</p>
    </>
  )
}
