/*
 * Green progression path under the three cards.
 * viewBox 1400 x 110 matches a 3-column row (gap 48): card centres at x = 217 / 700 / 1183,
 * and y = 58 sits on the cards' bottom edge.
 */
export const NODES = [
  { x: 217, y: 58 },
  { x: 700, y: 62 },
  { x: 1183, y: 66 },
]

const D =
  'M0 102 C80 90 150 63 217 58 C330 52 400 70 480 70 C560 70 620 62 700 62 ' +
  'C800 62 880 46 960 46 C1060 46 1100 66 1183 66 C1270 66 1340 42 1388 14'

export default function ProgressionPath() {
  return (
    <svg className="ppath" viewBox="0 0 1400 110" aria-hidden focusable="false">
      <defs>
        <linearGradient id="ppath-grad" gradientUnits="userSpaceOnUse" x1="0" x2="1400" y1="0" y2="0">
          <stop offset="0" stopColor="#8fd05a" stopOpacity="0" />
          <stop offset=".22" stopColor="#7cc24a" stopOpacity=".9" />
          <stop offset="1" stopColor="#4fa832" />
        </linearGradient>
      </defs>
      <path className="ppath__line" d={D} fill="none" stroke="url(#ppath-grad)" strokeWidth="3" strokeLinecap="round" />
      {NODES.map((n, i) => (
        <g key={i} className="ppath__node">
          <circle cx={n.x} cy={n.y} r="15" fill="#fff" />
          <circle cx={n.x} cy={n.y} r="15" fill="none" stroke="#e1ebdc" strokeWidth="1.5" />
          <circle cx={n.x} cy={n.y} r="7" fill="#58b033" />
        </g>
      ))}
      <path
        className="ppath__arrow"
        d="M1360 10 L1390 12 L1384 42"
        fill="none"
        stroke="#4fa832"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
