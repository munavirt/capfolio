import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import BenefitMarquee from './BenefitMarquee.jsx'
import { PRIVILEGES_INTRO as I, PRIVILEGES_PHOTO as P, BENEFITS } from '../data/privileges.js'
import { useBreakpoint, useMedia } from '../hooks/useMedia.js'
import { buildPrivileges } from '../animations/privileges.js'

gsap.registerPlugin(ScrollTrigger)

/** Section 06 — Lifetime Privileges: one statement, one photograph, one strip of six benefits. */
export default function LifetimePrivileges() {
  const root = useRef(null)
  const bp = useBreakpoint()
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const mobile = bp === 'mobile'

  useLayoutEffect(() => {
    if (reduced) return undefined
    const ctx = gsap.context(() => buildPrivileges(root.current, { mobile }), root)
    return () => ctx.revert()
  }, [reduced, mobile])

  return (
    <section className="lp" id="privileges" ref={root} aria-labelledby="lp-title">
      <div className="lp__inner">
        <header className="lp__intro">
          <p className="lp__eyebrow">
            <span className="lp__eyebrow-rule" aria-hidden />
            <span className="lp__eyebrow-text">{I.eyebrow}</span>
          </p>
          <h2 className="lp__heading" id="lp-title">
            {I.lines.map((line, i) => (
              <span className={`lp__line lp__line--${i + 1}`} key={line}>
                <span className="lp__line-in">{line}</span>
                {i === 0 && ' '}
              </span>
            ))}
          </h2>
          <p className="lp__sentence">{I.sentence}</p>
        </header>

        <figure className="lp__media">
          <div className="lp__frame">
            <div className="lp__layer">
              <img
                className="lp__img"
                src={P.src}
                srcSet={P.srcSet}
                sizes="(min-width: 640px) 92vw, 100vw"
                width={P.width}
                height={P.height}
                alt={P.alt}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <span className="lp__media-mark" aria-hidden />
        </figure>
      </div>

      <BenefitMarquee benefits={BENEFITS} moving={!mobile && !reduced} />
    </section>
  )
}
