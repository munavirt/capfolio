import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const $ = (s) => document.querySelector(s)
const $$ = (s) => gsap.utils.toArray(s)

/**
 * Transition A — Our Philosophy → Learning Programmes.
 * The philosophy cards exit with layered parallax while the orbital path's tail
 * unspools into a green path that arrives at the Programmes heading's lead line.
 * Scrubbed, unpinned (the Hero→Philosophy pin has already released).
 * pinned: desktop — the artwork sits in the released pin, one viewport above Programmes.
 * otherwise (tablet / mobile): the same path, measured from the artwork's live position.
 * Returns a cleanup function.
 */
export function buildTransitionA({ pinned = true } = {}) {
  const prog = $('#programmes')
  const box = $('.stage__box--philo')
  const lead = $('.prog__lead')
  const rib = $('.bridgeA__r')
  const line = $('.bridgeA__l')
  const pha = $('.pha')
  if (!prog || !box || !lead || !rib || !line) return () => {}

  // the ribbon keeps its desktop weight there, and scales down with the artwork below it
  rib.setAttribute('stroke-width', pinned ? 38 : 18)

  let len = 1
  const U = () => box.offsetWidth / 1680
  // the orbit's tail in page px, relative to the Programmes top-left corner
  const tail = () => {
    if (pinned) {
      const u = U()
      const vh = window.innerHeight
      return [box.offsetLeft + 560 * u, (vh - 945 * u) / 2 - vh + 850 * u]
    }
    const [tx, ty] = pha.dataset.tail.split(',').map(Number)
    const [vx, vy, vw] = pha.dataset.view.split(',').map(Number)
    const a = pha.getBoundingClientRect()
    const p = prog.getBoundingClientRect()
    const k = a.width / vw
    return [a.left - p.left + (tx - vx) * k, a.top - p.top + (ty - vy) * k]
  }
  const layout = () => {
    const [x0, y0] = tail()
    const cx = prog.clientWidth / 2
    const yl = lead.offsetTop
    // on narrow screens the control handles shorten with the drop, so the curve never kinks
    const drop = yl - y0
    const d = pinned
      ? `M${x0} ${y0} C${x0 - 30} ${y0 + 40} ${cx} ${yl - 110} ${cx} ${yl}`
      : `M${x0} ${y0} C${x0 - drop * 0.12} ${y0 + drop * 0.42} ${cx} ${yl - drop * 0.5} ${cx} ${yl}`
    rib.setAttribute('d', d)
    line.setAttribute('d', d)
    len = line.getTotalLength()
    // gap longer than the path, start offset past the round cap: nothing shows before the draw
    gsap.set([rib, line], { strokeDasharray: `${len} ${len + 80}` })
  }
  layout()
  ScrollTrigger.addEventListener('refreshInit', layout)

  // path draw
  gsap.fromTo(
    [rib, line],
    { strokeDashoffset: () => len + 40 },
    {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: pinned
        ? { trigger: prog, start: 'top bottom', end: 'top 38%', scrub: 0.6, invalidateOnRefresh: true }
        // picks up exactly where the orbit finishes drawing (see buildFluid: 'bottom 70%')
        : { trigger: pha, start: 'bottom 70%', endTrigger: prog, end: 'top 38%', scrub: 0.6, invalidateOnRefresh: true },
    },
  )

  // philosophy exit: copy leaves quickly, figures settle at different speeds
  const exit = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: prog, start: 'top bottom', end: 'top top', scrub: 0.6, invalidateOnRefresh: true },
  })
  // stacked layouts: the copy sits above the artwork and has already scrolled away
  if (pinned) exit.to('.philo__copy', { y: () => -110 * U() }, 0)
  exit
    .to('.phx1', { y: -8 }, 0)
    .to('.phx2', { y: -18 }, 0)
    .to('.phx3', { y: -30 }, 0)

  return () => ScrollTrigger.removeEventListener('refreshInit', layout)
}

/**
 * Transition B — Learning Programmes → What You'll Learn.
 * Cards lift away at different rates; the progression path's arrow carries on down the
 * right margin and lands on the Atlas photo frame's outline, while the frame itself is
 * unmasked by scroll (see animations/atlas.js). Returns a cleanup function.
 */
export function buildTransitionB() {
  const seam = $('.seamB')
  const path = $('.ppath')
  const vis = $('.atl__visual')
  const svg = $('.bridgeB')
  const rib = $('.bridgeB__r')
  const line = $('.bridgeB__l')
  if (!seam || !path || !vis || !svg || !rib || !line) return () => {}

  let len = 1
  const layout = () => {
    const s = seam.getBoundingClientRect()
    const p = path.getBoundingClientRect()
    const v = vis.getBoundingClientRect()
    const tx = p.left - s.left + (1388 / 1400) * p.width
    const ty = p.top - s.top + (14 / 110) * p.height
    const rx = v.right - s.left + 14 // the frame outline's right edge
    const ey = v.top - s.top + 14 + 28
    const d = `M${tx} ${ty} C${tx + 14} ${ty - 12} ${rx} ${ty - 12} ${rx} ${ty + 34} L${rx} ${ey}`
    rib.setAttribute('d', d)
    line.setAttribute('d', d)
    len = line.getTotalLength()
    gsap.set([rib, line], { strokeDasharray: len })
  }
  layout()
  ScrollTrigger.addEventListener('refreshInit', layout)

  gsap.fromTo(
    [rib, line],
    { strokeDashoffset: () => len },
    {
      strokeDashoffset: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: path,
        start: 'top 85%',
        endTrigger: vis,
        end: 'top 58%',
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    },
  )
  // the connector hands over to the frame's own outline once the frame starts to stick
  gsap.to(svg, {
    autoAlpha: 0,
    ease: 'none',
    scrollTrigger: { trigger: $('.atl__body'), start: 'top 22%', end: 'top -12%', scrub: true },
  })

  // programme section exit: cards lift at different rates, the path follows their average
  $$('.pcard-px').forEach((el, i) => {
    gsap.to(el, {
      y: -(16 + i * 10),
      ease: 'none',
      scrollTrigger: { trigger: '#curriculum', start: 'top bottom', end: 'top 20%', scrub: 0.6 },
    })
  })
  gsap.to(path, {
    y: -26,
    ease: 'none',
    scrollTrigger: { trigger: '#curriculum', start: 'top bottom', end: 'top 20%', scrub: 0.6 },
  })
  gsap.to('.prog__intro', {
    y: -50,
    ease: 'none',
    scrollTrigger: { trigger: '.prog__intro', start: 'top 15%', end: 'bottom top', scrub: true },
  })

  return () => ScrollTrigger.removeEventListener('refreshInit', layout)
}
