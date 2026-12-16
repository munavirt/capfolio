import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { Pause, Play } from 'lucide-react'
import { buildMarqueeLoop } from '../animations/privileges.js'

function Items({ benefits }) {
  return benefits.map((b) => (
    <li className="lpm__item" key={b}>
      <span className="lpm__text">{b}</span>
      <span className="lpm__dot" aria-hidden />
    </li>
  ))
}

/**
 * One continuous typographic strip of the six benefits.
 * moving: a seamless GSAP loop (the second copy is aria-hidden, so the list is read once);
 * otherwise a calm, static wrapping list (mobile and reduced motion).
 */
export default function BenefitMarquee({ benefits, moving }) {
  const root = useRef(null)
  const loop = useRef(null)
  const [paused, setPaused] = useState(false)

  useLayoutEffect(() => {
    if (!moving) return undefined
    const ctx = gsap.context(() => {
      loop.current = buildMarqueeLoop(root.current)
    }, root)
    return () => {
      loop.current?.kill()
      loop.current = null
      ctx.revert()
    }
  }, [moving])

  const toggle = () => {
    const next = !paused
    setPaused(next)
    loop.current?.setPaused(next)
  }

  return (
    <div className="lpm" ref={root} data-moving={moving ? 'true' : 'false'}>
      <span className="lpm__rule lpm__rule--top" aria-hidden />
      <div className="lpm__viewport">
        <div className="lpm__track">
          <ul className="lpm__set" aria-label="Lifetime privileges">
            <Items benefits={benefits} />
          </ul>
          {moving && (
            <ul className="lpm__set" aria-hidden="true">
              <Items benefits={benefits} />
            </ul>
          )}
        </div>
      </div>
      <span className="lpm__rule lpm__rule--bottom" aria-hidden />
      {moving && (
        <button
          type="button"
          className="lpm__toggle"
          onClick={toggle}
          aria-pressed={paused}
          aria-label={paused ? 'Play the moving list of privileges' : 'Pause the moving list of privileges'}
        >
          {paused ? <Play size={13} strokeWidth={2} aria-hidden /> : <Pause size={13} strokeWidth={2} aria-hidden />}
        </button>
      )}
    </div>
  )
}
