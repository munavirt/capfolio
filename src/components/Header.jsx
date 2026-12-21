import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import Logo from './Logo.jsx'
import { CONSULTATION_LINK, NAV } from '../data/site.js'
import { useSectionNav } from '../hooks/useSectionNav.js'

const SECTIONS = NAV.map((n) => n.href.slice(1))

export default function Header() {
  const [open, setOpen] = useState(false)
  const current = useSectionNav(SECTIONS)
  const toggleRef = useRef(null)

  // close the mobile menu on Escape and when the viewport grows past the breakpoint
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    // a tap anywhere outside the header closes the menu
    const onDown = (e) => !e.target.closest?.('[data-header]') && setOpen(false)
    const mq = window.matchMedia('(min-width: 1024px)')
    const onMq = () => mq.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    mq.addEventListener('change', onMq)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
      mq.removeEventListener('change', onMq)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className="header" data-header>
      <a className="header__brand" href="#top" onClick={close}>
        <Logo className="header__logo" />
        <span className="visually-hidden"> — back to top</span>
      </a>

      {/* before the menu in the DOM, so Tab moves from the toggle into the open menu */}
      <button
        ref={toggleRef}
        type="button"
        className="header__toggle"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="primary-nav"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      <nav className={`header__nav ${open ? 'is-open' : ''}`} id="primary-nav" aria-label="Primary">
        <ul>
          {NAV.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                data-label={l.label}
                onClick={close}
                className={current === l.href.slice(1) ? 'is-current' : undefined}
                aria-current={current === l.href.slice(1) ? 'location' : undefined}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="btn" href={CONSULTATION_LINK} target="_blank" rel="noopener noreferrer" onClick={close}>
          Free Consultation <ArrowUpRight size={14} strokeWidth={2} aria-hidden />
          <span className="visually-hidden"> (opens WhatsApp)</span>
        </a>
      </nav>
    </header>
  )
}
