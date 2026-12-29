import { Link } from 'react-router-dom'
import EmailLink from '../components/EmailLink.jsx'
import LegalPage from '../components/LegalPage.jsx'
import { emails, repository, site } from '../site.js'

// Update this page before adding email updates, forms or analytics, or changing how accounts work.
// The Accounts section describes the sign-in settings in the Clerk dashboard. If they change, for
// example to allow passwords or Google, change it too.
const sections = [
  {
    title: 'In short',
    body: <p>You can read this website without an account and without giving us your name, email address or any other personal details. If you create an account, we ask for your name, a username and your email address. We do not use advertising or analytics, and we do not sell personal information.</p>,
  },
  {
    title: 'Information processed when you visit',
    body: <p>Our hosting provider, <a href="https://vercel.com/legal/privacy-policy">Vercel</a>, processes technical information to deliver the website and keep it secure. This can include your IP address, browser type, the page requested, and the date and time. Vercel may process it outside the Philippines.</p>,
  },
  {
    title: 'Weather',
    body: <p>The weather shown is always for {site.weatherPlace}. Our server requests it from Open-Meteo. We do not ask for your location or send your details to Open-Meteo.</p>,
  },
  {
    title: 'Translation',
    body: <p>Pages are translated by Google Translate, and only if you choose a language other than English. Google then receives the text of the page, your IP address and browser details, and handles them under its <a href="https://policies.google.com/privacy">own privacy policy</a>. What you type in the search box is not sent for translation.</p>,
  },
  {
    title: 'Map',
    body: <p>Street maps come from OpenStreetMap and load only when you choose to show them. The town borders on our maps come from this website. OpenStreetMap then receives your IP address and browser details, and handles them under its <a href="https://osmfoundation.org/wiki/Privacy_Policy">own privacy policy</a>.</p>,
  },
  {
    title: 'Accounts',
    body: (
      <>
        <p>An account is optional and only for people aged 18 or over. If we learn that someone younger has one, we will close it and delete its information. Sign-up and sign-in are run by <a href="https://clerk.com/legal/privacy">Clerk</a>, a company that provides sign-in for websites. We use your information only to run your account, sign you in and keep accounts secure.</p>
        <ul>
          <li><strong>What you give Clerk:</strong> your first and last name, a username and your email address, and a profile picture if you add one.</li>
          <li><strong>How you sign in:</strong> Clerk emails you a code. There is no password, so neither we nor Clerk keep one for you.</li>
          <li><strong>What Clerk records:</strong> your sign-ins, with details such as your IP address, browser and device.</li>
          <li><strong>What our server saves:</strong> your name, your email address, your account number from Clerk, what your account may do, and when it was added or changed.</li>
        </ul>
        <p>While you are signed in, your browser sends our server a token from Clerk that shows who you are.</p>
        <p>Clerk’s sign-in software loads on every page, even if you have no account, so Clerk receives your IP address and browser details when you visit. Clerk may process information outside the Philippines, under its own privacy policy. Our <Link to="/legal/cookies#sign-in-cookies">Cookie Policy</Link> explains its cookies.</p>
      </>
    ),
  },
  {
    title: 'Changing or deleting your account',
    body: (
      <>
        <p>To see or change your details, sign in to open the dashboard, select your picture at the top of the page, then “Manage account”. You can delete your account there too, under “Security”.</p>
        <p>This changes or deletes what Clerk holds. The copy on our server does not change by itself yet. We keep it until you ask us to correct or delete it. To ask, email <EmailLink>{emails.privacy.address}</EmailLink> from the address on your account.</p>
      </>
    ),
  },
  {
    title: 'Email updates',
    body: <p>Email updates are not open yet, so the website does not collect information for them. We will update this policy before they open. We do not use device fingerprinting.</p>,
  },
  {
    title: 'Other websites',
    body: <p>Links can take you to websites with their own privacy policies. For example, anything you post in our <a href={repository}>GitHub repository</a> is public and handled by GitHub.</p>,
  },
  {
    title: 'Your rights',
    body: <p>The Data Privacy Act of 2012 (Republic Act No. 10173) gives you rights over your personal information, including the rights to be informed, to access and correct it, to object to its use, and to have it erased or blocked in certain cases. You can also file a complaint with the <a href="https://privacy.gov.ph">National Privacy Commission</a>. To use these rights, email <EmailLink>{emails.privacy.address}</EmailLink>. For accounts, see also <Link to="#changing-or-deleting-your-account">Changing or deleting your account</Link>.</p>,
  },
  {
    title: 'Changes and questions',
    body: <p>We may update this policy and will change the date above when we do. For questions, email <EmailLink>{emails.privacy.address}</EmailLink>. Our <Link to="/legal/cookies">Cookie Policy</Link> explains cookies.</p>,
  },
]

export default function Privacy() {
  return <LegalPage title="Privacy Policy" intro={`What happens to your information when you visit ${site.name}.`} updated="2026-12-29" sections={sections} />
}
