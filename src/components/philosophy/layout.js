/*
 * Our Philosophy artwork geometry.
 *
 * Every layout is authored in its own fixed pixel "stage"; the artwork scales that stage to
 * fit (see PhilosophyArtwork). The desktop stage is the hero's 1680 × 945 space, so the orbital
 * path can start exactly where the hero's market curve begins (1131, 392).
 *
 * Each panel is a flat W × H card mapped onto a four-corner quad (TL, TR, BR, BL) with a CSS
 * perspective matrix, which gives the tilted glass-card look of the reference while keeping
 * all panel text real, editable HTML.
 */

/** CSS matrix3d that maps a w × h box (origin top-left) onto quad [TL, TR, BR, BL]. */
export function quadMatrix(w, h, q) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q
  const dx1 = x1 - x2
  const dx2 = x3 - x2
  const dx3 = x0 - x1 + x2 - x3
  const dy1 = y1 - y2
  const dy2 = y3 - y2
  const dy3 = y0 - y1 + y2 - y3
  let a, b, d, e, g, hh
  if (Math.abs(dx3) < 1e-9 && Math.abs(dy3) < 1e-9) {
    a = x1 - x0; b = x2 - x1; d = y1 - y0; e = y2 - y1; g = 0; hh = 0
  } else {
    const det = dx1 * dy2 - dx2 * dy1
    g = (dx3 * dy2 - dx2 * dy3) / det
    hh = (dx1 * dy3 - dx3 * dy1) / det
    a = x1 - x0 + g * x1
    b = x3 - x0 + hh * x3
    d = y1 - y0 + g * y1
    e = y3 - y0 + hh * y3
  }
  const m = [a / w, d / w, 0, g / w, b / h, e / h, 0, hh / h, 0, 0, 1, 0, x0, y0, 0, 1]
  return `matrix3d(${m.map((v) => +v.toFixed(8)).join(',')})`
}

const offset = (q, dx, dy) => q.map(([x, y]) => [x + dx, y + dy])
const centre = (q) => [q.reduce((s, p) => s + p[0], 0) / 4, q.reduce((s, p) => s + p[1], 0) / 4]

/** Local (flat) sizes of the three cards. */
export const SIZE = {
  analyse: [540, 436],
  manage: [580, 400],
  prepare: [580, 400],
}

/* Orbital path for the desktop stage.
 * Starts at the hero curve's first point, dives behind the cards, rises over the top-left,
 * passes behind Prepare / Manage, crosses in front on the right, sweeps along the bottom in
 * front of Analyse and trails off lower-left (where the next section's path picks it up). */
const ORBIT_STAGE =
  'M1131 392 C1100 432 960 500 860 470 ' +
  'C780 445 740 380 770 320 ' +
  'C810 240 950 186 1080 186 ' +
  'C1240 186 1300 372 1420 414 ' +
  'C1438 420 1452 423 1470 428 ' +
  'C1550 452 1592 480 1588 540 ' +
  'C1586 640 1300 740 1000 788 ' +
  'C820 816 680 842 560 850'

const ORBIT_TALL =
  'M560 8 C640 60 636 300 592 520 C560 700 616 900 520 1010 C440 1086 230 1084 40 1060'

export const LAYOUTS = {
  // desktop: same coordinate space as the hero
  stage: {
    W: 1680,
    H: 945,
    view: [0, 0, 1680, 945],
    quads: {
      prepare: [[1138, 162], [1604, 196], [1512, 508], [1050, 470]],
      manage: [[946, 292], [1422, 338], [1352, 664], [878, 612]],
      analyse: [[772, 428], [1188, 482], [1098, 836], [640, 748]],
    },
    king: { x: 1206, y: 322, h: 244 },
    glow: { x: 560, y: 760, w: 980, h: 170 },
    orbit: ORBIT_STAGE,
    // the parts of the orbit that pass in FRONT of the cards
    front: '0,1000 0,760 600,720 1700,330 1700,1000',
    nodes: [
      { x: 1470, y: 428, r: 7 },
      { x: 1000, y: 788, r: 10 },
    ],
    tail: [560, 850],
  },
  // tablet: a crop of the desktop stage
  wide: {
    W: 1680,
    H: 945,
    view: [520, 140, 1120, 760],
    get quads() { return LAYOUTS.stage.quads },
    get king() { return LAYOUTS.stage.king },
    get glow() { return LAYOUTS.stage.glow },
    orbit: ORBIT_STAGE,
    get front() { return LAYOUTS.stage.front },
    get nodes() { return LAYOUTS.stage.nodes },
    get tail() { return LAYOUTS.stage.tail },
  },
  // mobile: a diagonal cascade, cards near full width so their text stays readable
  tall: {
    W: 600,
    H: 1080,
    view: [0, 0, 600, 1080],
    quads: {
      prepare: [[52, 24], [596, 46], [574, 402], [30, 380]],
      manage: [[26, 318], [570, 340], [548, 696], [4, 674]],
      analyse: [[10, 612], [554, 640], [534, 1060], [0, 1030]],
    },
    king: { x: 420, y: 398, h: 232 },
    glow: { x: 40, y: 960, w: 520, h: 110 },
    orbit: ORBIT_TALL,
    front: '0,1080 0,1000 600,960 600,1080',
    nodes: [{ x: 520, y: 1010, r: 8 }],
    tail: [40, 1060],
  },
}

export const panelGeometry = (layout, key) => {
  const q = layout.quads[key]
  const [w, h] = SIZE[key]
  return {
    w,
    h,
    transform: quadMatrix(w, h, q),
    edge: quadMatrix(w, h, offset(q, 5, 9)),
    origin: centre(q),
  }
}
