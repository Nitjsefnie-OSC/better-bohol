import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { site } from '../site.js'
import Header from './Header.jsx'

export default function Layout() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <Header />
      <main id="main" className="container" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="container">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>Weather data by <a href="https://open-meteo.com/">Open-Meteo.com</a></span>
        </div>
      </footer>
    </>
  )
}
