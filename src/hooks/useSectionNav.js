import { useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HERO_PIN } from '../animations/scroll.js'

/*
 * The page's single in-page navigation system: where each section is, how links travel there,
 * and which section is current.
 *
 * On desktop the hero and the philosophy share one pinned stage, so #philosophy's DOM position
 * is the top of the page. Its real position is on the pin's timeline, and is read from there.
 */
const heroPin = () => ScrollTrigger.getById(HERO_PIN)
const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight
const pageTop = (el) => el.getBoundingClientRect().top + window.scrollY

/** Scroll position a link to `id` lands on (honours scroll-margin-top), or null. */
function targetOf(id) {
  if (id === 'top') return 0
  const el = document.getElementById(id)
  if (!el) return null
  const pin = heroPin()
  const y = id === 'philosophy' && pin
    ? pin.end // fully assembled, just before the pin lets go
    : pageTop(el) - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0)
  return Math.round(Math.max(0, Math.min(y, maxScroll())))
}

/** Scroll position from which `id` counts as the section on screen. */
function startOf(id) {
  const el = document.getElementById(id)
  if (!el) return Infinity
  const pin = heroPin()
  // half-way through the pin the wordmark has gone and the philosophy copy resolves
  if (id === 'philosophy' && pin) return (pin.start + pin.end) / 2
  return pageTop(el) - window.innerHeight * 0.35
}

/** ids: section ids in page order. Returns the id of the current section ('' over the hero). */
export function useSectionNav(ids) {
  const [current, setCurrent] = useState('')

  useEffect(() => {
    let raf = 0
    let idle = 0
    // While a link is travelling, its section stays current instead of every section passed.
    // { id, tries, landed: scroll position once it has arrived }
    let trip = null

    const track = () => {
      raf = 0
      if (trip) {
        if (trip.landed === undefined || Math.abs(window.scrollY - trip.landed) < 3) return
        trip = null
      }
      // the last section that has started: no gaps between sections, and a nested one
      // (#contact inside #workshops) takes over from its parent until the end of the page
      let found = ''
      for (const id of ids) if (window.scrollY >= startOf(id)) found = id
      if (window.scrollY > 0 && window.scrollY >= maxScroll() - 2) found = ids[ids.length - 1]
      setCurrent(found)
    }
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(track)
    }

    const travel = (id, behavior) => {
      const y = targetOf(id)
      if (y === null) return
      window.scrollTo({ top: y, behavior })
      clearTimeout(idle)
      idle = setTimeout(settle, 200)
    }
    // scrolling has stopped: if a ScrollTrigger refresh or a layout change interrupted the
    // trip or moved the target, finish it
    const settle = () => {
      if (!trip || trip.landed !== undefined) return
      const y = targetOf(trip.id)
      if (y !== null && Math.abs(window.scrollY - y) > 2 && trip.tries < 3) {
        trip.tries += 1
        travel(trip.id, trip.behavior)
        return
      }
      trip.landed = window.scrollY
    }
    const go = (id, behavior) => {
      trip = { id, behavior, tries: 0 }
      setCurrent(ids.includes(id) ? id : '')
      travel(id, behavior)
    }

    const onScroll = () => {
      if (trip) {
        clearTimeout(idle)
        idle = setTimeout(settle, 200)
      }
      queue()
    }
    // the visitor takes over: stop steering at once
    const release = () => {
      if (!trip) return
      trip = null
      clearTimeout(idle)
      queue()
    }
    const onKey = (e) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) release()
    }

    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const id = e.target.closest?.('a[href^="#"]')?.getAttribute('href').slice(1)
      const el = id && document.getElementById(id)
      if (!el) return
      e.preventDefault()
      if (window.location.hash !== `#${id}`) window.history.pushState(null, '', `#${id}`)
      // what a native jump does for keyboard and screen-reader users: continue from the section
      if (!el.hasAttribute('tabindex')) {
        el.setAttribute('tabindex', '-1')
        el.addEventListener('blur', () => el.removeAttribute('tabindex'), { once: true })
      }
      el.focus({ preventScroll: true })
      go(id, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth')
    }

    // Opening a link such as /#curriculum: the browser looks for the anchor before React has
    // rendered it. Go there now, and stay on it while fonts and ScrollTrigger settle.
    // (Reload and back/forward keep the browser's own restored position.)
    const linked = window.location.hash.slice(1)
    const visit = performance.getEntriesByType('navigation')[0]?.type
    let hold = Boolean(linked) && document.getElementById(linked) !== null && (!visit || visit === 'navigate') && performance.now() < 10000
    const reaim = () => {
      if (hold && trip) go(linked, 'instant')
    }
    const holdEnd = setTimeout(() => { hold = false }, 1800)
    if (hold) go(linked, 'instant')

    const onRefresh = () => {
      reaim()
      queue()
    }
    ScrollTrigger.addEventListener('refresh', onRefresh)
    track()
    document.addEventListener('click', onClick)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', queue)
    window.addEventListener('wheel', release, { passive: true })
    window.addEventListener('touchmove', release, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(idle)
      clearTimeout(holdEnd)
      ScrollTrigger.removeEventListener('refresh', onRefresh)
      document.removeEventListener('click', onClick)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', queue)
      window.removeEventListener('wheel', release)
      window.removeEventListener('touchmove', release)
      window.removeEventListener('keydown', onKey)
    }
  }, [ids])

  return current
}
