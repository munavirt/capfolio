import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { TESTIMONIALS, TESTIMONIALS_INTRO as I } from '../data/testimonials.js'
import { useMedia } from '../hooks/useMedia.js'
import { buildReveal } from '../animations/reveal.js'
import MaskLines from './MaskLines.jsx'

gsap.registerPlugin(ScrollTrigger)

/**
 * Student Voices — renders ONLY when genuine, consented testimonials exist in
 * data/testimonials.js. One large featured quote, the others in a row beneath it.
 * With none, the section is not rendered at all (no placeholder or invented quotes).
 */
export default function Testimonials() {
  const root = useRef(null)
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const has = TESTIMONIALS.length > 0

  useLayoutEffect(() => {
    if (reduced || !has) return undefined
    const ctx = gsap.context(() => buildReveal(root.current), root)
    return () => ctx.revert()
  }, [reduced, has])

  if (!has) return null

  return (
    <section className="tm" id="testimonials" ref={root} aria-labelledby="tm-title">
      <div className="tm__inner">
        <header className="tm__intro" data-rv-block>
          <p className="eyebrow" data-rv="fade">
            <span className="eyebrow__rule" aria-hidden data-rv="rule" />
            {I.eyebrow}
          </p>
          <h2 className="tm__heading" id="tm-title">
            <MaskLines lines={I.lines} accent={I.accent} accentClass="tm__accent" rv />
          </h2>
          <p className="tm__desc" data-rv="up">{I.description}</p>
        </header>

        <Voices items={TESTIMONIALS} />
      </div>
    </section>
  )
}

function Voices({ items }) {
  const [active, setActive] = useState(0)
  const featured = items[active]
  return (
    <div className="tm__voices" data-rv-block>
      <figure className="tm__featured" aria-live="polite" data-rv="up">
        <blockquote className="tm__quote">
          <p>“{featured.quote}”</p>
        </blockquote>
        <figcaption className="tm__cite">
          {featured.photo && (
            <img className="tm__avatar" src={featured.photo.src} width={featured.photo.width} height={featured.photo.height} alt="" loading="lazy" decoding="async" />
          )}
          <span className="tm__name">{featured.name}</span>
          {featured.detail && <span className="tm__detail">{featured.detail}</span>}
        </figcaption>
      </figure>
      {items.length > 1 && (
        <ul className="tm__row" aria-label="More student voices">
          {items.map((t, i) => (
            <li key={t.id}>
              <button
                type="button"
                className={`tm__chip ${i === active ? 'is-active' : ''}`}
                aria-pressed={i === active}
                onClick={() => setActive(i)}
              >
                <span className="tm__chip-quote">“{t.quote}”</span>
                <span className="tm__chip-name">{t.name}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
