/**
 * Illustrative line-art plates for subjects that do not yet have photography.
 * Drawn in the brand palette over a hairline grid (CSS); purely explanatory diagrams
 * (no figures, prices or claims). The whole plate is one labelled image.
 */
const G = { forest: '#174A35', green: '#267448', muted: '#85A98B', lime: '#B8DE67' }

function Derivatives() {
  // price candles on the left; long-call / long-put pay-off lines on the right
  const candles = [
    [130, 560, 620, 520, 650, 1], [180, 520, 580, 490, 610, 1], [230, 580, 540, 500, 600, 0],
    [280, 540, 470, 450, 560, 1], [330, 470, 500, 440, 530, 0], [380, 500, 430, 410, 520, 1],
    [430, 430, 380, 360, 450, 1], [480, 380, 410, 350, 430, 0], [530, 410, 340, 320, 425, 1],
  ]
  return (
    <>
      {candles.map(([x, o, c, h, l, up]) => (
        <g key={x}>
          <line x1={x} x2={x} y1={h} y2={l} stroke={G.forest} strokeWidth="3" />
          <rect x={x - 14} y={Math.min(o, c)} width="28" height={Math.abs(o - c) || 4} rx="3"
            fill={up ? G.green : '#fff'} stroke={G.forest} strokeWidth="3" />
        </g>
      ))}
      <line x1="640" x2="1100" y1="620" y2="620" stroke={G.muted} strokeWidth="2" />
      <line x1="860" x2="860" y1="250" y2="760" stroke={G.muted} strokeWidth="2" strokeDasharray="8 10" />
      <path d="M660 700 L860 700 L1080 300" fill="none" stroke={G.green} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M660 300 L860 700 L1080 700" fill="none" stroke={G.lime} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" opacity=".95" />
      <circle cx="860" cy="700" r="12" fill="#fff" stroke={G.forest} strokeWidth="4" />
    </>
  )
}

function Forex() {
  return (
    <>
      {/* globe meridians */}
      <g fill="none" stroke={G.muted} strokeWidth="2" opacity=".55">
        <circle cx="600" cy="480" r="300" />
        <ellipse cx="600" cy="480" rx="150" ry="300" />
        <ellipse cx="600" cy="480" rx="300" ry="110" />
        <line x1="300" x2="900" y1="480" y2="480" />
        <line x1="600" x2="600" y1="180" y2="780" />
      </g>
      <path d="M80 640 C220 600 300 520 420 540 S640 440 760 470 S980 360 1120 330" fill="none" stroke={G.green} strokeWidth="7" strokeLinecap="round" />
      <path d="M80 420 C220 470 330 400 460 430 S660 560 800 520 S1000 560 1120 500" fill="none" stroke={G.lime} strokeWidth="7" strokeLinecap="round" />
      <path d="M80 760 C240 720 360 760 500 700 S760 660 880 690 S1040 620 1120 640" fill="none" stroke={G.forest} strokeWidth="4" strokeLinecap="round" opacity=".7" />
      {[[420, 540], [760, 470], [460, 430], [800, 520]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="11" fill="#fff" stroke={G.forest} strokeWidth="4" />
      ))}
    </>
  )
}

function Risk() {
  const blocks = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
  return (
    <>
      {/* capital split into equal units; only a small share is placed at risk */}
      {blocks.map((i) => (
        <rect key={i} x={150 + i * 92} y="690" width="72" height="110" rx="8"
          fill={i === 0 ? G.lime : '#fff'} stroke={i === 0 ? G.green : G.muted} strokeWidth="3" />
      ))}
      <path d="M150 470 C260 420 330 500 430 430 S600 320 700 360 S880 250 1050 220" fill="none" stroke={G.green} strokeWidth="7" strokeLinecap="round" />
      <line x1="150" x2="1050" y1="560" y2="560" stroke={G.forest} strokeWidth="3" strokeDasharray="14 12" />
      {/* shield */}
      <path d="M186 600 l0 -26" stroke={G.forest} strokeWidth="3" />
      <path d="M1000 470 c0 -40 30 -60 50 -66 c20 6 50 26 50 66 c0 44 -30 70 -50 80 c-20 -10 -50 -36 -50 -80 Z"
        fill="#fff" stroke={G.forest} strokeWidth="4" strokeLinejoin="round" />
      <path d="M1028 474 l16 16 l30 -34" fill="none" stroke={G.green} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  )
}

const ART = { derivatives: Derivatives, forex: Forex, risk: Risk }
// each drawing's own bounds, so it is fitted (never cropped) into any frame ratio
const BOX = { derivatives: '80 220 1040 580', forex: '40 150 1120 660', risk: '110 180 1030 660' }

export default function AtlasPlate({ kind, alt, className = '' }) {
  const Art = ART[kind]
  return (
    <span className={`atl__plate ${className}`} role="img" aria-label={alt || undefined} aria-hidden={alt ? undefined : true}>
      <svg viewBox={BOX[kind]} preserveAspectRatio="xMidYMid meet" aria-hidden focusable="false">
        {Art && <Art />}
      </svg>
    </span>
  )
}
