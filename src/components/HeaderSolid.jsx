import { useLayoutEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/** White backing for the fixed header while it travels over the content sections
 *  (from Learning Programmes to the end of the Learning Atlas). One trigger = no class fights. */
export default function HeaderSolid() {
  useLayoutEffect(() => {
    const st = ScrollTrigger.create({
      trigger: '#programmes',
      endTrigger: '#atlas',
      start: 'top 70px',
      end: 'bottom top',
      toggleClass: { targets: '[data-header]', className: 'is-solid' },
    })
    return () => st.kill()
  }, [])
  return null
}
