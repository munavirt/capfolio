import AtlasMedia from './AtlasMedia.jsx'

/** Sticky frame: all five visuals stacked, driven by the active subject.
 *  The visuals are decorative duplicates of the list (each subject's text is in the list),
 *  so they are hidden from assistive technology; the caption announces changes. */
export default function AtlasFrame({ subjects }) {
  return (
    <div className="atl__frame-wrap">
      <div className="atl__frame" aria-hidden="true">
        <div className="atl__layer">
          {subjects.map((s, i) => (
            <div className="atl__photo" data-photo={i} key={s.id}>
              <AtlasMedia subject={s} sizes="(min-width: 900px) 44vw, 1px" loading={i === 0 ? 'eager' : 'lazy'} hidden />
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
