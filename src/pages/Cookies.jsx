import { Link } from 'react-router-dom'
import LegalPage from '../components/LegalPage.jsx'
import { site } from '../site.js'

// Update this page before adding anything that stores data in the visitor's browser.
const sections = [
  {
    title: 'At a glance',
    body: (
      <dl className="legal-list">
        <div><dt>Security checks</dt><dd>Only when needed</dd></div>
        <div><dt>Email updates message</dt><dd>Remembered in your browser</dd></div>
        <div><dt>Visitor statistics</dt><dd>Not used</dd></div>
        <div><dt>Advertising</dt><dd>Not used</dd></div>
      </dl>
    ),
  },
  {
    title: 'What cookies are',
    body: <p>Cookies are small files that a website can save in your browser, for example to keep you signed in or remember a choice.</p>,
  },
  {
    title: 'Cookies we use',
    body: <p>Our public pages do not set cookies. We do not use advertising, analytics or social media tracking cookies.</p>,
  },
  {
    title: 'What your browser remembers',
    body: (
      <>
        <p>We sometimes show a message about email updates. So that it does not keep coming back, your browser saves the date it may appear again, 30 days later, or your choice not to see it again.</p>
        <p>This is kept in your browser’s local storage, or its session storage if local storage is blocked. It is not a cookie, does not identify you or your device, and is not sent to us. It stays until you clear this website’s data in your browser.</p>
      </>
    ),
  },
  {
    title: 'Security cookies',
    body: (
      <>
        <p>Our hosting provider, Vercel, may set a cookie if it needs to check that a visit comes from a real browser. This is not used for advertising.</p>
        <table>
          <thead>
            <tr><th scope="col">Type</th><th scope="col">What it does</th><th scope="col">Set by</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">Security</th><td>Helps protect the website from attacks and automated abuse.</td><td>Vercel</td></tr>
          </tbody>
        </table>
      </>
    ),
  },
  {
    title: 'Map cookies',
    body: <p>If you choose to show the map of Bohol, OpenStreetMap may set its own cookies. The map does not load unless you ask for it.</p>,
  },
  {
    title: 'Managing cookies',
    body: <p>You can view, delete or block cookies in your browser’s settings. If you block them, a security check may not finish.</p>,
  },
  {
    title: 'Changes and questions',
    body: <p>If we add features that need cookies, such as accounts, we will update this page first. For questions, see the <Link to="/contact">Contact page</Link>. See also our <Link to="/legal/privacy">Privacy Policy</Link>.</p>,
  },
]

export default function Cookies() {
  return <LegalPage title="Cookie Policy" intro={`How ${site.name} uses cookies.`} updated="2026-12-28" sections={sections} />
}
