import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const SHAPES = 'path, circle, rect, line, polyline, polygon, ellipse'

/** Normalise every stroke in an icon to length 1 so it can be drawn with a dash offset. */
function prepStroke(svg) {
  const shapes = [...svg.querySelectorAll(SHAPES)]
  shapes.forEach((s) => s.setAttribute('pathLength', '1'))
  gsap.set(shapes, { strokeDasharray: 1, strokeDashoffset: 1 })
  return shapes
}

/**
 * The CapFolio Experience: a quiet, one-shot entrance (no pin, no scrub).
 * 1. eyebrow → heading → description   2. tiles stagger in, icon strokes draw
 * 3. the wide support panel unmasks left-to-right, its icon and copy follow.
 * Run inside a gsap.context scoped to the section.
 */
export function buildLearningExperience(root) {
  const q = (s) => [...root.querySelectorAll(s)]
  const intro = root.querySelector('.lx__intro')
  const tiles = q('.lx__tile')
  const panel = root.querySelector('.lx__panel')
  if (!intro || !panel) return

  // — Stage 1: introduction
  gsap.set(q('.lx__eyebrow-rule'), { scaleX: 0, transformOrigin: '0 50%' })
  gsap.set(q('.lx__eyebrow'), { autoAlpha: 0 })
  gsap.set(q('.lx__heading, .lx__desc'), { autoAlpha: 0, y: 22 })
  gsap
    .timeline({
      defaults: { ease: 'power3.out' },
      scrollTrigger: { trigger: intro, start: 'top 84%', once: true },
    })
    .to(q('.lx__eyebrow'), { autoAlpha: 1, duration: 0.5 }, 0)
    .to(q('.lx__eyebrow-rule'), { scaleX: 1, duration: 0.7, ease: 'power2.inOut' }, 0)
    .to(q('.lx__heading'), { autoAlpha: 1, y: 0, duration: 0.9 }, 0.15)
    .to(q('.lx__desc'), { autoAlpha: 1, y: 0, duration: 0.8 }, 0.35)

  // — Stage 2: feature tiles
  const tileIcons = tiles.map((t) => t.querySelector('.lx__icon'))
  const tileStrokes = tiles.map((t) => prepStroke(t.querySelector('svg')))
  const tileCopy = tiles.map((t) => t.querySelectorAll('.lx__tile-title, .lx__tile-desc'))
  gsap.set(tiles, { autoAlpha: 0, y: 26 })
  gsap.set(tileIcons, { scale: 0.88, transformOrigin: '0% 100%' })
  gsap.set(tileCopy, { autoAlpha: 0, y: 8 })

  const tl = gsap.timeline({
    defaults: { ease: 'power3.out' },
    scrollTrigger: { trigger: root.querySelector('.lx__grid'), start: 'top 82%', once: true },
  })
  tiles.forEach((tile, i) => {
    const at = i * 0.11
    tl.to(tile, { autoAlpha: 1, y: 0, duration: 0.75 }, at)
      .to(tileIcons[i], { scale: 1, duration: 0.7 }, at + 0.1)
      .to(tileStrokes[i], { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut', stagger: 0.05 }, at + 0.1)
      .to(tileCopy[i], { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.06 }, at + 0.22)
  })

  // — Stage 3: continued-support panel (clip reveal from the left)
  const pIcon = panel.querySelector('.lx__icon')
  const pStrokes = prepStroke(pIcon.querySelector('svg'))
  const pCopy = panel.querySelectorAll('.lx__tile-title, .lx__tile-desc')
  const pArrow = panel.querySelector('.lx__panel-arrow')
  gsap.set(panel, { clipPath: 'inset(0% 100% 0% 0% round 14px)' })
  gsap.set(pIcon, { autoAlpha: 0, x: -10 })
  gsap.set(pCopy, { autoAlpha: 0, x: -14 })
  gsap.set(pArrow, { autoAlpha: 0, x: -8 })

  const ptl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
  ptl
    .to(panel, { clipPath: 'inset(0% 0% 0% 0% round 14px)', duration: 1.0, ease: 'power3.inOut' }, 0)
    .to(pIcon, { autoAlpha: 1, x: 0, duration: 0.6 }, 0.35)
    .to(pStrokes, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.inOut', stagger: 0.05 }, 0.35)
    .to(pCopy, { autoAlpha: 1, x: 0, duration: 0.65, stagger: 0.08 }, 0.48)
    .to(pArrow, { autoAlpha: 1, x: 0, duration: 0.6 }, 0.7)
    .set(panel, { clearProps: 'clipPath' })

  // always lands after the tiles, even when grid and panel enter the viewport together
  ScrollTrigger.create({
    trigger: panel,
    start: 'top 90%',
    once: true,
    onEnter: () => {
      const wait = tl.progress() < 1 ? Math.max(0, tl.duration() * 0.6 - tl.time()) : 0
      ptl.delay(wait + 0.1).restart(true)
    },
  })
}
