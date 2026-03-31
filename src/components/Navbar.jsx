import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { navigationLinks } from '../data/siteData'
import logo from '../assets/logo-belgrano.svg'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="topbar">
      <div className="container topbar__inner">
        <Link className="brand" to="/" onClick={closeMenu}>
          <img src={logo} alt="Logo Academia de Futbol Belgrano" />
          <span>
            <strong>Academia Belgrano</strong>
            <small>General Belgrano</small>
          </span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          aria-label="Abrir menu principal"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav
          id="primary-navigation"
          className={`nav ${isOpen ? 'nav--open' : ''}`}
          aria-label="Principal"
        >
          {navigationLinks.map((link) => (
            <NavLink
              key={link.to}
              className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`}
              to={link.to}
              onClick={closeMenu}
            >
              {link.label}
            </NavLink>
          ))}
          <Link className="button button--primary nav__cta" to="/sumate" onClick={closeMenu}>
            Inscribite ahora
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
