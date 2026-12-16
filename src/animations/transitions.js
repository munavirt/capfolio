import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const $ = (s) => document.querySelector(s)
const $$ = (s) => gsap.utils.toArray(s)

/**
 * Transition A — Our Philosophy → Learning Programmes.
 * The philosophy cards exit with layered parallax while the orbital path's tail
 * unspools into a green path that arrives at the Programmes heading's lead line.
 * Scrubbed, unpinned (the Hero→Philosophy pin has already released).
 * Returns a cleanup function.
 */
export function buildTransitionA() {
  const prog = $('#programmes')
  const box = $('.stage__box--philo')
  const lead = $('.prog__lead')
  const rib = $('.bridgeA__r')
  const line = $('.bridgeA__l')
  if (!prog || !box || !lead || !rib || !line) return () => {}

  let len = 1
  const U = () => box.offsetWidth / 1680
  const layout = () => {
    const u = U()
    const vh = window.innerHeight
    // orbit tail (560, 850 in hero units) in page px, relative to the Programmes top edge
    const x0 = box.offsetLeft + 560 * u
    const y0 = (vh - 945 * u) / 2 - vh + 850 * u
    const cx = prog.clientWidth / 2
    const yl = lead.offsetTop
    const d = `M${x0} ${y0} C${x0 - 30} ${y0 + 40} ${cx} ${yl - 110} ${cx} ${yl}`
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
      scrollTrigger: { trigger: prog, start: 'top bottom', end: 'top 38%', scrub: 0.6, invalidateOnRefresh: true },
    },
  )

  // philosophy exit: copy leaves quickly, figures settle at different speeds
  gsap
    .timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: prog, start: 'top bottom', end: 'top top', scrub: 0.6, invalidateOnRefresh: true },
    })
    .to('.philo__copy', { y: () => -110 * U() }, 0)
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
      scrollTrigger: { trigger: '#atlas', start: 'top bottom', end: 'top 20%', scrub: 0.6 },
    })
  })
  gsap.to(path, {
    y: -26,
    ease: 'none',
    scrollTrigger: { trigger: '#atlas', start: 'top bottom', end: 'top 20%', scrub: 0.6 },
  })
  gsap.to('.prog__intro', {
    y: -50,
    ease: 'none',
    scrollTrigger: { trigger: '.prog__intro', start: 'top 15%', end: 'bottom top', scrub: true },
  })

  return () => ScrollTrigger.removeEventListener('refreshInit', layout)
}
