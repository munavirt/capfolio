import { ArrowRight } from 'lucide-react'

/** The wide, horizontal closing feature beneath the four tiles. */
export default function SupportPanel({ feature }) {
  const { Icon, title, description } = feature
  return (
    <div className="lx__panel">
      <span className="lx__icon lx__icon--panel" aria-hidden>
        <Icon size={30} strokeWidth={1.5} absoluteStrokeWidth />
      </span>
      <div className="lx__panel-copy">
        <h3 className="lx__tile-title">{title}</h3>
        <p className="lx__tile-desc">{description}</p>
      </div>
      <span className="lx__panel-arrow" aria-hidden>
        <ArrowRight size={18} strokeWidth={1.75} />
      </span>
    </div>
  )
}
