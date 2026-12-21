import { useId, useLayoutEffect, useRef } from 'react'
import { LAYOUTS, panelGeometry } from './layout.js'
import AnalysePanel from './AnalysePanel.jsx'
import ManagePanel from './ManagePanel.jsx'
import PreparePanel from './PreparePanel.jsx'
import { OrbitBack, OrbitFront } from './OrbitalPath.jsx'

/**
 * Analyse · Manage · Prepare — three overlapping translucent cards tied together by an
 * orbital path. Authored on a fixed pixel stage per layout and scaled to fit (--k).
 */
export default function PhilosophyArtwork({ layout: name }) {
  const root = useRef(null)
  const uid = useId().replace(/[^a-zA-Z0-9-]/g, '')
  const layout = LAYOUTS[name] || LAYOUTS.stage
  const [vx, vy, vw, vh] = layout.view

  useLayoutEffect(() => {
    const el = root.current
    if (!el) return undefined
    const fit = () => el.style.setProperty('--k', String(el.clientWidth / vw))
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [vw])

  const g = {
    prepare: panelGeometry(layout, 'prepare'),
    manage: panelGeometry(layout, 'manage'),
    analyse: panelGeometry(layout, 'analyse'),
  }

  return (
    <div
      className="pha"
      data-layout={name}
      data-view={layout.view.join(',')}
      data-tail={layout.tail.join(',')}
      ref={root}
      style={{ '--vw': vw, '--vh': vh }}
    >
      <div
        className="pha__stage"
        style={{ width: layout.W, height: layout.H, transform: `scale(var(--k, 1)) translate(${-vx}px, ${-vy}px)` }}
      >
        <span className="pha-glow" aria-hidden style={{ left: layout.glow.x, top: layout.glow.y, width: layout.glow.w, height: layout.glow.h }} />
        <OrbitBack layout={layout} id={`${uid}o`} />
        <PreparePanel geo={g.prepare} />
        <ManagePanel geo={g.manage} king={layout.king} />
        <AnalysePanel geo={g.analyse} id={`${uid}c`} />
        <OrbitFront layout={layout} id={`${uid}f`} />
      </div>
    </div>
  )
}
