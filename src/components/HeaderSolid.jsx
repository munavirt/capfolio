import { useLayoutEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/** White backing for the fixed header once it travels over the content sections
 *  (from Learning Programmes to the end of the page). One trigger = no class fights. */
export default function HeaderSolid() {
  useLayoutEffect(() => {
    const st = ScrollTrigger.create({
      trigger: '#programmes',
      start: 'top 70px',
      endTrigger: 'body',
      end: 'bottom top', // never reached: stays solid to the very bottom
      toggleClass: { targets: '[data-header]', className: 'is-solid' },
    })
    return () => st.kill()
  }, [])
  return null
}
