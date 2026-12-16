/** One compact icon-led feature tile. */
export default function FeatureTile({ feature }) {
  const { Icon, title, description } = feature
  return (
    <li className="lx__tile">
      <span className="lx__icon" aria-hidden>
        <Icon size={30} strokeWidth={1.5} absoluteStrokeWidth />
      </span>
      <h3 className="lx__tile-title">{title}</h3>
      <p className="lx__tile-desc">{description}</p>
    </li>
  )
}
