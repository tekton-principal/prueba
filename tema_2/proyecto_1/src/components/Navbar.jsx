import { useEffect, useState } from 'react'
import Button from './ui/Button.jsx'
import { nav, BOOKING_URL } from '../data/content.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${open ? 'navbar--open' : ''}`}>
      <div className="container navbar__inner">
        <a href="#" className="logo" aria-label="Automatiza360">
          <span className="logo__mark">A</span>
          Automatiza<span className="logo__accent">360</span>
        </a>

        <nav className="navbar__links" aria-label="Principal">
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar__cta">
          <Button href={BOOKING_URL} size="md">Reserva una llamada</Button>
        </div>

        <button
          className="navbar__toggle"
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span />
        </button>
      </div>
    </header>
  )
}
