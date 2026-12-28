import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle.jsx'
import { repository, site } from '../site.js'

export default function Terms() {
  return (
    <div className="legal">
      <PageTitle intro={`The terms for using ${site.name}.`}>Terms of Use</PageTitle>
      <p>Last updated: <time dateTime="2026-12-28">December 28, 2026</time></p>

      <h2>About this website</h2>
      <p>{site.about} By using it, you agree to these terms. If you do not agree, please do not use the website.</p>

      <h2>Information on this website</h2>
      <p>We try to keep information correct and current, but we cannot promise that it is always complete, accurate or up to date. Requirements, fees and office hours can change. Confirm important details with the government office responsible before you act on them.</p>
      <p>Nothing here is legal, medical, financial or other professional advice.</p>

      <h2>Using the website</h2>
      <p>You may use the website for any lawful purpose. Please do not:</p>
      <ul>
        <li>try to break into, damage or overload it;</li>
        <li>present its content as an official government statement; or</li>
        <li>use it to mislead or harm other people.</li>
      </ul>

      <h2>Content and code</h2>
      <p>Unless stated otherwise, our original content may be shared under the <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">CC BY-NC-ND 4.0 license</a>: give credit, do not use it commercially, and do not share changed versions. The <a href={repository}>source code</a> is available under the MIT License. Government seals, names and materials from other sources belong to their owners.</p>

      <h2>Links to other websites</h2>
      <p>We link to websites that we do not control. We are not responsible for their content or how they handle your information.</p>

      <h2>Availability and responsibility</h2>
      <p>The website is free and provided as it is. It may change, stop working or be unavailable at times. As far as the law allows, we are not responsible for losses that come from using it or relying on it. Nothing in these terms removes rights that the law gives you.</p>

      <h2>Changes and questions</h2>
      <p>We may update these terms and will change the date above when we do. For questions, see the <Link to="/contact">Contact page</Link>. Please also read our <Link to="/privacy">Privacy Policy</Link> and <Link to="/cookies">Cookie Policy</Link>.</p>
    </div>
  )
}
