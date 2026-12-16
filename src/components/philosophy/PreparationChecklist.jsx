/** A trading-plan sheet lying on the Prepare card: four checked steps and a pen. */
const ITEMS = ['Plan', 'Analyse', 'Manage risk', 'Review']

export default function PreparationChecklist() {
  return (
    <div className="pha-sheet">
      <p className="pha-sheet__head">Trading plan</p>
      <ul className="pha-check">
        {ITEMS.map((t) => (
          <li key={t} className="pha-check__row">
            <svg className="pha-check__box" viewBox="0 0 24 24" aria-hidden focusable="false">
              <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="#fff" stroke="#43885A" strokeWidth="2" />
              <path className="pha-check__tick" d="M6.5 12.5 L10.4 16.2 L17.8 7.8" fill="none" stroke="#267448" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="pha-check__label">{t}</span>
            <span className="pha-check__rule" aria-hidden />
          </li>
        ))}
      </ul>
      <svg className="pha-pen" viewBox="0 0 40 240" aria-hidden focusable="false">
        <defs>
          <linearGradient id="pha-pen-body" x1="0" x2="1">
            <stop offset="0" stopColor="#0f2f20" />
            <stop offset=".45" stopColor="#2c6a46" />
            <stop offset="1" stopColor="#0f2f20" />
          </linearGradient>
          <linearGradient id="pha-pen-metal" x1="0" x2="1">
            <stop offset="0" stopColor="#8d9690" />
            <stop offset=".5" stopColor="#eef2ee" />
            <stop offset="1" stopColor="#7c847f" />
          </linearGradient>
        </defs>
        <rect x="11" y="6" width="18" height="168" rx="8" fill="url(#pha-pen-body)" />
        <rect x="26" y="20" width="4" height="66" rx="2" fill="url(#pha-pen-metal)" />
        <rect x="11" y="168" width="18" height="14" fill="url(#pha-pen-metal)" />
        <path d="M11 182 L29 182 L22 222 L18 222 Z" fill="url(#pha-pen-metal)" />
        <path d="M18 222 L22 222 L20 232 Z" fill="#1a2420" />
      </svg>
    </div>
  )
}
