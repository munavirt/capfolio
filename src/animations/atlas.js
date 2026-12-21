import gsap from 'gsap'

/**
 * Learning Atlas: scroll-driven subject switching.
 * Desktop: each list item owns a ScrollTrigger (active detection + progress fill);
 * the sticky frame crossfades / clip-reveals to the matching photograph.
 * Mobile / tablet: each subject carries its own photograph, so subject and image can never
 * fall out of step; every photograph unmasks upward with the frame's counter-scale.
 */
export function buildAtlas(root, subjects, { wide, reduced }) {
  const q = (s) => root.querySelectorAll(s)
  const items = [...q('.atl__item')]

  // — introduction (upward reveal)
  gsap.set(q('.atl__title-line .mask__in'), { yPercent: 112 })
  gsap.set(q('.atl__eyebrow, .atl__intro-desc'), { autoAlpha: 0, y: 16 })
  gsap
    .timeline({
      defaults: { ease: 'power3.out' },
      scrollTrigger: { trigger: q('.atl__intro')[0], start: 'top 82%' },
    })
    .to(q('.atl__eyebrow'), { autoAlpha: 1, y: 0, duration: 0.7 }, 0)
    .to(q('.atl__title-line .mask__in'), { yPercent: 0, duration: 1.1, stagger: 0.13 }, 0.15)
    .to(q('.atl__intro-desc'), { autoAlpha: 1, y: 0, duration: 0.8 }, 0.8)

  if (!wide) {
    // — mobile / tablet: compact items, lightweight reveals, no sticky
    items.forEach((el) => {
      const media = el.querySelector('.atl__inline')
      const inner = media.querySelector('img, .atl__plate')
      gsap.set(el.querySelector('.atl__row'), { autoAlpha: 0, y: 24 })
      gsap
        .timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { trigger: el, start: 'top 85%' },
        })
        .to(el.querySelector('.atl__row'), { autoAlpha: 1, y: 0, duration: 0.8 }, 0)
      // same direction as the desktop frame: unmasked from the bottom edge upward. It has its
      // own trigger, so the photograph is on screen when it opens.
      gsap.set(media, { clipPath: 'inset(100% 0% 0% 0% round 16px)' })
      gsap.set(inner, { scale: 1.12 })
      gsap
        .timeline({ scrollTrigger: { trigger: media, start: 'top 88%' } })
        .to(media, { clipPath: 'inset(0% 0% 0% 0% round 16px)', duration: 1.05, ease: 'power3.inOut' }, 0)
        .to(inner, { scale: 1, duration: 1.45, ease: 'power2.out' }, 0)
      gsap.set(el.querySelector('.atl__bar i'), { scaleX: 0, transformOrigin: '0 50%' })
      gsap.to(el.querySelector('.atl__bar i'), {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 60%', scrub: true },
      })
    })
    return
  }

  // — desktop: sticky frame
  const photos = [...q('.atl__photo')]
  const inners = photos.map((p) => p.querySelector('img, .atl__plate'))
  const capNum = q('.atl__cap-num')[0]
  const capName = q('.atl__cap-name')[0]
  const dur = reduced ? 0 : 1.05
  let cur = 0

  gsap.set(photos, { autoAlpha: 0, zIndex: 1 })
  gsap.set(photos[0], { autoAlpha: 1, zIndex: 3 })
  gsap.set(items.map((el) => el.querySelector('.atl__bar i')), { scaleX: 0, transformOrigin: '0 50%' })

  // Transition B (incoming photographic reveal): the frame is unmasked by scroll, with a
  // layered counter-movement on the photographs inside it. Scrubbed, so it never "restarts".
  gsap.set(q('.atl__frame'), { clipPath: 'inset(42% 0% 0% 0% round 28px)' })
  gsap.set(q('.atl__layer'), { scale: 1.16, yPercent: 9 })
  gsap
    .timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: q('.atl__visual')[0], start: 'top 98%', end: 'top 42%', scrub: 0.7 },
    })
    .to(q('.atl__frame'), { clipPath: 'inset(0% 0% 0% 0% round 28px)' }, 0)
    .to(q('.atl__layer'), { scale: 1, yPercent: 0 }, 0)

  // subjects enter progressively as they approach (one-off, never replayed)
  items.forEach((el) => {
    gsap.from(el.querySelector('.atl__row'), {
      autoAlpha: 0, y: 34, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%' },
    })
  })

  const swapCaption = (i) => {
    if (reduced) {
      capNum.textContent = `0${i + 1} / 0${subjects.length}`
      capName.textContent = subjects[i].title
      return
    }
    gsap.to([capNum, capName], {
      autoAlpha: 0, y: -8, duration: 0.2, stagger: 0.04, overwrite: true,
      onComplete: () => {
        capNum.textContent = `0${i + 1} / 0${subjects.length}`
        capName.textContent = subjects[i].title
        gsap.fromTo([capNum, capName], { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.06, ease: 'power2.out' })
      },
    })
  }

  const show = (i) => {
    if (i === cur) return
    const dir = i > cur ? 1 : -1
    const prev = cur
    cur = i
    gsap.killTweensOf([...photos, ...inners])
    photos.forEach((p, k) => {
      if (k !== i && k !== prev) gsap.set(p, { autoAlpha: 0, zIndex: 1 })
    })
    gsap.set(photos[prev], { zIndex: 2, autoAlpha: 1 })
    gsap.set(photos[i], { zIndex: 3, autoAlpha: 1 })
    if (dur === 0) {
      gsap.set(photos[prev], { autoAlpha: 0 })
      gsap.set(photos[i], { clipPath: 'inset(0% 0% 0% 0%)' })
    } else {
      gsap.fromTo(
        photos[i],
        { clipPath: dir > 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: dur, ease: 'power3.inOut' },
      )
      gsap.fromTo(inners[i], { scale: 1.12 }, { scale: 1, duration: dur * 1.4, ease: 'power2.out' })
      gsap.to(inners[prev], { scale: 1.05, duration: dur, ease: 'power2.inOut' })
      gsap.to(photos[prev], { autoAlpha: 0, duration: 0.3, delay: dur, onComplete: () => gsap.set(inners[prev], { scale: 1 }) })
    }
    swapCaption(i)
  }

  const activate = (i) => {
    items.forEach((el, k) => el.classList.toggle('is-active', k === i))
    if (!reduced) {
      gsap.fromTo(
        items[i].querySelectorAll('.atl__title, .atl__desc'),
        { y: 10 },
        { y: 0, duration: 0.7, stagger: 0.09, ease: 'power2.out', overwrite: 'auto' },
      )
    }
    show(i)
  }

  items.forEach((el, i) => {
    const fill = el.querySelector('.atl__bar i')
    gsap.set(fill, { scaleX: 0 })
    gsap.to(fill, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top 55%',
        end: 'bottom 55%',
        scrub: true,
        onToggle: (self) => {
          if (self.isActive) activate(i)
        },
      },
    })
  })
}
