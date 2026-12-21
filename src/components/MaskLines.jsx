/** Headline lines, each in its own mask so it can rise into place; `accent` lines are green. */
export default function MaskLines({ lines = [], accent = [], accentClass, rv = false }) {
  const attr = rv ? { 'data-rv': 'line' } : {}
  return (
    <>
      {lines.map((l) => (
        <span className="mask" key={l}><span className="mask__in" {...attr}>{l}</span></span>
      ))}
      {accent.map((l) => (
        <span className="mask" key={l}><span className={`mask__in ${accentClass}`} {...attr}>{l}</span></span>
      ))}
    </>
  )
}
