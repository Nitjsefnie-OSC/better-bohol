import { ArrowRight, ChevronDown, FileText, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import logo from '../assets/logo.webp'
import { headerButton, menu, site } from '../site.js'
import Clock from './Clock.jsx'
import Weather from './Weather.jsx'

function Dropdown({ item, open, onToggle }) {
  const { pathname } = useLocation()
  const button = useRef(null)
  const id = `menu-${item.label.toLowerCase().replaceAll(' ', '-')}`
  const active = pathname === item.to || pathname.startsWith(`${item.to}/`)

  return (
    <div
      className="dropdown"
      onKeyDown={event => {
        if (event.key !== 'Escape' || !open) return
        event.stopPropagation() // Close only the dropdown, not the phone menu around it.
        onToggle(false)
        button.current.focus()
      }}
      onBlur={event => {
        const next = event.relatedTarget
        if (open && next && !event.currentTarget.contains(next)) onToggle(false)
      }}
    >
      <button ref={button} type="button" className={active ? 'nav-item active' : 'nav-item'} aria-expanded={open} aria-controls={id} onClick={() => onToggle(!open)}>
        {item.label}
        <ChevronDown size=".95rem" aria-hidden="true" />
      </button>
      <div id={id} className={item.simple ? 'dropdown-panel simple' : 'dropdown-panel'} hidden={!open}>
        <ul>
          {item.children.map(child => (
            <li key={child.to}>
              <Link to={child.to} aria-current={pathname === child.to ? 'page' : undefined} onClick={() => onToggle(false)}>
                {!item.simple && <span className="dropdown-icon"><FileText size="1.125rem" aria-hidden="true" /></span>}
                <span>
                  <strong>{child.label}</strong>
                  <small>{child.text}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {item.viewAll && (
          <Link className="dropdown-all" to={item.to} onClick={() => onToggle(false)}>
            {item.viewAll}
            <ArrowRight size="1rem" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  )
}

export default function Header() {
  const location = useLocation()
  const header = useRef(null)
  const menuButton = useRef(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdown, setDropdown] = useState(null)
  const [scrolledDown, setScrolledDown] = useState(false)

  const close = () => { setMenuOpen(false); setDropdown(null) }
  useEffect(close, [location])
  useEffect(() => {
    const closeOutside = event => { if (!header.current.contains(event.target)) close() }
    document.addEventListener('pointerdown', closeOutside)
    return () => document.removeEventListener('pointerdown', closeOutside)
  }, [])
  // Hides the header while reading down the page and shows it again on the way up.
  useEffect(() => {
    let last = window.scrollY
    const update = () => {
      const now = window.scrollY
      if (now > 80 && Math.abs(now - last) < 8) return
      setScrolledDown(now > 80 && now > last)
      last = now
    }
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <header className={scrolledDown && !menuOpen && !dropdown ? 'site-header away' : 'site-header'} ref={header} onKeyDown={event => {
      if (event.key !== 'Escape' || !menuOpen) return
      close()
      menuButton.current.focus()
    }}>
      <div className="container">
        <Link className="brand" to="/">
          <img src={logo} alt={site.name} width="1200" height="199" />
        </Link>
        <button ref={menuButton} type="button" className="menu-button" aria-label="Menu" aria-expanded={menuOpen} aria-controls="site-menu" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size="1.35rem" aria-hidden="true" /> : <Menu size="1.35rem" aria-hidden="true" />}
        </button>
        <nav id="site-menu" className={menuOpen ? 'site-menu open' : 'site-menu'} aria-label="Main">
          {menu.map(item => item.children
            ? <Dropdown key={item.to} item={item} open={dropdown === item.to} onToggle={open => setDropdown(open ? item.to : null)} />
            : <NavLink key={item.to} className="nav-item" to={item.to} end={item.to === '/'}>{item.label}</NavLink>)}
          {/* Small screens show the button here instead of in the bar. */}
          <Link className="nav-item nav-button" to={headerButton.to}>
            {headerButton.label}
            <ArrowRight size="1rem" aria-hidden="true" />
          </Link>
        </nav>
        <div className="header-info">
          <Weather />
          <Clock />
        </div>
        <Link className="button" to={headerButton.to}>{headerButton.label}</Link>
      </div>
    </header>
  )
}
