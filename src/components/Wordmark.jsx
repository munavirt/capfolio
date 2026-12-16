import { useId } from 'react'

/*
 * The giant CapFolio wordmark.
 * Each letter is a <text> glyph used as a clip-path; inside it we paint
 * organic deep-green / lime colour fields, so the letterforms carry the art.
 * Glyph metrics were measured for Playfair Display 900 at 360px.
 */

const FONT = "'Playfair Display', 'Times New Roman', serif"
const SIZE = 360

// colour tokens
const DG = '#1d4a30'
const G = '#2c6a41'
const MG = '#4a8c59'
const LG = '#86b56f'
const LIME = '#b9d765'
const PL = '#d3e79d'
const VPL = '#e6f1bb'

// pen positions per layout (baseline = 0)
const LAYOUTS = {
  wide: {
    viewBox: '-30 -310 1330 430',
    letters: [
      ['C', 0, 0],
      ['a', 219, 0],
      ['p', 377, 0],
      ['F', 565, 0],
      ['o', 717, 0],
      ['l', 899, 0],
      ['i', 987, 0],
      ['o', 1067, 0],
    ],
  },
  stack: {
    viewBox: '-20 -20 760 690',
    letters: [
      ['C', 20, 290],
      ['a', 239, 290],
      ['p', 397, 290],
      ['F', 0, 600],
      ['o', 152, 600],
      ['l', 334, 600],
      ['i', 422, 600],
      ['o', 502, 600],
    ],
  },
}

