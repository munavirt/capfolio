import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Hero from './Hero.jsx'
import Philosophy from './Philosophy.jsx'
import { useBreakpoint, useMedia } from '../hooks/useMedia.js'
import { buildIntro } from '../animations/intro.js'
import { buildPinned, buildFluid } from '../animations/scroll.js'

gsap.registerPlugin(ScrollTrigger)

export default function Experience() {
  const root = useRef(null)
  const heroBox = useRef(null)
  const bp = useBreakpoint()
  const reduced = useMedia('(prefers-reduced-motion: reduce)')

  const desktop = bp === 'desktop'
  const layout = bp === 'mobile' ? 'stack' : 'wide'
  const pinned = desktop && !reduced
  const mode = pinned ? 'pinned' : 'flow'

  useLayoutEffect(() => {
    if (reduced) return undefined
    const ctx = gsap.context(() => {
      buildIntro(root.current)
      if (pinned) buildPinned(root.current, heroBox.current)
      else buildFluid(root.current)
    }, root)

    let cancelled = false
    document.fonts?.ready.then(() => !cancelled && ScrollTrigger.refresh())

    return () => {
      cancelled = true
      ctx.revert()
    }
  }, [pinned, desktop, reduced, layout])

  return (
    <div className="stage" ref={root} data-mode={mode} data-bp={bp}>
      <div className="stage__box stage__box--hero" ref={heroBox}>
        <Hero layout={layout} />
      </div>
      <div className="stage__box stage__box--philo">
        <Philosophy layout={desktop ? 'stage' : bp === 'tablet' ? 'wide' : 'tall'} bridge={pinned} />
      </div>
    </div>
  )
}
