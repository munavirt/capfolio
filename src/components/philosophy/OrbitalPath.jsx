/**
 * The orbital green path that ties the three cards together.
 * Rendered twice from the same `d`: once behind the cards and once in front, clipped to the
 * stretches where the orbit passes in front. Both copies share their dash animation.
 */
export function OrbitBack({ layout, id }) {
  const { W, H } = layout
  return (
    <svg className="pha-orbit pha-orbit--back" viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden focusable="false">
      <defs>
        <linearGradient id={`${id}-back`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={W} y2={H * 0.4}>
          <stop offset="0" stopColor="#B8DE67" />
          <stop offset=".55" stopColor="#43885A" />
          <stop offset="1" stopColor="#267448" />
        </linearGradient>
      </defs>
      <path className="pha-orbit__path" d={layout.orbit} fill="none" stroke={`url(#${id}-back)`} strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  )
}

export function OrbitFront({ layout, id }) {
  const { W, H } = layout
  return (
    <svg className="pha-orbit pha-orbit--front" viewBox={`0 0 ${W} ${H}`} width={W} height={H} aria-hidden focusable="false">
      <defs>
        <clipPath id={`${id}-clip`}>
          <polygon points={layout.front} />
        </clipPath>
        <linearGradient id={`${id}-front`} gradientUnits="userSpaceOnUse" x1={W * 0.3} y1={H} x2={W * 0.95} y2={H * 0.4}>
          <stop offset="0" stopColor="#B8DE67" stopOpacity="0" />
          <stop offset=".22" stopColor="#43885A" />
          <stop offset=".7" stopColor="#267448" />
          <stop offset="1" stopColor="#3a9a3c" />
        </linearGradient>
        <filter id={`${id}-soft`} x="-5%" y="-20%" width="110%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <g clipPath={`url(#${id}-clip)`}>
        <path className="pha-orbit__path pha-orbit__path--glow" d={layout.orbit} fill="none" stroke="#B8DE67" strokeOpacity=".45" strokeWidth="10" strokeLinecap="round" filter={`url(#${id}-soft)`} />
        <path className="pha-orbit__path" d={layout.orbit} fill="none" stroke={`url(#${id}-front)`} strokeWidth="4" strokeLinecap="round" />
      </g>
      {layout.nodes.map((n, i) => (
        <g key={i} className="pha-node" data-x={n.x} data-y={n.y}>
          <circle cx={n.x} cy={n.y} r={n.r + 5} fill="#B8DE67" opacity=".28" />
          <circle cx={n.x} cy={n.y} r={n.r} fill="#fff" stroke="#267448" strokeWidth={n.r > 8 ? 4 : 3} />
        </g>
      ))}
    </svg>
  )
}
