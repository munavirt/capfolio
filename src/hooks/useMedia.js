import { useEffect, useState } from 'react'

/** Subscribes to a media query; returns its current boolean value. */
export function useMedia(query) {
  const get = () => (typeof window !== 'undefined' ? window.matchMedia(query).matches : false)
  const [matches, setMatches] = useState(get)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatches(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return matches
}

/** 'desktop' >= 1024, 'tablet' 640-1023, 'mobile' < 640 */
export function useBreakpoint() {
  const desktop = useMedia('(min-width: 1024px)')
  const tablet = useMedia('(min-width: 640px)')
  return desktop ? 'desktop' : tablet ? 'tablet' : 'mobile'
}
