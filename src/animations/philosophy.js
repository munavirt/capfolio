import gsap from 'gsap'

/** Fraction (0..1) along `path` of the sample nearest to (x, y). */
export function fractionNear(path, x, y) {
  const len = path.getTotalLength()
  const N = 300
  let best = 0
  let bestD = Infinity
  for (let i = 0; i <= N; i++) {
    const p = path.getPointAtLength((i / N) * len)
    const d = (p.x - x) ** 2 + (p.y - y) ** 2
    if (d < bestD) {
      bestD = d
      best = i / N
    }
  }
  return best
}

/** Philosophy copy starts hidden (only called when motion is allowed). */
export function hidePhiloCopy(root) {
  const q = (s) => root.querySelectorAll(s)
  gsap.set(q('.philo__eyebrow'), { autoAlpha: 0, y: 14 })
  gsap.set(q('.philo__title .mask__in'), { yPercent: 112 })
  gsap.set(q('.philo__title em'), { color: '#174a35' })
  gsap.set(q('.philo__body'), { autoAlpha: 0, y: 22 })
}

/** Adds the copy reveal (eyebrow → headline → highlight → paragraph) at time t. */
export function addCopyReveal(tl, root, t, pace = 1) {
  const q = (s) => root.querySelectorAll(s)
  tl.to(q('.philo__eyebrow'), { autoAlpha: 1, y: 0, duration: 1.1 * pace, ease: 'power2.out' }, t)
    .to(q('.philo__title .mask__in'), { yPercent: 0, duration: 1.4 * pace, stagger: 0.28 * pace, ease: 'power3.out' }, t + 0.3 * pace)
    .to(q('.philo__title em'), { color: '#3aa240', duration: 1.0 * pace, ease: 'power1.inOut' }, t + 1.3 * pace)
    .to(q('.philo__body'), { autoAlpha: 1, y: 0, duration: 1.2 * pace, ease: 'power2.out' }, t + 1.8 * pace)
}

/**
 * Adds the Analyse · Manage · Prepare assembly to a timeline.
 * The orbit draws from `t0` over `span`; Prepare, Manage and Analyse arrive in that order,
 * then the king, checklist and candlesticks build, and the nodes light up as the orbit reaches them.
 */
export function addAssembly(tl, root, { t0 = 0, span = 7, at = {} }) {
  const q = (s) => root.querySelectorAll(s)
  const one = (s) => root.querySelector(s)
  const T = { prepare: 2.4, manage: 3.1, analyse: 3.8, ...at }
  const E = 'power2.out'

  // orbital path (back + front copies share one dash)
  const paths = q('.pha-orbit__path')
  const ref = one('.pha-orbit--back .pha-orbit__path')
  if (ref) {
    const len = ref.getTotalLength()
    gsap.set(paths, { strokeDasharray: len + 2, strokeDashoffset: len + 2 })
    tl.to(paths, { strokeDashoffset: 0, duration: span, ease: 'none' }, t0)
    q('.pha-node').forEach((n) => {
      const f = fractionNear(ref, +n.dataset.x, +n.dataset.y)
      const t = t0 + f * span - 0.1
      // fade + radius pop (no transform: the stage is scaled, so SVG transform origins drift)
      const rings = n.querySelectorAll('circle')
      gsap.set(n, { autoAlpha: 0 })
      tl.to(n, { autoAlpha: 1, duration: 0.3 }, t)
      rings.forEach((c) => {
        const r = +c.getAttribute('r')
        tl.fromTo(c, { attr: { r: 0 } }, { attr: { r }, duration: 0.6, ease: 'back.out(2.2)', immediateRender: false }, t)
      })
    })
  }

  // cards: back to front, each rising out of the white with a little depth
  const card = (name, t, from) => {
    const el = one(`.pha-layer--${name}`)
    if (!el) return
    gsap.set(el, { autoAlpha: 0, ...from })
    tl.to(el, { autoAlpha: 1, x: 0, y: 0, scale: 1, duration: 1.5, ease: E }, t)
  }
  card('prepare', T.prepare, { x: 40, y: -30, scale: 0.94 })
  card('manage', T.manage, { x: 30, y: 40, scale: 0.94 })
  card('analyse', T.analyse, { x: -30, y: 70, scale: 0.92 })
  gsap.set(q('.pha-glow'), { autoAlpha: 0, scaleX: 0.6 })
  tl.to(q('.pha-glow'), { autoAlpha: 1, scaleX: 1, duration: 2, ease: E }, T.manage)

  // Prepare: checklist rows tick through
  gsap.set(q('.pha-check__row'), { autoAlpha: 0, x: -10 })
  const ticks = q('.pha-check__tick')
  gsap.set(ticks, { strokeDasharray: 20, strokeDashoffset: 20 })
  tl.to(q('.pha-check__row'), { autoAlpha: 1, x: 0, duration: 0.6, stagger: 0.28, ease: E }, T.prepare + 0.7)
    .to(ticks, { strokeDashoffset: 0, duration: 0.45, stagger: 0.28, ease: 'power1.inOut' }, T.prepare + 0.95)
  gsap.set(q('.pha-pen'), { autoAlpha: 0, y: 20 })
  tl.to(q('.pha-pen'), { autoAlpha: 1, y: 0, duration: 0.9, ease: E }, T.prepare + 1.5)

  // Manage: the king rises into place, its shadow settles under it
  gsap.set(q('.pha-king picture'), { autoAlpha: 0, y: 34 })
  gsap.set(q('.pha-king__shadow'), { autoAlpha: 0, scale: 0.5 })
  tl.to(q('.pha-king picture'), { autoAlpha: 1, y: 0, duration: 1.3, ease: 'power3.out' }, T.manage + 0.7)
    .to(q('.pha-king__shadow'), { autoAlpha: 1, scale: 1, duration: 1.1, ease: E }, T.manage + 0.9)

  // Analyse: candlesticks build from their baseline, then the trend line draws
  const cdl = q('.pha-cdl')
  gsap.set(cdl, { transformBox: 'fill-box', transformOrigin: '50% 100%', scaleY: 0, autoAlpha: 0 })
  tl.to(cdl, { scaleY: 1, autoAlpha: 1, duration: 0.5, stagger: 0.035, ease: 'power2.out' }, T.analyse + 0.6)
  const ma = one('.pha-ma')
  if (ma) {
    const l = ma.getTotalLength()
    gsap.set(ma, { strokeDasharray: l, strokeDashoffset: l })
    tl.to(ma, { strokeDashoffset: 0, duration: 1.6, ease: 'power1.inOut' }, T.analyse + 1.1)
  }
}
