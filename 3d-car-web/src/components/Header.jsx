import { useCallback, useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { ArrowUpRight, BrandMark, CloseIcon, DiamondIcon } from './Icons'

const NAV_LINKS = [
  { to: '/', label: 'Home', index: '01', end: true },
  { to: '/about', label: 'About', index: '02', end: true },
  { to: '/specifications', label: 'Specs', index: '03', end: true },
  { to: '/gallery', label: 'Gallery', index: '04', end: true },
  { to: '/contact', label: 'Contact', index: '05', end: true },
]

export default function Header() {
  const { pathname } = useLocation()
  const { openReserve } = useApp()
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState('dark')
  const [menuOpen, setMenuOpen] = useState(false)

  const resolveTheme = useCallback(() => {
    const probe = 38
    const sections = document.querySelectorAll('[data-nav-theme]')
    let current = 'dark'
    sections.forEach((section) => {
      const rect = section.getBoundingClientRect()
      if (rect.top <= probe && rect.bottom > probe) {
        current = section.dataset.navTheme || 'dark'
      }
    })
    setTheme((previous) => (previous === current ? previous : current))
  }, [])

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        setScrolled(window.scrollY > 24)
        resolveTheme()
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [resolveTheme])

  useEffect(() => {
    setMenuOpen(false)
    setTheme('dark')
    setScrolled(window.scrollY > 24)
    const raf = window.requestAnimationFrame(resolveTheme)
    const timer = window.setTimeout(resolveTheme, 320)
    return () => {
      window.cancelAnimationFrame(raf)
      window.clearTimeout(timer)
    }
  }, [pathname, resolveTheme])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const headerTheme = menuOpen ? 'dark' : theme
  const handleReserve = () => {
    setMenuOpen(false)
    openReserve()
  }

  return (
    <>
      <header
        className={`site-header theme-${headerTheme} ${scrolled ? 'is-scrolled' : ''} ${
          menuOpen ? 'is-menu-open' : ''
        }`}
      >
        <div className="container site-header__inner">
          <Link to="/" className="brand" aria-label="AURELIS — home">
            <BrandMark size={22} className="brand__mark" />
            <span className="brand__word">AURELIS</span>
            <span className="brand__model">GT</span>
          </Link>

          <nav className="primary-nav" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) => `primary-nav__link ${isActive ? 'is-active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <span className="header-status">
              <i aria-hidden="true" />
              2026 allocation open
            </span>
            <button type="button" className="btn btn--accent btn--sm header-reserve" onClick={handleReserve}>
              Reserve
              <ArrowUpRight size={16} />
            </button>
            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <CloseIcon size={22} /> : <span className="menu-toggle__bars"><i /><i /></span>}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu__inner container">
          <p className="eyebrow eyebrow--dark">
            <DiamondIcon size={14} />
            Menu
          </p>
          <nav className="mobile-menu__nav" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                tabIndex={menuOpen ? 0 : -1}
                className={({ isActive }) => `mobile-menu__link ${isActive ? 'is-active' : ''}`}
              >
                <span className="mobile-menu__index">{link.index}</span>
                <span>{link.label}</span>
                <ArrowUpRight size={28} />
              </NavLink>
            ))}
          </nav>
          <div className="mobile-menu__footer">
            <p>The all-electric grand tourer. Hand-built in Stuttgart, made for the long way round.</p>
            <button
              type="button"
              className="btn btn--accent"
              tabIndex={menuOpen ? 0 : -1}
              onClick={handleReserve}
            >
              Reserve your GT
              <ArrowUpRight size={18} />
            </button>
            <a href="mailto:concierge@aurelis.gt" className="mobile-menu__mail" tabIndex={menuOpen ? 0 : -1}>
              concierge@aurelis.gt
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
