import { Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import logo from '../assets/bohol-logo.webp'
import { footerLinks, legalLinks, site, socialLinks } from '../site.js'
import FooterArt from './FooterArt.jsx'
import SocialIcon from './SocialIcon.jsx'
import Wave from './Wave.jsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <Wave shape="footer" className="footer-wave" />
      <FooterArt />
      <div className="container">
        <div className="footer-columns">
          <div className="footer-about">
            <Link className="footer-brand" to="/">
              <img src={logo} alt={site.name} width="960" height="274" />
            </Link>
            <p>{site.about}</p>
            <ul className="footer-contact">
              <li><MapPin size="1rem" aria-hidden="true" />{site.place}</li>
              {site.phone && <li><Phone size="1rem" aria-hidden="true" /><a href={`tel:${site.phone}`}>{site.phone}</a></li>}
              {site.email && <li><Mail size="1rem" aria-hidden="true" /><a href={`mailto:${site.email}`}>{site.email}</a></li>}
            </ul>

            {socialLinks.length > 0 && (
              <>
                <h2 className="footer-label">Follow {site.name}</h2>
                <ul className="socials">
                  {socialLinks.map(({ icon, label, url }) => (
                    <li key={icon}>
                      {url
                        ? <a href={url} aria-label={label} title={label}><SocialIcon name={icon} /></a>
                        : <span role="img" aria-label={`${label}, coming soon`} title={`${label}, coming soon`}><SocialIcon name={icon} /></span>}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          {footerLinks.map(group => (
            <nav key={group.title} className="footer-links" aria-label={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {group.links.map(link => (
                  <li key={link.label}>
                    {link.to ? <Link to={link.to}>{link.label}</Link> : <a href={link.url}>{link.label}</a>}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="footer-bottom">
          <nav aria-label="Legal">
            <span>© {new Date().getFullYear()} {site.name}</span>
            {legalLinks.map(link => <Link key={link.to} to={link.to}>{link.short}</Link>)}
          </nav>
          <p>
            Original content is under <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/">CC BY-NC-ND 4.0</a> unless otherwise stated.
            {' '}Weather data by <a href="https://open-meteo.com/">Open-Meteo.com</a>.
          </p>
        </div>
      </div>
    </footer>
  )
}
