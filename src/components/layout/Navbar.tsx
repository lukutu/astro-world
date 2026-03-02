import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen((open) => !open)
  const closeMenu = () => setIsOpen(false)

  return (
    <header className="aw-navbar">
      <div className="aw-container aw-navbar-inner">
        <Link to="/" className="aw-navbar-brand" onClick={closeMenu}>
          <span className="aw-navbar-logo-circle" aria-hidden="true" />
          <span className="aw-navbar-title">
            Astro <span className="aw-navbar-title-accent">World</span>
          </span>
        </Link>

        <button
          type="button"
          className="aw-navbar-toggle"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isOpen}
          onClick={toggleMenu}
        >
          <span />
          <span />
        </button>

        <nav className={`aw-navbar-nav ${isOpen ? 'is-open' : ''}`}>
          <NavLink
            to="/"
            onClick={closeMenu}
            className={({ isActive }) =>
              `aw-navbar-link ${isActive ? 'is-active' : ''}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/activities"
            onClick={closeMenu}
            className={({ isActive }) =>
              `aw-navbar-link ${isActive ? 'is-active' : ''}`
            }
          >
            Activities
          </NavLink>
          <NavLink
            to="/about"
            onClick={closeMenu}
            className={({ isActive }) =>
              `aw-navbar-link ${isActive ? 'is-active' : ''}`
            }
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            onClick={closeMenu}
            className={({ isActive }) =>
              `aw-navbar-link ${isActive ? 'is-active' : ''}`
            }
          >
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

