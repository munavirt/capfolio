import gsap from 'gsap'

/** Entrance sequence. Targets inner elements so scroll tweens on wrappers never collide. */
export function buildIntro(root) {
  const q = (s) => root.querySelectorAll(s)
  const header = document.querySelector('[data-header]')
  const trendLine = root.querySelector('.trend__line')
  const trendHead = root.querySelector('.trend__head')
  const len = trendLine ? trendLine.getTotalLength() : 0

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.1 })

  // initial states (set synchronously so there is no flash)
  gsap.set(header, { y: -18, autoAlpha: 0 })
  gsap.set(q('.hero__eyebrow-text'), { autoAlpha: 0, y: 8 })
  gsap.set(q('.hero__eyebrow .rule'), { scaleX: 0 })
  gsap.set(q('.rule--l'), { transformOrigin: '100% 50%' })
  gsap.set(q('.rule--r'), { transformOrigin: '0% 50%' })
  gsap.set(q('.hero__headline .mask__in'), { yPercent: 110 })
  gsap.set(q('.wm__clip'), { clipPath: 'inset(0% 100% 0% 0%)' })
  const fig = (v) => root.querySelector(`.fig--${v} .fig__in`)
  const walker = fig('walker')
  const laptop = fig('laptop')
  const top = fig('top')
  const looker = fig('looker')
  const reader = fig('reader')
  const shadows = q('.fig__shadow')
  gsap.set(walker, { x: -46, autoAlpha: 0 })
  gsap.set([laptop, top], { y: 18, autoAlpha: 0 })
  gsap.set(looker, { y: 8, autoAlpha: 0 })
  gsap.set(reader, { x: 22, autoAlpha: 0 })
  gsap.set(shadows, { autoAlpha: 0 })
  gsap.set(q('.hero__cord'), { scaleY: 0, transformOrigin: '50% 0%' })
  gsap.set(q('.hero__shade'), { autoAlpha: 0, y: -14 })
  gsap.set(q('.hero__cone'), { autoAlpha: 0 })
  gsap.set(q('.hero__cue-ring, .hero__cue-text'), { autoAlpha: 0, y: 10 })
  if (trendLine) gsap.set(trendLine, { strokeDasharray: len, strokeDashoffset: len })
  gsap.set([trendHead], { autoAlpha: 0 })
  gsap.set(q('.trend__bars rect'), { scaleY: 0, transformOrigin: '50% 100%' })

  tl.to(header, { y: 0, autoAlpha: 1, duration: 0.9 }, 0)
    .to(q('.hero__cord'), { scaleY: 1, duration: 0.9, ease: 'power2.out' }, 0.1)
    .to(q('.hero__shade'), { autoAlpha: 1, y: 0, duration: 0.7 }, 0.55)
    .to(q('.hero__cone'), { autoAlpha: 1, duration: 1.4, ease: 'power1.inOut' }, 0.7)
    .to(q('.hero__eyebrow .rule'), { scaleX: 1, duration: 0.9, ease: 'power2.inOut' }, 0.45)
    .to(q('.hero__eyebrow-text'), { autoAlpha: 1, y: 0, duration: 0.8 }, 0.55)
    .to(q('.hero__headline .mask__in'), { yPercent: 0, duration: 1.0, stagger: 0.12 }, 0.75)
    .to(q('.wm__clip'), { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'power3.inOut' }, 1.0)
    // learners arrive one by one, each with its own gentle motion
    .to(walker, { x: 0, autoAlpha: 1, duration: 1.4, ease: 'power2.out' }, 1.75)
    .to(laptop, { y: 0, autoAlpha: 1, duration: 1.0, ease: 'power2.out' }, 2.0)
    .to(top, { y: 0, autoAlpha: 1, duration: 1.1, ease: 'power2.out' }, 2.15)
    .to(looker, { y: 0, autoAlpha: 1, duration: 1.2, ease: 'power1.out' }, 2.35)
    .to(reader, { x: 0, autoAlpha: 1, duration: 1.1, ease: 'power2.out' }, 2.55)
    .to(shadows, { autoAlpha: 1, duration: 0.9, stagger: 0.12, ease: 'power1.out' }, 2.0)
    .to(trendLine, { strokeDashoffset: 0, duration: 1.2, ease: 'power1.inOut' }, 2.8)
    .to(trendHead, { autoAlpha: 1, duration: 0.3 }, 3.8)
    .to(q('.trend__bars rect'), { scaleY: 1, duration: 0.6, stagger: 0.12, ease: 'back.out(2)' }, 3.5)
    .to(q('.hero__cue-ring, .hero__cue-text'), { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.1 }, 3.6)

  return tl
}
