import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const LINKS = ['Programmes', 'Curriculum', 'Experience', 'Workshops', 'About', 'Contact']

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header" data-header>
      <a className="header__brand" href="#top" aria-label="CapFolio — home">
        <span className="header__logo">CapFolio.</span>
        <span className="header__sub">FinSchool &amp; Trading Academy</span>
      </a>

      <nav className={`header__nav ${open ? 'is-open' : ''}`} aria-label="Primary">
        <ul>
          {LINKS.map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}>
                {l}
              </a>
            </li>
          ))}
        </ul>
        <a className="btn" href="#consultation" onClick={() => setOpen(false)}>
          Free Consultation <ArrowUpRight size={14} strokeWidth={2} aria-hidden />
        </a>
      </nav>

      <button
        className="header__toggle"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
    </header>
  )
}
