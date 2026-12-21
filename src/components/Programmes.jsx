import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ProgrammeCard from './ProgrammeCard.jsx'
import ProgressionPath from './ProgressionPath.jsx'
import { PROGRAMMES, PROGRAMMES_INTRO as I } from '../data/programmes.js'
import { useMedia } from '../hooks/useMedia.js'
import { buildProgrammes } from '../animations/programmes.js'

gsap.registerPlugin(ScrollTrigger)

function Line({ children }) {
  return (
    <span className="mask">
      <span className="mask__in">{children}</span>
    </span>
  )
}

export default function Programmes() {
  const root = useRef(null)
  const wide = useMedia('(min-width: 1000px)')
  const reduced = useMedia('(prefers-reduced-motion: reduce)')

  useLayoutEffect(() => {
    if (reduced) return undefined
    const ctx = gsap.context(() => {
      buildProgrammes(root.current, { withPath: wide })
    }, root)
    const t = setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => {
      clearTimeout(t)
      ctx.revert()
    }
  }, [wide, reduced])

  return (
    <section className="prog" id="programmes" ref={root} aria-labelledby="prog-title">
      {!reduced && (
        <svg className="bridgeA" aria-hidden focusable="false">
          <path className="bridgeA__r" fill="none" stroke="#dff0c6" strokeOpacity=".85" strokeWidth="38" strokeLinecap="round" />
          <path className="bridgeA__l" fill="none" stroke="#2e9a3e" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      )}
      <div className="prog__lead" aria-hidden />
      <div className="prog__intro">
        <p className="prog__eyebrow">
          <span className="prog__rule prog__rule--l" />
          <span className="prog__eyebrow-text">{I.eyebrow}</span>
          <span className="prog__rule prog__rule--r" />
        </p>
        <h2 className="prog__title" id="prog-title">
          <Line>{I.before}</Line>
          <Line>
            {I.line2}
            <span className="prog__accent">
              {I.accent}
              <svg className="prog__swoosh" viewBox="0 0 300 14" aria-hidden preserveAspectRatio="none">
                <path d="M2 10 C70 2 170 2 298 6" fill="none" stroke="#7cc24a" strokeWidth="3.5" strokeLinecap="round" />
              </svg>
            </span>
          </Line>
        </h2>
        <p className="prog__desc">{I.description}</p>
        <p className="prog__avail">
          <span className="prog__avail-dot" aria-hidden />
          {I.availability}
        </p>
      </div>

      <div className="prog__row">
        <div className="prog__cards">
          {PROGRAMMES.map((p, i) => (
            <ProgrammeCard key={p.id} programme={p} index={i} last={i === PROGRAMMES.length - 1} />
          ))}
        </div>
        {wide && <ProgressionPath />}
      </div>
    </section>
  )
}
