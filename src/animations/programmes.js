import gsap from 'gsap'

function fractionNear(path, x, y) {
  const len = path.getTotalLength()
  const N = 200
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

/**
 * Scroll-triggered reveal for the Learning Programmes section (no pinning).
 * withPath: three columns — the cards reveal left to right in one timeline and the
 * horizontal progression path draws beneath them.
 * otherwise: stacked cards — the same reveal, but each card owns its trigger (a shared one
 * would play cards 2 and 3 while they are still below the fold), and the progression runs
 * down through them as vertical steps.
 */
export function buildProgrammes(root, { withPath }) {
  const q = (s) => root.querySelectorAll(s)

  // — initial states
  gsap.set(q('.prog__lead'), { scaleY: 0, transformOrigin: '50% 0%' })
  gsap.set(q('.prog__rule'), { scaleX: 0 })
  gsap.set(q('.prog__eyebrow-text'), { autoAlpha: 0, y: 8 })
  gsap.set(q('.prog__title .mask__in'), { yPercent: 112 })
  gsap.set(q('.prog__desc, .prog__avail'), { autoAlpha: 0, y: 16 })
  const swoosh = root.querySelector('.prog__swoosh path')
  const sLen = swoosh ? swoosh.getTotalLength() : 0
  if (swoosh) gsap.set(swoosh, { strokeDasharray: sLen, strokeDashoffset: sLen })

  gsap.set(q('.pcard'), { autoAlpha: 0, y: withPath ? 40 : 30 })
  gsap.set(q('.pcard__media'), { clipPath: 'inset(0% 100% 0% 0% round 14px)' })
  gsap.set(q('.pcard__media img'), { scale: 1.14 })

  // — Stage 1: introduction
  gsap
    .timeline({
      defaults: { ease: 'power3.out' },
      scrollTrigger: { trigger: q('.prog__intro')[0], start: 'top 80%' },
    })
    .to(q('.prog__lead'), { scaleY: 1, duration: 0.8, ease: 'power2.inOut' }, 0)
    .to(q('.prog__rule'), { scaleX: 1, duration: 0.8, ease: 'power2.inOut' }, 0.25)
    .to(q('.prog__eyebrow-text'), { autoAlpha: 1, y: 0, duration: 0.7 }, 0.35)
    .to(q('.prog__title .mask__in'), { yPercent: 0, duration: 1.0, stagger: 0.14 }, 0.5)
    .to(swoosh || {}, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut' }, 1.2)
    .to(q('.prog__desc'), { autoAlpha: 1, y: 0, duration: 0.8 }, 1.1)
    .to(q('.prog__avail'), { autoAlpha: 1, y: 0, duration: 0.7 }, 1.3)

  // — Stage 2: cards, left to right (or one by one as they are reached)
  const reveal = (cards, trigger, start) => {
    const media = [...cards].map((c) => c.querySelector('.pcard__media'))
    const imgs = media.map((m) => m.querySelector('img'))
    gsap
      .timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: { trigger, start },
      })
      .to(cards, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.18 }, 0)
      .to(media, { clipPath: 'inset(0% 0% 0% 0% round 14px)', duration: 1.1, stagger: 0.18, ease: 'power3.inOut' }, 0.2)
      .to(imgs, { scale: 1, duration: 1.4, stagger: 0.18 }, 0.2)
  }
  if (withPath) reveal(q('.pcard'), q('.prog__row')[0], 'top 82%')
  else q('.pcard').forEach((card) => reveal([card], card.parentElement, 'top 82%'))

  // — Stage 3: progression path draws, nodes pop as it reaches them, arrow last
  if (withPath) {
    const line = root.querySelector('.ppath__line')
    const arrow = root.querySelector('.ppath__arrow')
    const len = line.getTotalLength()
    const aLen = arrow.getTotalLength()
    gsap.set(line, { strokeDasharray: len, strokeDashoffset: len })
    gsap.set(arrow, { strokeDasharray: aLen, strokeDashoffset: aLen })
    gsap.set(q('.ppath__node'), { autoAlpha: 0, transformBox: 'fill-box', transformOrigin: '50% 50%', scale: 0.4 })

    const dur = 2.4
    const path = gsap.timeline({
      scrollTrigger: { trigger: q('.prog__row')[0], start: 'top 55%' },
    })
    path.to(line, { strokeDashoffset: 0, duration: dur, ease: 'power1.inOut' }, 0)
    q('.ppath__node').forEach((node) => {
      const c = node.querySelector('circle')
      const f = fractionNear(line, +c.getAttribute('cx'), +c.getAttribute('cy'))
      // approximate the ease so the node lands as the stroke reaches it
      const at = dur * (f < 0.5 ? Math.sqrt(f / 2) : 1 - Math.sqrt((1 - f) / 2))
      path.to(node, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' }, at)
    })
    path.to(arrow, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' }, dur)
  }

  // — Stage 3, stacked: node pops on the card's edge, the line drops to the next card, arrow last
  if (!withPath) {
    q('.pstep').forEach((step) => {
      const line = step.querySelector('.pstep__line')
      const node = step.querySelector('.pstep__node')
      const arrow = step.querySelector('.pstep__arrow path')
      gsap.set(line, { scaleY: 0, transformOrigin: '50% 0%' })
      gsap.set(node, { autoAlpha: 0, scale: 0.4 })
      const tl = gsap
        .timeline({ scrollTrigger: { trigger: step, start: 'top 82%' } })
        .to(node, { autoAlpha: 1, scale: 1, duration: 0.5, ease: 'back.out(2)' }, 0)
        .to(line, { scaleY: 1, duration: 0.7, ease: 'power1.inOut' }, 0.2)
      if (arrow) {
        const l = arrow.getTotalLength()
        gsap.set(arrow, { strokeDasharray: `${l} ${l + 8}`, strokeDashoffset: l + 4 })
        tl.to(arrow, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' }, 0.85)
      }
    })
  }
}
