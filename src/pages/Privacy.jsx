import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle.jsx'
import { repository, site } from '../site.js'

// Update this page before adding accounts, email updates, forms or analytics.
export default function Privacy() {
  return (
    <div className="legal">
      <PageTitle intro={`What happens to your information when you visit ${site.name}.`}>Privacy Policy</PageTitle>
      <p>Last updated: <time dateTime="2026-12-28">December 28, 2026</time></p>

      <h2>In short</h2>
      <p>You can read this website without giving us your name, email address or any other personal details. We do not use advertising or analytics, and we do not sell personal information.</p>

      <h2>Information processed when you visit</h2>
      <p>Our hosting provider, <a href="https://vercel.com/legal/privacy-policy">Vercel</a>, processes technical information to deliver the website and keep it secure. This can include your IP address, browser type, the page requested, and the date and time. Vercel may process it outside the Philippines.</p>

      <h2>Weather</h2>
      <p>The weather shown is always for {site.weatherPlace}. Our server requests it from Open-Meteo. We do not ask for your location or send your details to Open-Meteo.</p>

      <h2>Accounts and email updates</h2>
      <p>Accounts and email updates are not open yet, so the website does not collect information for them. We will update this policy before they open.</p>

      <h2>Other websites</h2>
      <p>Links can take you to websites with their own privacy policies. For example, anything you post in our <a href={repository}>GitHub repository</a> is public and handled by GitHub.</p>

      <h2>Your rights</h2>
      <p>The Data Privacy Act of 2012 (Republic Act No. 10173) gives you rights over your personal information, including the rights to be informed, to access and correct it, to object to its use, and to have it erased or blocked in certain cases. You can also file a complaint with the <a href="https://privacy.gov.ph">National Privacy Commission</a>.</p>

      <h2>Changes and questions</h2>
      <p>We may update this policy and will change the date above when we do. For questions, see the <Link to="/contact">Contact page</Link>. Our <Link to="/cookies">Cookie Policy</Link> explains cookies.</p>
    </div>
  )
}
