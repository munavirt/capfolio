import gsap from 'gsap'

/*
 * One-shot reveals, here and in the other animation modules, rely on ScrollTrigger's default
 * toggleActions ('play none none none'): played on first entry, never replayed or reversed.
 * Do not add `once: true`. A trigger created when its start has already been passed (a
 * breakpoint change or a deep link, part-way down the page) then kills itself while
 * ScrollTrigger is iterating its list, which throws and unmounts the page.
 */

/**
 * Declarative one-shot reveals for the later sections.
 * Mark elements with data-rv="…" and group them with data-rv-block; each block gets ONE
 * ScrollTrigger and reveals its elements in document order.
 *   fade  — opacity            up    — rise + fade         line — rise from a .mask
 *   rule  — line draws (scaleX) clip  — unmask from below   draw — SVG strokes draw
 * Elements outside any block belong to the root block. Call inside a gsap.context —
 * ctx.revert() restores every element to its natural (visible) state.
 */
export function buildReveal(root, { start = 'top 82%' } = {}) {
  const blocks = [...root.querySelectorAll('[data-rv-block]')]
  const groups = new Map(blocks.map((b) => [b, []]))
  groups.set(root, [])
  root.querySelectorAll('[data-rv]').forEach((el) => {
    const block = el.closest('[data-rv-block]')
    const key = block && root.contains(block) ? block : root
    groups.get(key).push(el)
  })

  groups.forEach((els, block) => {
    if (!els.length) return
    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      scrollTrigger: { trigger: block, start: block.dataset.rvStart || start },
    })
    let t = 0
    els.forEach((el) => {
      const kind = el.dataset.rv
      if (kind === 'rule') {
        gsap.set(el, { scaleX: 0, transformOrigin: el.dataset.rvOrigin || '0 50%' })
        tl.to(el, { scaleX: 1, duration: 0.9, ease: 'power2.inOut' }, t)
        t += 0.08
      } else if (kind === 'line') {
        gsap.set(el, { yPercent: 112 })
        tl.to(el, { yPercent: 0, duration: 1.1, ease: 'expo.out' }, t)
        t += 0.13
      } else if (kind === 'clip') {
        gsap.set(el, { clipPath: 'inset(100% 0% 0% 0%)' })
        tl.to(el, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'expo.inOut' }, t)
          .set(el, { clearProps: 'clipPath' })
        t += 0.12
      } else if (kind === 'draw') {
        const shapes = [...el.querySelectorAll('path, line, circle, rect, polyline')]
        shapes.forEach((s) => s.setAttribute('pathLength', '1'))
        gsap.set(shapes, { strokeDasharray: 1, strokeDashoffset: 1 })
        tl.to(shapes, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut', stagger: 0.05 }, t)
        t += 0.1
      } else if (kind === 'fade') {
        gsap.set(el, { autoAlpha: 0 })
        tl.to(el, { autoAlpha: 1, duration: 0.7 }, t)
        t += 0.06
      } else {
        gsap.set(el, { autoAlpha: 0, y: 22 })
        tl.to(el, { autoAlpha: 1, y: 0, duration: 0.85 }, t)
        t += 0.09
      }
    })
  })
}
