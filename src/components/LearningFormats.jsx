import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MaskLines from './MaskLines.jsx'
import { FORMATS, FORMATS_INTRO as I, FORMATS_NOTE as N } from '../data/formats.js'
import { useMedia } from '../hooks/useMedia.js'
import { buildFormats } from '../animations/formats.js'

gsap.registerPlugin(ScrollTrigger)

function Visual({ format }) {
  if (format.cutout) {
    const c = format.cutout
    return (
      <div className="lf__studio">
        <span className="lf__screen" aria-hidden />
        <svg className="lf__arc" viewBox="0 0 400 400" aria-hidden focusable="false">
          <path d="M20 330 C60 140 220 40 380 70" fill="none" stroke="#B8DE67" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="lf__ground" aria-hidden />
        <picture>
          <source type="image/webp" srcSet={c.webp} />
          <img className="lf__cutout" src={c.png} width={c.width} height={c.height} alt={format.alt} loading="lazy" decoding="async" />
        </picture>
      </div>
    )
  }
  const p = format.photo
  return (
    <img
      className="lf__photo"
      src={p.src}
      srcSet={p.srcSet}
      sizes="(min-width: 900px) 46vw, 100vw"
      width={p.width}
      height={p.height}
      alt={format.alt}
      loading="lazy"
      decoding="async"
    />
  )
}

/** Section 05 — Learning Formats: two equal photographic compositions, online and in person. */
export default function LearningFormats() {
  const root = useRef(null)
  const wide = useMedia('(min-width: 900px)')
  const reduced = useMedia('(prefers-reduced-motion: reduce)')

  useLayoutEffect(() => {
    if (reduced) return undefined
    const ctx = gsap.context(() => buildFormats(root.current, { wide }), root)
    return () => ctx.revert()
  }, [wide, reduced])

  return (
    <section className="lf" id="learning-formats" ref={root} aria-labelledby="lf-title">
      <div className="lf__inner">
        <header className="lf__intro" data-rv-block>
          <div>
            <p className="eyebrow" data-rv="fade">
              <span className="eyebrow__rule" aria-hidden data-rv="rule" />
              {I.eyebrow}
            </p>
            <h2 className="lf__heading" id="lf-title">
              <MaskLines lines={I.lines} accent={I.accent} accentClass="lf__accent" rv />
            </h2>
          </div>
          <p className="lf__desc" data-rv="up">{I.description}</p>
        </header>

        <div className="lf__formats">
          {FORMATS.map((f) => (
            <article className={`lf__format lf__format--${f.id}`} key={f.id} aria-labelledby={`lf-${f.id}`}>
              <figure className="lf__media">
                <span className="lf__outline" aria-hidden />
                <div className="lf__frame">
                  <div className="lf__layer">
                    <Visual format={f} />
                  </div>
                </div>
              </figure>
              <div className="lf__text" data-rv-block data-rv-start="top 90%">
                <p className="lf__num" data-rv="fade">{f.number}</p>
                <h3 className="lf__title" id={`lf-${f.id}`} data-rv="up">{f.title}</h3>
                <p className="lf__fdesc" data-rv="up">{f.description}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="lf__note" data-rv-block data-rv-start="top 94%">
          <span data-rv="fade">{N.lead}</span>
          {N.programmes.map((p) => (
            <a href="#programmes" className="lf__chip" key={p} data-rv="up">{p}</a>
          ))}
        </p>
      </div>
    </section>
  )
}
