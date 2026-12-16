export default function AtlasSubject({ subject, index, inline, active }) {
  const { number, title, description, image, alt } = subject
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
          <img src={image} alt={alt} width="1600" height="1200" loading="lazy" decoding="async" />
        </div>
      )}
    </li>
  )
}
