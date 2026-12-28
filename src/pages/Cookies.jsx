import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle.jsx'
import { site } from '../site.js'

// Update this page before adding anything that stores data in the visitor's browser.
export default function Cookies() {
  return (
    <div className="legal">
      <PageTitle intro={`How ${site.name} uses cookies.`}>Cookie Policy</PageTitle>
      <p>Last updated: <time dateTime="2026-12-28">December 28, 2026</time></p>

      <h2>What cookies are</h2>
      <p>Cookies are small files that a website can save in your browser, for example to keep you signed in or remember a choice.</p>

      <h2>Cookies we use</h2>
      <p>Our public pages do not set cookies. We do not use advertising, analytics or social media tracking cookies.</p>

      <h2>Security cookies</h2>
      <p>Our hosting provider, Vercel, may set a cookie if it needs to check that a visit comes from a real browser. This helps protect the website from attacks and is not used for advertising.</p>

      <h2>Managing cookies</h2>
      <p>You can view, delete or block cookies in your browser’s settings. If you block them, a security check may not finish.</p>

      <h2>Changes and questions</h2>
      <p>If we add features that need cookies, such as accounts, we will update this page first. For questions, see the <Link to="/contact">Contact page</Link>. See also our <Link to="/privacy">Privacy Policy</Link>.</p>
    </div>
  )
}
