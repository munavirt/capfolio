import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { addAssembly, addCopyReveal, hidePhiloCopy } from './philosophy.js'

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
      trigger: root,
      start: 'top top',
      end: () => '+=' + Math.round(vh() * 1.9),
      scrub: 0.8,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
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

/** Tablet / mobile: no pin. Light hero parallax; the artwork assembles with its own scroll. */
export function buildFluid(root) {
  const q = (s) => root.querySelectorAll(s)
  const hero = q('.hero')[0]
  hidePhiloCopy(root)

  gsap.to(q('.hero__art'), {
    y: -30,
    ease: 'none',
    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
  })
  q('.fig').forEach((el) => {
    const d = parseFloat(el.dataset.depth || '1')
    gsap.to(el, {
      y: -d * 22,
      ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
    })
  })

  const art = q('.pha')[0]
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: art, start: 'top 88%', end: 'bottom 70%', scrub: 0.6 },
  })
  addAssembly(tl, root, { t0: 0, span: 6.5, at: { prepare: 0.3, manage: 1.1, analyse: 1.9 } })

  const copy = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
  addCopyReveal(copy, root, 0, 0.6)
  ScrollTrigger.create({ trigger: q('.philo__copy')[0], start: 'top 85%', once: true, onEnter: () => copy.play() })
}
