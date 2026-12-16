import { useEffect, useLayoutEffect, useRef } from 'react'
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
  const pinRef = useRef(null)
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
      if (pinned) pinRef.current = buildPinned(root.current, heroBox.current)
      else buildFluid(root.current)
    }, root)

    let cancelled = false
    document.fonts?.ready.then(() => !cancelled && ScrollTrigger.refresh())

    return () => {
      cancelled = true
      pinRef.current = null
      ctx.revert()
    }
  }, [pinned, desktop, reduced, layout])

  // Scroll cue + in-page anchors (the pin means native hash jumps can't reach the philosophy)
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href').slice(1)
      const toPhilosophy = id === 'philosophy' || id === 'about' || id === 'programmes'
      if (id === 'top') {
        e.preventDefault()
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
      } else if (toPhilosophy) {
        e.preventDefault()
        const behavior = reduced ? 'auto' : 'smooth'
        if (pinRef.current) window.scrollTo({ top: pinRef.current.end, behavior })
        else document.getElementById('philosophy')?.scrollIntoView({ behavior, block: 'start' })
      } else {
        // sections that arrive later in the build — keep the page where it is
        e.preventDefault()
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [reduced])

  return (
    <main className="stage" ref={root} data-mode={mode} data-bp={bp}>
      <div className="stage__box stage__box--hero" ref={heroBox}>
        <Hero layout={layout} />
      </div>
      <div className="stage__box stage__box--philo">
        <Philosophy layout={desktop ? 'stage' : bp === 'tablet' ? 'wide' : 'tall'} bridge={pinned} />
      </div>
    </main>
  )
}
