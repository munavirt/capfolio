/*
 * Miniature illustrated people — flat, custom SVG, one per pose.
 * Each is drawn in its own small viewBox so it can be positioned on the lettering.
 */

const SKIN = '#b97d57'
const SKIN_D = '#a36b48'
const HAIR = '#231a17'
const NAVY = '#26303b'
const TAN = '#cdb892'
const SHADOW = 'rgba(20,40,28,.14)'

const Shadow = ({ cx, cy, rx }) => <ellipse cx={cx} cy={cy} rx={rx} ry="3" fill={SHADOW} />

/** Walking student with backpack — beside the "C" */
export function Walker({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 95 160" aria-hidden focusable="false">
      <Shadow cx="50" cy="155" rx="30" />
      {/* back leg + shoe */}
      <path d="M47 86 L33 140" stroke={NAVY} strokeWidth="12" strokeLinecap="round" />
      <path d="M21 150 Q21 143 31 144 L40 146 L40 151 Z" fill="#d8d3c6" />
      {/* front leg + shoe */}
      <path d="M53 86 L68 138" stroke={NAVY} strokeWidth="12" strokeLinecap="round" />
      <path d="M62 147 Q62 141 72 142 L84 146 L84 151 L63 151 Z" fill="#d8d3c6" />
      {/* backpack */}
      <rect x="26" y="40" width="17" height="38" rx="7" fill="#4b3a2f" />
      <rect x="29" y="52" width="11" height="8" rx="3" fill="#6a5443" />
      {/* torso */}
      <path d="M40 38 Q51 31 63 38 L61 92 L42 92 Z" fill="#e3e7e4" />
      {/* arms */}
      <path d="M44 42 L40 66" stroke="#e3e7e4" strokeWidth="9" strokeLinecap="round" />
      <path d="M40 62 L39 74" stroke={SKIN} strokeWidth="7" strokeLinecap="round" />
      <path d="M60 42 L68 64" stroke="#e3e7e4" strokeWidth="9" strokeLinecap="round" />
      <path d="M67 60 L71 71" stroke={SKIN} strokeWidth="7" strokeLinecap="round" />
      {/* head */}
      <rect x="49" y="26" width="7" height="10" rx="3" fill={SKIN_D} />
      <circle cx="53" cy="20" r="10" fill={SKIN} />
      <path d="M43 18 Q44 8 54 9 Q63 10 63 19 Q58 14 52 15 Q46 15 43 20 Z" fill={HAIR} />
      <path d="M50 24 Q54 33 61 24 Q61 29 55 31 Q50 30 50 24 Z" fill={HAIR} opacity=".85" />
    </svg>
  )
}

/** Seated with a laptop, leaning on the "a" */
export function LaptopSitter({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 90 118" aria-hidden focusable="false">
      <Shadow cx="46" cy="113" rx="34" />
      {/* lower legs */}
      <path d="M62 78 L70 104" stroke={TAN} strokeWidth="12" strokeLinecap="round" />
      <path d="M66 106 Q68 100 76 102 L86 106 L86 111 L66 111 Z" fill="#d8d3c6" />
      {/* thighs */}
      <path d="M26 74 L64 78" stroke={TAN} strokeWidth="14" strokeLinecap="round" />
      {/* torso (black tee) */}
      <path d="M14 30 Q26 22 36 30 L40 78 L18 82 Z" fill="#17191b" />
      {/* arm to laptop */}
      <path d="M34 36 L50 58" stroke="#17191b" strokeWidth="8" strokeLinecap="round" />
      <path d="M49 56 L56 60" stroke={SKIN} strokeWidth="6" strokeLinecap="round" />
      {/* laptop */}
      <path d="M44 62 L64 60 L68 44 L50 46 Z" fill="#8a9097" />
      <path d="M44 62 L66 61 L66 64 L44 65 Z" fill="#5c6269" />
      {/* head */}
      <rect x="20" y="17" width="6" height="9" rx="3" fill={SKIN_D} />
      <circle cx="26" cy="12" r="9.5" fill={SKIN} />
      <path d="M16 11 Q17 1 27 2 Q36 3 36 11 Q31 7 25 8 Q19 8 16 13 Z" fill={HAIR} />
      <path d="M26 17 Q31 26 35 17 Q35 22 30 24 Q26 23 26 17 Z" fill={HAIR} opacity=".85" />
    </svg>
  )
}

