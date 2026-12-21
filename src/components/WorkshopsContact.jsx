import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { NO_DATES, SESSIONS, UPCOMING, WORKSHOPS_INTRO as I } from '../data/workshops.js'
import {
  CONSULTATION_LINK, CONTACT, ENQUIRIES, LOCATION_FULL, PHONE_LINK, emailLink, whatsappLink,
} from '../data/site.js'
import { useMedia } from '../hooks/useMedia.js'
import { buildReveal } from '../animations/reveal.js'
import MaskLines from './MaskLines.jsx'

gsap.registerPlugin(ScrollTrigger)

const ext = { target: '_blank', rel: 'noopener noreferrer' }

/** Allow a line break after `ch` only (keeps an email address readable on narrow screens). */
const breakAt = (s, ch) => {
  const i = s.indexOf(ch)
  return i < 0 ? s : <>{s.slice(0, i + 1)}<wbr />{s.slice(i + 1)}</>
}

const CHANNELS = [
  { id: 'whatsapp', label: 'WhatsApp', value: CONTACT.phoneDisplay, href: CONSULTATION_LINK, Icon: MessageCircle, external: true, note: 'opens WhatsApp' },
  { id: 'phone', label: 'Phone', value: CONTACT.phoneDisplay, href: PHONE_LINK, Icon: Phone },
  { id: 'email', label: 'Email', value: breakAt(CONTACT.email, '@'), href: emailLink('Enquiry from the CapFolio website'), Icon: Mail },
  { id: 'location', label: 'Location', value: LOCATION_FULL, href: null, Icon: MapPin },
]

/** Section 07 — Workshops & Contact: the page's single conversion area. */
export default function WorkshopsContact() {
  const root = useRef(null)
  const reduced = useMedia('(prefers-reduced-motion: reduce)')

  useLayoutEffect(() => {
    if (reduced) return undefined
    const ctx = gsap.context(() => buildReveal(root.current), root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section className="ws" id="workshops" ref={root} aria-labelledby="ws-title">
      <div className="ws__inner">
        <header className="ws__intro" data-rv-block>
          <div>
            <p className="eyebrow" data-rv="fade">
              <span className="eyebrow__rule" aria-hidden data-rv="rule" />
              {I.eyebrow}
            </p>
            <h2 className="ws__heading" id="ws-title">
              <MaskLines lines={I.lines} accent={I.accent} accentClass="ws__accent" rv />
            </h2>
          </div>
          <p className="ws__desc" data-rv="up">{I.description}</p>
        </header>

        <div className="ws__sessions" data-rv-block>
          <ul className="ws__kinds" aria-label="Workshop formats">
            {SESSIONS.map((s) => (
              <li className="ws__kindrow" key={s.id}>
                <span className="ws__format-rule" aria-hidden data-rv="rule" />
                <span className="ws__kind" data-rv="fade">{s.kind}</span>
                <span className="ws__kind-title" data-rv="up">{s.title}</span>
              </li>
            ))}
          </ul>
          <div className="ws__dates">
            {UPCOMING.length > 0 ? (
              <ul className="ws__upcoming" aria-label="Upcoming sessions">
                {UPCOMING.map((u) => (
                  <li key={u.id} data-rv="up">
                    <time dateTime={u.date}>{u.label}</time>
                    <span className="ws__upcoming-title">{u.title}</span>
                    <span className="ws__upcoming-kind">{u.format === 'online' ? 'Online' : 'In person'}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="ws__soon" data-rv="up">
                <span className="ws__pulse" aria-hidden />
                {NO_DATES}
              </p>
            )}
          </div>
        </div>

        <div className="ct" id="contact" data-rv-block>
          <svg className="ct__orbit" viewBox="0 0 600 600" aria-hidden focusable="false" data-rv="draw">
            <circle cx="300" cy="300" r="290" fill="none" stroke="#B8DE67" strokeWidth="1.5" />
            <circle cx="300" cy="300" r="200" fill="none" stroke="#D9E8DC" strokeWidth="1.5" />
          </svg>

          <div className="ct__lead">
            <p className="ct__label ct__label--lead" data-rv="fade">Enquire on WhatsApp</p>
            <ul className="ct__actions" aria-label="Enquiries">
              {ENQUIRIES.map((e) => (
                <li key={e.id} data-rv="up">
                  <a className={`ct__action ${e.id === 'talk' ? 'ct__action--primary' : ''}`} href={whatsappLink(e.message)} {...ext}>
                    <span className="ct__action-text">
                      {e.label}
                      <span className="visually-hidden"> (opens WhatsApp)</span>
                    </span>
                    <span className="link-cta__btn" aria-hidden><ArrowRight size={16} strokeWidth={1.8} /></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <ul className="ct__list" aria-label="Contact details">
            {CHANNELS.map(({ id, label, value, href, Icon, external, note }) => {
              const body = (
                <>
                  <span className="ct__icon" aria-hidden><Icon size={18} strokeWidth={1.6} /></span>
                  <span className="ct__label">{label}</span>
                  <span className="ct__value">{value}</span>
                  {href && <span className="ct__arrow" aria-hidden><ArrowUpRight size={18} strokeWidth={1.6} /></span>}
                  {note && <span className="visually-hidden"> ({note})</span>}
                </>
              )
              return (
                <li className="ct__item" key={id} data-rv="up">
                  {href ? (
                    <a className="ct__row" href={href} {...(external ? ext : {})}>{body}</a>
                  ) : (
                    <div className="ct__row">{body}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
