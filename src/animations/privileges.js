import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Lifetime Privileges entrance (one-shot, no pin) + a light scrubbed parallax on the photo.
 * 1  eyebrow rule draws; "A course ends." rises from its mask, "The support doesn't." follows
 *    a beat later; the sentence settles in last
 * 2  the photograph parts open from a vertical centre seam while the image settles from a
 *    slight scale
 * 3  the strip's hairlines draw out from the centre, then the moving text glides in
 * Run inside a gsap.context scoped to the section.
 */
export function buildPrivileges(root, { mobile }) {
  const q = (s) => [...root.querySelectorAll(s)]
  const intro = root.querySelector('.lp__intro')
  const media = root.querySelector('.lp__media')
  const strip = root.querySelector('.lpm')
  if (!intro || !media || !strip) return

  // — Stage 1: typography
  gsap.set(q('.lp__eyebrow-rule'), { scaleX: 0, transformOrigin: '0 50%' })
  gsap.set(q('.lp__eyebrow-text'), { autoAlpha: 0 })
  gsap.set(q('.lp__line-in'), { yPercent: 112 })
  gsap.set(q('.lp__sentence'), { autoAlpha: 0, y: 14 })

  gsap
    .timeline({
      defaults: { ease: 'power3.out' },
      scrollTrigger: { trigger: intro, start: 'top 80%', once: true },
    })
    .to(q('.lp__eyebrow-rule'), { scaleX: 1, duration: 0.8, ease: 'power2.inOut' }, 0)
    .to(q('.lp__eyebrow-text'), { autoAlpha: 1, duration: 0.6 }, 0.2)
    .to(q('.lp__line--1 .lp__line-in'), { yPercent: 0, duration: 1.15, ease: 'expo.out' }, 0.25)
    .to(q('.lp__line--2 .lp__line-in'), { yPercent: 0, duration: 1.15, ease: 'expo.out' }, 0.6)
    .to(q('.lp__sentence'), { autoAlpha: 1, y: 0, duration: 0.9 }, 1.05)
    .set(q('.lp__line-in, .lp__sentence'), { clearProps: 'transform' })

  // — Stage 2: photograph
  const frame = media.querySelector('.lp__frame')
  const img = media.querySelector('.lp__img')
  const layer = media.querySelector('.lp__layer')
  const mark = media.querySelector('.lp__media-mark')
  gsap.set(img, { scale: 1.1, transformOrigin: '50% 50%' })
  gsap.set(mark, { scaleX: 0, transformOrigin: '100% 50%' })

  gsap
    .timeline({ scrollTrigger: { trigger: media, start: mobile ? 'top 88%' : 'top 78%', once: true } })
    // explicit from/to strings: the browser collapses a computed inset(0% 50% 0% 50%) to
    // inset(0% 50%), which would mis-pair the values and open one side first
    .fromTo(
      frame,
      { clipPath: 'inset(0% 50% 0% 50%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: mobile ? 1.1 : 1.5, ease: 'expo.inOut', immediateRender: true },
      0,
    )
    .to(img, { scale: 1, duration: mobile ? 1.5 : 2.1, ease: 'power3.out' }, 0.1)
    .to(mark, { scaleX: 1, duration: 0.8, ease: 'power2.out' }, mobile ? 0.8 : 1.1)
    .set(frame, { clearProps: 'clipPath' })

  if (!mobile) {
    gsap.fromTo(
      layer,
      { yPercent: -5 },
      {
        yPercent: 5,
        ease: 'none',
        scrollTrigger: { trigger: media, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
      },
    )
  }

  // — Stage 3: benefit strip (lands after the photograph has opened)
  const rules = strip.querySelectorAll('.lpm__rule')
  const viewport = strip.querySelector('.lpm__viewport')
  const toggle = strip.querySelector('.lpm__toggle')
  gsap.set(rules, { scaleX: 0, transformOrigin: '50% 50%' })
  gsap.set(viewport, { autoAlpha: 0, x: mobile ? 0 : 60, y: mobile ? 10 : 0 })
  if (toggle) gsap.set(toggle, { autoAlpha: 0 })

  const stl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
  stl
    .to(rules, { scaleX: 1, duration: 1.1, ease: 'power3.inOut', stagger: 0.08 }, 0)
    .to(viewport, { autoAlpha: 1, x: 0, y: 0, duration: 1.3 }, 0.35)
    .set(viewport, { clearProps: 'transform' })
  if (toggle) stl.to(toggle, { autoAlpha: 1, duration: 0.5 }, 0.9)

  ScrollTrigger.create({
    trigger: strip,
    start: 'top 92%',
    once: true,
    onEnter: () => stl.delay(mobile ? 0 : 0.35).restart(true),
  })
}

/**
 * Seamless loop for the benefit strip. The track holds two identical sets, so moving it by
 * exactly one set's width lands on an identical frame. Scrolling lends the strip a little
 * momentum; hovering eases it to a stop. Returns { setPaused, kill }.
 * Call inside a gsap.context, and call kill() on cleanup (it removes listeners/observers).
 */
export function buildMarqueeLoop(root) {
  const track = root.querySelector('.lpm__track')
  const set = root.querySelector('.lpm__set')
  if (!track || !set) return null

  const PX_PER_SEC = 36
  const state = { paused: false, hover: false }
  const rest = () => (state.paused || state.hover ? 0 : 1)
  let loop = null
  let speed = null
  let width = 0

  const make = () => {
    const w = set.offsetWidth
    if (!w || w === width) return
    width = w
    const progress = loop ? loop.progress() : 0
    loop?.kill()
    loop = gsap.fromTo(track, { x: 0 }, { x: -w, duration: w / PX_PER_SEC, ease: 'none', repeat: -1 })
    loop.progress(progress).timeScale(rest())
  }

  const easeTo = (value, duration) => {
    speed?.kill()
    speed = gsap.to(loop, { timeScale: value, duration, ease: 'power2.out' })
  }

  make()

  const st = ScrollTrigger.create({
    trigger: root,
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: (self) => {
      if (rest() === 0) return
      const boost = Math.min(Math.abs(self.getVelocity()) / 1800, 1)
      if (boost < 0.1) return
      speed?.kill()
      speed = gsap
        .timeline()
        .to(loop, { timeScale: 1 + boost, duration: 0.25, ease: 'power1.out' })
        .to(loop, { timeScale: 1, duration: 1.2, ease: 'power2.out' })
    },
  })

  const enter = (e) => {
    if (e.pointerType !== 'mouse') return
    state.hover = true
    easeTo(0, 0.8)
  }
  const leave = (e) => {
    if (e.pointerType !== 'mouse') return
    state.hover = false
    easeTo(rest(), 0.8)
  }
  root.addEventListener('pointerenter', enter)
  root.addEventListener('pointerleave', leave)

  // web fonts or a resize change the set's width: rebuild at the same position
  const ro = new ResizeObserver(make)
  ro.observe(set)

  return {
    setPaused(p) {
      state.paused = p
      easeTo(rest(), 0.5)
    },
    kill() {
      ro.disconnect()
      root.removeEventListener('pointerenter', enter)
      root.removeEventListener('pointerleave', leave)
      speed?.kill()
      st.kill()
      loop?.kill()
    },
  }
}
