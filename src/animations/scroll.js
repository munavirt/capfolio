import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { addAssembly, addCopyReveal, hidePhiloCopy } from './philosophy.js'

/** ScrollTrigger id of the Hero → Philosophy pin (read by hooks/useSectionNav.js). */
export const HERO_PIN = 'hero-pin'

/**
 * Desktop: ONE pinned, scrubbed timeline (Hero → Our Philosophy).
 * A  the wordmark lifts and recedes, learners and the lamp move at their own speeds;
 * B  the hero's market curve retracts into its first point and the orbital path grows out of
 *    that same point, sweeping round to where the philosophy cards will sit;
 * C  Prepare, Manage, Analyse assemble (king, checklist, candlesticks build);
 * D  the copy resolves; E  a short settle before the pin releases.
 */
export function buildPinned(root, heroBox) {
  const q = (s) => root.querySelectorAll(s)
  const U = () => heroBox.offsetWidth / 1680
  const vh = () => window.innerHeight

  hidePhiloCopy(root)

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      id: HERO_PIN,
      trigger: root,
      start: 'top top',
      end: () => '+=' + Math.round(vh() * 1.9),
      scrub: 0.8,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      // this pin can be rebuilt (breakpoint change) after later sections created their
      // triggers: refresh it first so every start below it includes the pin spacer
      refreshPriority: 1,
    },
  })

  // A — hero lifts away; layers move at different speeds
  tl.to(q('.hero__top'), { y: () => -80 * U(), autoAlpha: 0, duration: 2.4 }, 0)
    .to(q('.hero__cue'), { y: () => -30 * U(), autoAlpha: 0, duration: 1.3 }, 0)
    .to(q('.hero__art'), { y: () => -190 * U(), scale: 0.86, transformOrigin: '50% 58%', duration: 5.4, ease: 'power1.inOut' }, 0)
    .to(q('.hero__lamp'), { y: () => -60 * U(), duration: 6 }, 0)
    .to(q('.hero__cone'), { autoAlpha: 0, duration: 3 }, 0.3)
    .to(q('.hero__shade, .hero__cord'), { autoAlpha: 0, duration: 2.2 }, 1.2)

  q('.fig').forEach((el) => {
    const d = parseFloat(el.dataset.depth || '1')
    tl.to(el, { y: () => -(0.4 + d * 0.5) * 120 * U(), duration: 5.4, ease: 'power1.inOut' }, 0)
    tl.to(el, { autoAlpha: 0, duration: 1.6, ease: 'power1.in' }, 1.5 + d * 0.35)
  })
  tl.to(q('.wm'), { autoAlpha: 0, duration: 2.0 }, 1.5)

  // B — the market curve (slower than the art, for depth) pulls back into its first point…
  const trendLine = root.querySelector('.trend__line')
  if (trendLine) {
    const len = trendLine.getTotalLength()
    // cancel the art's lift + scale at the curve's first point (944, 19 in art units), so the
    // curve stays anchored to the exact spot the orbit grows from
    tl.to(q('.trend'), { x: () => 39 * U(), y: () => 157.7 * U(), duration: 5.4, ease: 'power1.inOut' }, 0)
      .to(q('.trend__head, .trend__bars'), { autoAlpha: 0, duration: 0.6 }, 0)
      .fromTo(trendLine, { strokeDashoffset: 0 }, { strokeDashoffset: len, duration: 1.4, ease: 'power1.in', immediateRender: false }, 0.05)
      .to(q('.trend'), { autoAlpha: 0, duration: 0.3 }, 1.4)
  }

  // … and the orbit grows from that point (C runs alongside it)
  addAssembly(tl, root, { t0: 0.35, span: 7.2, at: { prepare: 2.6, manage: 3.3, analyse: 4.0 } })

  // D — copy resolves once the wordmark has gone
  addCopyReveal(tl, root, 4.8)
  tl.to({}, { duration: 1.1 }, 8.4) // E — settle before release

  return tl.scrollTrigger
}

/**
 * Tablet / mobile: no pin (natural touch scrolling), but the same story as the desktop pin,
 * scrubbed by the hero's own exit:
 * A  copy lifts and fades first; the wordmark recedes; learners drift up at their own depth
 *    and leave in depth order;
 * B  the market curve retracts into its first point (top-right of the art) — the
 *    philosophy orbit then grows from the top-right of its artwork just below;
 * C  the artwork assembles with its own scroll; D the copy resolves when reached.
 * Every tween is relative (y / scale / opacity), so it adapts to any width.
 */
export function buildFluid(root) {
  const q = (s) => root.querySelectorAll(s)
  const hero = q('.hero')[0]
  hidePhiloCopy(root)

  const exit = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 },
  })
  exit
    .to(q('.hero__top'), { y: -28, autoAlpha: 0, duration: 0.42 }, 0)
    // the cue stays until it nears the top: fading it at once (as in the pin) would leave a
    // blank screen-third between the wordmark and the philosophy copy
    .to(q('.hero__cue'), { y: -14, autoAlpha: 0, duration: 0.25 }, 0.55)
    .to(q('.hero__art'), { y: -30, scale: 0.94, transformOrigin: '50% 58%', duration: 1, ease: 'power1.inOut' }, 0)
    .to(q('.wm'), { autoAlpha: 0, duration: 0.4 }, 0.55)

  q('.fig').forEach((el) => {
    const d = parseFloat(el.dataset.depth || '1')
    exit
      .to(el, { y: -d * 22, duration: 1, ease: 'power1.inOut' }, 0)
      .to(el, { autoAlpha: 0, duration: 0.3, ease: 'power1.in' }, 0.32 + d * 0.12)
  })

  // the intro also animates the curve, its head and bars: explicit from-values and
  // immediateRender:false so scrubbing back to the top restores the finished intro state
  const trendLine = root.querySelector('.trend__line')
  if (trendLine) {
    const len = trendLine.getTotalLength()
    exit
      .fromTo(q('.trend__head, .trend__bars'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.08, immediateRender: false }, 0.02)
      .fromTo(trendLine, { strokeDashoffset: 0 }, { strokeDashoffset: len, duration: 0.34, ease: 'power1.in', immediateRender: false }, 0.04)
      .fromTo(q('.trend'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.05, immediateRender: false }, 0.36)
  }

  const art = q('.pha')[0]
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: art, start: 'top 88%', end: 'bottom 70%', scrub: 0.6 },
  })
  addAssembly(tl, root, { t0: 0, span: 6.5, at: { prepare: 0.3, manage: 1.1, analyse: 1.9 } })

  const copy = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
  addCopyReveal(copy, root, 0, 0.6)
  ScrollTrigger.create({ trigger: q('.philo__copy')[0], start: 'top 85%', onEnter: () => copy.play() })
}
