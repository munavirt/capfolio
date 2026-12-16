/**
 * A flat card projected onto its quad. Renders a thin "glass edge" slab behind the card,
 * then the card itself. The outer layer is what GSAP animates; the card keeps its matrix.
 */
export default function Panel({ name, geo, tone, children, extra }) {
  const box = { width: geo.w, height: geo.h }
  return (
    <div className={`pha-layer pha-layer--${name}`} style={{ transformOrigin: `${geo.origin[0]}px ${geo.origin[1]}px` }}>
      <div className={`pha-edge pha-edge--${tone}`} style={{ ...box, transform: geo.edge }} aria-hidden />
      <div className={`pha-panel pha-panel--${tone}`} style={{ ...box, transform: geo.transform }}>
        {children}
      </div>
      {extra}
    </div>
  )
}

export function PanelCopy({ icon: Icon, num, title, children, dark }) {
  return (
    <div className={`pha-copy ${dark ? 'pha-copy--dark' : ''}`}>
      <div className="pha-copy__top">
        <Icon className="pha-copy__icon" strokeWidth={1.9} aria-hidden />
        <div>
          <span className="pha-copy__num">{num}</span>
          <h3 className="pha-copy__title">{title}</h3>
        </div>
      </div>
      <p className="pha-copy__body">{children}</p>
    </div>
  )
}