/* Colour fields, in each letter's local coordinates (pen at x=0, baseline y=0). */
const FIELDS = {
  C: (
    <>
      <rect x="-20" y="-300" width="300" height="380" fill={G} />
      <path d="M-30 -230 C40 -240 90 -200 130 -140 C170 -80 130 -20 150 80 L-30 80 Z" fill={LIME} />
      <path d="M-30 -300 L270 -300 L270 -215 C190 -245 110 -250 60 -190 C30 -150 10 -190 -30 -150 Z" fill={DG} />
      <path d="M60 80 C60 10 110 -20 190 -30 C240 -35 270 -10 280 80 Z" fill={DG} />
      <path d="M-30 -110 C10 -130 40 -100 40 -60 C40 -30 -10 -10 -30 -30 Z" fill={LG} opacity=".7" />
    </>
  ),
  a: (
    <>
      <rect x="-10" y="-210" width="220" height="230" fill={PL} />
      <path d="M-10 -210 L60 -210 C50 -170 30 -150 -10 -130 Z" fill={VPL} />
      <path d="M95 -210 L220 -210 L220 20 L110 20 C90 -40 110 -110 95 -210 Z" fill={G} />
      <path d="M-10 -80 C40 -110 70 -70 70 -20 C70 0 40 20 -10 20 Z" fill={LIME} />
    </>
  ),
  p: (
    <>
      <rect x="-10" y="-210" width="240" height="300" fill={MG} />
      <path d="M-10 -210 L100 -210 C80 -150 60 -110 90 -50 C110 -10 60 -10 30 30 L-10 30 Z" fill={LG} />
      <path d="M-10 -20 C20 -60 60 -40 80 10 L80 90 L-10 90 Z" fill={DG} />
      <path d="M120 -60 C160 -90 220 -80 230 -40 L230 30 L110 30 C100 0 100 -30 120 -60 Z" fill={PL} />
      <path d="M-10 -210 L150 -210 C180 -200 220 -190 230 -140 L230 -120 C150 -150 80 -150 -10 -100 Z" fill={LG} opacity=".6" />
    </>
  ),
  F: (
    <>
      <rect x="-10" y="-270" width="240" height="300" fill={DG} />
      <path d="M-10 -270 L70 -270 C60 -220 80 -170 40 -140 C20 -125 0 -140 -10 -120 Z" fill={PL} />
      <path d="M-10 -270 L30 -270 L30 -215 C10 -200 0 -215 -10 -200 Z" fill={VPL} />
      <path d="M90 -270 L230 -270 L230 -150 L150 -150 C110 -170 110 -230 90 -270 Z" fill={DG} />
      <path d="M-10 -40 C30 -70 80 -50 110 -90 C140 -130 230 -110 230 -90 L230 30 L-10 30 Z" fill={G} />
      <path d="M20 -90 C50 -100 70 -70 60 -20 C50 20 20 20 20 20 Z" fill={MG} opacity=".7" />
    </>
  ),
  o: (
    <>
      <rect x="-10" y="-210" width="230" height="230" fill={G} />
      <path d="M-10 -210 C60 -230 110 -200 100 -130 C90 -60 20 -70 -10 -30 Z" fill={DG} />
      <path d="M-10 -80 C30 -110 60 -90 70 -40 C80 0 60 20 40 20 L-10 20 Z" fill={PL} />
      <path d="M110 -40 C150 -90 220 -90 220 -50 L220 20 L90 20 Z" fill={LIME} opacity=".95" />
      <path d="M-10 -30 C40 -60 90 -10 220 -20 L220 20 L-10 20 Z" fill={VPL} opacity=".9" />
      <path d="M130 -210 L220 -210 L220 -110 C170 -140 150 -170 130 -210 Z" fill={DG} />
    </>
  ),
  l: (
    <>
      <rect x="-10" y="-300" width="140" height="330" fill={DG} />
      <path d="M-10 -80 C20 -100 70 -90 130 -120 L130 30 L-10 30 Z" fill={LG} />
      <path d="M-10 -10 C30 -40 80 -20 130 -50 L130 30 L-10 30 Z" fill={MG} />
      <path d="M-10 -180 C30 -160 60 -200 90 -240 L130 -240 L130 -150 C80 -130 20 -150 -10 -120 Z" fill={G} />
    </>
  ),
  i: (
    <>
      <rect x="-10" y="-300" width="140" height="330" fill={LG} />
      <path d="M-10 -300 L130 -300 L130 -230 C70 -240 30 -250 -10 -230 Z" fill={PL} />
      <path d="M-10 -210 L60 -210 C70 -150 40 -100 -10 -90 Z" fill={DG} />
      <path d="M60 -210 L130 -210 L130 -120 C110 -150 70 -160 60 -210 Z" fill={LIME} />
      <path d="M-10 -60 C30 -80 80 -50 130 -70 L130 30 L-10 30 Z" fill={VPL} />
      <path d="M-10 -10 C30 -20 80 -10 130 -30 L130 30 L-10 30 Z" fill={MG} />
    </>
  ),
  // second "o" gets its own mix
  o2: (
    <>
      <rect x="-10" y="-210" width="230" height="230" fill={G} />
      <path d="M-10 -210 L230 -210 L230 -150 C150 -190 60 -190 -10 -120 Z" fill={DG} />
      <path d="M-10 -130 C30 -150 60 -110 70 -60 C80 -10 40 10 -10 20 Z" fill={MG} />
      <path d="M120 -30 C150 -90 220 -110 230 -60 L230 20 L110 20 Z" fill={PL} />
      <path d="M30 -20 C80 -40 120 -10 160 -50 C190 -70 230 -40 230 -10 L230 20 L30 20 Z" fill={DG} opacity=".9" />
    </>
  ),
}

export default function Wordmark({ layout = 'wide', className = '' }) {
  const uid = useId().replace(/:/g, '')
  const cfg = LAYOUTS[layout]
  const seen = {}

  return (
    <svg
      className={`wordmark ${className}`}
      viewBox={cfg.viewBox}
      role="img"
      aria-label="CapFolio"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {cfg.letters.map(([ch, x, y], i) => (
          <clipPath id={`${uid}-c${i}`} key={i} clipPathUnits="userSpaceOnUse">
            <text
              x="0"
              y="0"
              fontFamily={FONT}
              fontWeight="900"
              fontSize={SIZE}
              style={{ fontKerning: 'none' }}
            >
              {ch}
            </text>
          </clipPath>
        ))}
      </defs>
      {cfg.letters.map(([ch, x, y], i) => {
        seen[ch] = (seen[ch] || 0) + 1
        const key = ch === 'o' && seen[ch] === 2 ? 'o2' : ch
        return (
          <g
            key={i}
            className={`wordmark__letter wordmark__letter--${i}`}
            transform={`translate(${x} ${y})`}
          >
            <g clipPath={`url(#${uid}-c${i})`}>{FIELDS[key]}</g>
          </g>
        )
      })}
    </svg>
  )
}
