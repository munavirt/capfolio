import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import FeatureTile from './FeatureTile.jsx'
import SupportPanel from './SupportPanel.jsx'
import { EXPERIENCE_INTRO as I, FEATURES, SUPPORT } from '../data/experience.js'
import { useMedia } from '../hooks/useMedia.js'
import { buildLearningExperience } from '../animations/learningExperience.js'

gsap.registerPlugin(ScrollTrigger)

/** Section 05 — The CapFolio Experience: four icon tiles + one wide support panel. */
export default function LearningExperience() {
  const root = useRef(null)
  const reduced = useMedia('(prefers-reduced-motion: reduce)')

  useLayoutEffect(() => {
    if (reduced) return undefined
    const ctx = gsap.context(() => buildLearningExperience(root.current), root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section className="lx" id="experience" ref={root} aria-labelledby="lx-title">
      <div className="lx__inner">
        <header className="lx__intro">
          <p className="lx__eyebrow">
            <span className="lx__eyebrow-rule" aria-hidden />
            {I.eyebrow}
          </p>
          <h2 className="lx__heading" id="lx-title">
            {I.lead} <span className="lx__accent">{I.accent}</span>
          </h2>
          <p className="lx__desc">{I.description}</p>
        </header>

        <div className="lx__features">
          <ul className="lx__grid">
            {FEATURES.map((f) => (
              <FeatureTile key={f.id} feature={f} />
            ))}
          </ul>
          <SupportPanel feature={SUPPORT} />
        </div>
      </div>
    </section>
  )
}
