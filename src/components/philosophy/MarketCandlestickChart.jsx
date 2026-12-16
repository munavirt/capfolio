/*
 * Rising candlestick chart drawn as individual SVG elements (one <g> per candle) so GSAP can
 * build each candle from its own baseline. Data is a fixed, seeded random walk, so the chart
 * is identical on every render. Drawn in the Analyse card's local 540 × 436 space.
 */

const UP = '#7fd36b'
const UP_HI = '#b8de67'
const DOWN = '#d0674e'

function seeded(seed) {
  let s = seed
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296
    return s / 4294967296
  }
}

function buildCandles() {
  const rnd = seeded(7)
  const N = 46
  const x0 = 22
  const step = 11
  const out = []
  let close = 404
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1)
    // drift upward (smaller y), steeper towards the right, with a couple of pull-backs
    const drift = -(2.6 + 13 * t * t) + Math.sin(i * 0.55) * 4
    const open = close + (rnd() - 0.5) * 6
    const down = rnd() < (i > N - 6 ? 0.42 : 0.3)
    const body = 8 + rnd() * 18
    const c = down ? open + body * 0.7 : open + drift - body * 0.45
    const hi = Math.min(open, c) - (3 + rnd() * 12)
    const lo = Math.max(open, c) + (3 + rnd() * 12)
    out.push({ x: x0 + i * step, o: open, c, hi, lo, down })
    close = c
  }
  // fit the walk between the baseline (y 420) and the card's top-right corner (y 60)
  const lo = Math.max(...out.map((d) => d.lo))
  const hi = Math.min(...out.map((d) => d.hi))
  const fit = (y) => 60 + ((y - hi) / (lo - hi)) * 360
  return out.map((d) => ({ ...d, o: fit(d.o), c: fit(d.c), hi: fit(d.hi), lo: fit(d.lo) }))
}

const CANDLES = buildCandles()

function movingAverage(k = 6) {
  const pts = CANDLES.map((cd, i) => {
    const s = CANDLES.slice(Math.max(0, i - k + 1), i + 1)
    const avg = s.reduce((t, v) => t + (v.o + v.c) / 2, 0) / s.length
    return [cd.x, avg + 14]
  })
  let d = `M${pts[0][0]} ${pts[0][1].toFixed(1)}`
  for (let i = 1; i < pts.length; i++) {
    const [px, py] = pts[i - 1]
    const [x, y] = pts[i]
    const mx = (px + x) / 2
    d += ` Q${px} ${py.toFixed(1)} ${mx} ${((py + y) / 2).toFixed(1)}`
  }
  const [lx, ly] = pts[pts.length - 1]
  return d + ` T${lx} ${ly.toFixed(1)}`
}

const MA = movingAverage()

export default function MarketCandlestickChart({ id }) {
  return (
    <svg className="pha-chart" viewBox="0 0 540 436" aria-hidden focusable="false">
      <defs>
        <linearGradient id={`${id}-fade`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".18" />
          <stop offset=".45" stopColor="#fff" stopOpacity=".75" />
          <stop offset="1" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id={`${id}-mask`}>
          <rect width="540" height="436" fill={`url(#${id}-fade)`} />
        </mask>
        <linearGradient id={`${id}-ma`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={UP_HI} stopOpacity=".2" />
          <stop offset="1" stopColor={UP_HI} stopOpacity=".95" />
        </linearGradient>
      </defs>
      <g className="pha-chart__grid" stroke="#fff" strokeOpacity=".06" strokeWidth="1">
        {[150, 220, 290, 360].map((y) => (
          <line key={y} x1="0" x2="540" y1={y} y2={y} />
        ))}
      </g>
      <g mask={`url(#${id}-mask)`}>
        {CANDLES.map((cd, i) => {
          const top = Math.min(cd.o, cd.c)
          const h = Math.max(2, Math.abs(cd.c - cd.o))
          const col = cd.down ? DOWN : i > 30 ? UP_HI : UP
          return (
            <g key={i} className="pha-cdl" opacity={cd.down ? 0.85 : 1}>
              <line x1={cd.x} x2={cd.x} y1={cd.hi} y2={cd.lo} stroke={col} strokeWidth="1.4" />
              <rect x={cd.x - 3.8} y={top} width="7.6" height={h} rx="1" fill={col} />
            </g>
          )
        })}
        <path className="pha-ma" d={MA} fill="none" stroke={`url(#${id}-ma)`} strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </svg>
  )
}
