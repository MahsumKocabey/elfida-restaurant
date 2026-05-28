import { useState } from 'react'
import './Navbar.css'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Hours', href: '#hours' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ scrolled }) {
  const [open, setOpen] = useState(false)

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a href="#hero" className="navbar__brand">
          <span className="navbar__name">Elfida</span>
          <span className="navbar__sub">Turkish Restaurant</span>
        </a>

        <ul className={`navbar__links${open ? ' navbar__links--open' : ''}`}>
          {navLinks.map(({ label, href }) => (
            <li key={label}>
              <a href={href} onClick={() => setOpen(false)}>
                {label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="https://www.instagram.com/elfida_restaurant?igsh=MWx5cm5kNnVlcW45Yg%3D%3D"
              target="_blank"
              rel="noopener noreferrer"
              className="navbar__instagram"
              aria-label="Instagram"
              onClick={() => setOpen(false)}
            >
              <InstagramIcon />
            </a>
          </li>
        </ul>

        <button
          className={`navbar__burger${open ? ' navbar__burger--open' : ''}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  )
}

function InstagramIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="1.8" fill="none"/>
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.8" fill="none"/>
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>
    </svg>
  )
}
