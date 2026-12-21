import AtlasMedia from './AtlasMedia.jsx'

export default function AtlasSubject({ subject, index, inline, active }) {
  const { number, title, description } = subject
  return (
    <li className={`atl__item ${active ? 'is-active' : ''}`} data-index={index}>
      <span className="atl__bar" aria-hidden>
        <i />
      </span>
      <div className="atl__row">
        <span className="atl__num" aria-hidden>
          {number}
        </span>
        <div className="atl__text">
          <h3 className="atl__title">
            <span className="visually-hidden">{number}. </span>
            {title}
          </h3>
          <p className="atl__desc">{description}</p>
        </div>
      </div>
      {inline && (
        <div className="atl__inline">
          <AtlasMedia subject={subject} sizes="(min-width: 640px) 86vw, 100vw" />
        </div>
      )}
    </li>
  )
}
