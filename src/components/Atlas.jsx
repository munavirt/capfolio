import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import AtlasSubject from './AtlasSubject.jsx'
import AtlasFrame from './AtlasFrame.jsx'
import { ATLAS_INTRO as I, SUBJECTS } from '../data/atlas.js'
import { useMedia } from '../hooks/useMedia.js'
import { buildAtlas } from '../animations/atlas.js'

gsap.registerPlugin(ScrollTrigger)

export default function Atlas() {
  const root = useRef(null)
  const wide = useMedia('(min-width: 900px)')
  const reduced = useMedia('(prefers-reduced-motion: reduce)')

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (reduced && !wide) return
      buildAtlas(root.current, SUBJECTS, { wide, reduced })
    }, root)
    const t = setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => {
      clearTimeout(t)
      ctx.revert()
    }
  }, [wide, reduced])

  return (
    <section className="atl" id="curriculum" ref={root} aria-labelledby="atl-title">
      <div className="atl__intro">
        <div className="atl__intro-main">
          <p className="atl__eyebrow">
            <span className="atl__eyebrow-rule" aria-hidden />
            {I.eyebrow}
          </p>
          <h2 className="atl__heading" id="atl-title">
            {I.lines.map((l) => (
              <span className="mask atl__title-line" key={l}>
                <span className="mask__in">{l}</span>
              </span>
            ))}
            <span className="mask atl__title-line">
              <span className="mask__in atl__accent">{I.accent}</span>
            </span>
          </h2>
        </div>
        <p className="atl__intro-desc">{I.description}</p>
      </div>

      <div className="atl__body">
        <ol className="atl__list">
          {SUBJECTS.map((s, i) => (
            <AtlasSubject key={s.id} subject={s} index={i} inline={!wide} active={i === 0} />
          ))}
        </ol>
        {wide && (
          <div className="atl__visual">
            <AtlasFrame subjects={SUBJECTS} />
          </div>
        )}
      </div>
    </section>
  )
}
