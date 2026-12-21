import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import BenefitMarquee from './BenefitMarquee.jsx'
import { SUPPORT_INTRO as I, BENEFITS } from '../data/privileges.js'
import { useBreakpoint, useMedia } from '../hooks/useMedia.js'
import { buildSupport } from '../animations/privileges.js'

gsap.registerPlugin(ScrollTrigger)

/**
 * Section 06 — Continued Learning Support.
 * One typographic statement and one moving strip of the six existing benefits — no cards,
 * no icons, no photograph (the photograph now anchors In-Person Learning just above).
 */
export default function ContinuedSupport() {
  const root = useRef(null)
  const bp = useBreakpoint()
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const mobile = bp === 'mobile'

  useLayoutEffect(() => {
    if (reduced) return undefined
    const ctx = gsap.context(() => buildSupport(root.current, { mobile }), root)
    return () => ctx.revert()
  }, [reduced, mobile])

  return (
    <section className="lp" id="experience" ref={root} aria-labelledby="lp-title">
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
      </div>

      <svg className="lp__orbit" viewBox="0 0 1200 160" aria-hidden focusable="false" preserveAspectRatio="none">
        <path d="M-20 140 C380 168 820 140 1220 12" fill="none" stroke="#dff0c6" strokeWidth="18" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        <path d="M-20 140 C380 168 820 140 1220 12" fill="none" stroke="#2e9a3e" strokeWidth="1.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>

      <BenefitMarquee benefits={BENEFITS} moving={!reduced} />
    </section>
  )
}
