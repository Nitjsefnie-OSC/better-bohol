import { Link } from 'react-router-dom'
import LegalPage from '../components/LegalPage.jsx'
import { repository, site } from '../site.js'

const sections = [
  {
    title: 'About this website',
    body: <p>{site.about} By using it, you agree to these terms. If you do not agree, please do not use the website.</p>,
  },
  {
    title: 'Information on this website',
    body: (
      <>
        <p>We try to keep information correct and current, but we cannot promise that it is always complete, accurate or up to date. Requirements, fees and office hours can change. Confirm important details with the government office responsible before you act on them.</p>
        <p>Nothing here is legal, medical, financial or other professional advice.</p>
      </>
    ),
  },
  {
    title: 'Using the website',
    body: (
      <>
        <p>You may use the website for any lawful purpose. Please do not:</p>
        <ul>
          <li>try to break into, damage or overload it;</li>
          <li>present its content as an official government statement; or</li>
          <li>use it to mislead or harm other people.</li>
        </ul>
      </>
    ),
  },
  {
    title: 'Content and code',
    body: <p>Unless stated otherwise, our original content may be shared under the <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">CC BY-NC-ND 4.0 license</a>: give credit, do not use it commercially, and do not share changed versions. The <a href={repository}>source code</a> is available under the MIT License. Government seals, names and materials from other sources belong to their owners.</p>,
  },
  {
    title: 'Links to other websites',
    body: <p>We link to websites that we do not control. We are not responsible for their content or how they handle your information.</p>,
  },
  {
    title: 'Availability and responsibility',
    body: <p>The website is free and provided as it is. It may change, stop working or be unavailable at times. As far as the law allows, we are not responsible for losses that come from using it or relying on it. Nothing in these terms removes rights that the law gives you.</p>,
  },
  {
    title: 'Changes and questions',
    body: <p>We may update these terms and will change the date above when we do. For questions, see the <Link to="/contact">Contact page</Link>. Please also read our <Link to="/legal/privacy">Privacy Policy</Link> and <Link to="/legal/cookies">Cookie Policy</Link>.</p>,
  },
]

export default function Terms() {
  return <LegalPage title="Terms of Use" intro={`The terms for using ${site.name}.`} updated="2026-12-28" sections={sections} />
}
