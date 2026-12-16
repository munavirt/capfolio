/** Sticky photographic frame: all five photographs stacked, driven by the active subject. */
export default function AtlasFrame({ subjects }) {
  return (
    <div className="atl__frame-wrap">
      <div className="atl__frame">
        <div className="atl__layer">
        {subjects.map((s, i) => (
          <div className="atl__photo" data-photo={i} key={s.id} aria-hidden={i !== 0}>
            <img
              src={s.image}
              alt={s.alt}
              width="1600"
              height="1200"
              loading={i === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />
          </div>
        ))}
        </div>
      </div>
      <p className="atl__caption" aria-live="polite">
        <span className="atl__cap-num">01 / 0{subjects.length}</span>
        <span className="atl__cap-name">{subjects[0].title}</span>
      </p>
    </div>
  )
}
