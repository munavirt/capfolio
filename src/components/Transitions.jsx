import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useMedia } from '../hooks/useMedia.js'
import { buildTransitionA, buildTransitionB } from '../animations/transitions.js'

gsap.registerPlugin(ScrollTrigger)

/**
 * Section-to-section transitions after Hero → Philosophy.
 * Rendered after every section so its ScrollTriggers are created after the hero pin
 * (correct start positions) and torn down with one scoped gsap context.
 */
export default function Transitions() {
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  // same breakpoint as the Hero → Philosophy pin (Experience.jsx)
  const desktop = useMedia('(min-width: 1024px)')
  // same breakpoint as the three-column progression path it continues (Programmes.jsx);
  // below it, the vertical progression steps carry the hand-off instead
  const path = useMedia('(min-width: 1000px)')

  useLayoutEffect(() => {
    if (reduced) return undefined
    const cleanups = []
    const ctx = gsap.context(() => {
      cleanups.push(buildTransitionA({ pinned: desktop }))
      if (path) cleanups.push(buildTransitionB())
    })
    const t = setTimeout(() => ScrollTrigger.refresh(), 600)
    return () => {
      clearTimeout(t)
      cleanups.forEach((c) => c())
      ctx.revert()
    }
  }, [reduced, desktop, path])

  return null
}

export function BridgeB() {
  const reduced = useMedia('(prefers-reduced-motion: reduce)')
  const path = useMedia('(min-width: 1000px)')
  if (reduced || !path) return null
  return (
    <svg className="bridgeB" aria-hidden focusable="false">
      <path className="bridgeB__r" fill="none" stroke="#dff0c6" strokeOpacity=".85" strokeWidth="16" strokeLinecap="round" />
      <path className="bridgeB__l" fill="none" stroke="#2e9a3e" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}
