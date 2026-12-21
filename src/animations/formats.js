import gsap from 'gsap'
import { buildReveal } from './reveal.js'

/**
 * Learning Formats.
 * Arrival (What You'll Learn → Formats): the two frames are unmasked by scroll with a
 * counter-scale on the image inside — the same photographic language as the Atlas frame
 * the visitor has just left. Desktop adds a restrained parallax that offsets the two
 * columns, and an exit where they lift at different rates as the next section arrives.
 * Typography uses the shared one-shot reveal. Run inside a gsap.context.
 */
export function buildFormats(root, { wide }) {
  buildReveal(root)

  const formats = [...root.querySelectorAll('.lf__format')]
  formats.forEach((el) => {
    const frame = el.querySelector('.lf__frame')
    const layer = el.querySelector('.lf__layer')
    const outline = el.querySelector('.lf__outline')
    if (!frame || !layer) return
    if (wide) {
      gsap.set(frame, { clipPath: 'inset(38% 0% 0% 0% round 26px)' })
      gsap.set(layer, { scale: 1.14, yPercent: 8 })
      if (outline) gsap.set(outline, { autoAlpha: 0, x: -14, y: -14 })
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: el, start: 'top 98%', end: 'top 40%', scrub: 0.7 },
      })
      tl.to(frame, { clipPath: 'inset(0% 0% 0% 0% round 26px)' }, 0)
        .to(layer, { scale: 1, yPercent: 0 }, 0)
      // the offset outline (as on the Atlas frame) slides out from behind once the frame is open
      if (outline) tl.to(outline, { autoAlpha: 1, x: 0, y: 0 }, 0.55)
    } else {
      // mobile / tablet: the same upward unmask, one-shot; the outline follows as on desktop
      gsap.set(frame, { clipPath: 'inset(100% 0% 0% 0% round 18px)' })
      gsap.set(layer, { scale: 1.08 })
      gsap
        .timeline({ scrollTrigger: { trigger: el, start: 'top 85%' } })
        .to(frame, { clipPath: 'inset(0% 0% 0% 0% round 18px)', duration: 1.1, ease: 'expo.inOut' }, 0)
        .to(layer, { scale: 1, duration: 1.4, ease: 'power3.out' }, 0.1)
      if (outline) {
        gsap.set(outline, { autoAlpha: 0, x: -8, y: -8 })
        gsap.to(outline, {
          autoAlpha: 1, x: 0, y: 0, duration: 0.8, delay: 0.7, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
        })
      }
    }
  })

  // the in-person column drifts against the online column while the section crosses the
  // viewport (side-by-side layout only: stacked, it would drift into its own neighbour)
  const second = root.querySelector('.lf__format--in-person')
  if (wide && second) {
    gsap.fromTo(
      second,
      { y: 70 },
      {
        y: -30,
        ease: 'none',
        scrollTrigger: { trigger: root.querySelector('.lf__formats'), start: 'top bottom', end: 'bottom top', scrub: 0.8 },
      },
    )
  }

  // exit: as Continued Learning Support arrives, the frames lift away at different rates
  const next = document.getElementById('experience')
  if (next) {
    root.querySelectorAll('.lf__media').forEach((m, i) => {
      gsap.to(m, {
        y: wide ? -(24 + i * 22) : -(10 + i * 10),
        ease: 'none',
        scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 30%', scrub: 0.6 },
      })
    })
  }
}
