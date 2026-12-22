import { ArrowUp } from 'lucide-react'
import Logo from './Logo.jsx'
import { CONTACT, DISCLAIMER, SOCIAL } from '../data/site.js'

// Structured data built from the same central config as the visible contact details.
const LD = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'CapFolio Trading Academy',
  description: 'Trading education through online and in-person programmes.',
  telephone: CONTACT.phoneE164,
  email: CONTACT.email,
  address: {
    '@type': 'PostalAddress',
    addressLocality: CONTACT.locality,
    addressRegion: CONTACT.region,
    addressCountry: 'IN',
  },
  areaServed: CONTACT.region,
  ...(SOCIAL.length ? { sameAs: SOCIAL.map((s) => s.href) } : {}),
}

// Evaluated when the page loads, so the copyright year is always current.
const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="ft">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(LD) }} />
      <div className="ft__inner">
        <Logo className="ft__logo" />
        <div className="ft__base">
          <p className="ft__disclaimer">{DISCLAIMER}</p>
          <div className="ft__legal">
            <div className="ft__credits">
              <p>© {YEAR} CapFolio. All rights reserved.</p>
              <p>Designed &amp; Developed by <span className="ft__maker"><a href="https://www.promocraft.in/">PromoCraft </a></span></p>
            </div>
            <a className="ft__top" href="#top">
              Back to top <ArrowUp size={15} strokeWidth={1.8} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