/** Cross-legged on top of the "F", laptop open */
export function TopSitter({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 84 76" aria-hidden focusable="false">
      <Shadow cx="42" cy="73" rx="30" />
      {/* crossed legs */}
      <path d="M12 64 Q24 52 48 58 Q70 56 76 66 Q60 72 40 70 Q22 72 12 64 Z" fill="#3b4a5a" />
      <path d="M20 68 L38 69" stroke="#d8d3c6" strokeWidth="6" strokeLinecap="round" />
      <path d="M52 68 L70 68" stroke="#d8d3c6" strokeWidth="6" strokeLinecap="round" />
      {/* torso (sage shirt) */}
      <path d="M26 28 Q38 20 48 28 L52 62 L28 64 Z" fill="#cfdcc4" />
      {/* arm to laptop */}
      <path d="M46 34 L60 48" stroke="#cfdcc4" strokeWidth="8" strokeLinecap="round" />
      <path d="M59 47 L64 50" stroke={SKIN} strokeWidth="6" strokeLinecap="round" />
      {/* laptop */}
      <path d="M52 56 L72 54 L74 38 L56 40 Z" fill="#2a2d31" />
      <path d="M52 56 L73 55 L73 58 L52 59 Z" fill="#6d737a" />
      {/* head */}
      <rect x="32" y="14" width="6" height="9" rx="3" fill={SKIN_D} />
      <circle cx="37" cy="10" r="9" fill={SKIN} />
      <path d="M28 9 Q29 0 38 1 Q46 2 46 9 Q42 5 36 6 Q31 6 28 11 Z" fill={HAIR} />
      <path d="M36 15 Q41 23 45 15 Q45 20 40 22 Q36 21 36 15 Z" fill={HAIR} opacity=".85" />
    </svg>
  )
}

/** Standing student, looking up at the lettering */
export function Looker({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 62 160" aria-hidden focusable="false">
      <Shadow cx="31" cy="156" rx="22" />
      {/* legs */}
      <path d="M26 88 L25 144" stroke="#232a33" strokeWidth="11" strokeLinecap="round" />
      <path d="M37 88 L38 144" stroke="#232a33" strokeWidth="11" strokeLinecap="round" />
      <path d="M18 151 Q18 145 27 146 L31 148 L31 152 L18 152 Z" fill="#ece8de" />
      <path d="M33 148 L37 146 Q46 145 46 151 L46 152 L33 152 Z" fill="#ece8de" />
      {/* backpack */}
      <rect x="9" y="40" width="14" height="40" rx="6" fill="#3d4a3c" />
      {/* torso: long ivory top */}
      <path d="M20 38 Q32 31 44 38 L46 98 L18 98 Z" fill="#e9dfd2" />
      {/* arms */}
      <path d="M22 42 L20 80" stroke="#e9dfd2" strokeWidth="8" strokeLinecap="round" />
      <path d="M42 42 L44 80" stroke="#e9dfd2" strokeWidth="8" strokeLinecap="round" />
      <path d="M20 78 L20 88" stroke={SKIN} strokeWidth="6" strokeLinecap="round" />
      <path d="M44 78 L44 88" stroke={SKIN} strokeWidth="6" strokeLinecap="round" />
      {/* head tilted up */}
      <rect x="28" y="27" width="7" height="12" rx="3" fill={SKIN_D} />
      <ellipse cx="33" cy="20" rx="9.5" ry="10.5" fill={SKIN} />
      <path d="M22 22 Q20 6 33 7 Q46 8 44 24 Q42 12 33 13 Q26 14 25 26 Z" fill={HAIR} />
      <circle cx="22" cy="14" r="6" fill={HAIR} />
    </svg>
  )
}

/** Sitting with an open book, beside the last "o" */
export function Reader({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 92 100" aria-hidden focusable="false">
      <Shadow cx="46" cy="96" rx="36" />
      {/* folded legs */}
      <path d="M10 82 Q30 66 56 74 Q76 76 84 86 Q66 94 44 92 Q24 94 10 82 Z" fill={TAN} />
      <path d="M12 86 L26 90" stroke={SKIN} strokeWidth="6" strokeLinecap="round" />
      {/* torso (green tee) */}
      <path d="M42 36 Q54 28 64 36 L68 78 L44 82 Z" fill="#3f7b4e" />
      {/* arms to book */}
      <path d="M46 42 L34 62" stroke="#3f7b4e" strokeWidth="8" strokeLinecap="round" />
      <path d="M33 60 L28 66" stroke={SKIN} strokeWidth="6" strokeLinecap="round" />
      {/* book */}
      <path d="M12 62 L30 66 L34 52 L16 48 Z" fill="#e9c75a" />
      <path d="M12 62 L30 66 L30 69 L12 65 Z" fill="#c9a437" />
      {/* head, bowed to book */}
      <rect x="42" y="21" width="6" height="9" rx="3" fill={SKIN_D} />
      <circle cx="49" cy="17" r="9.5" fill={SKIN} />
      <path d="M39 17 Q39 6 50 7 Q59 8 59 16 Q54 11 47 12 Q42 13 40 19 Z" fill={HAIR} />
      <path d="M40 20 Q42 28 50 26 Q44 31 40 24 Z" fill={HAIR} opacity=".85" />
    </svg>
  )
}
