import Photo from './Photo.jsx'
import AtlasPlate from './AtlasPlate.jsx'

/** A subject's visual: its photograph, or its illustrative plate when no photo exists yet. */
export default function AtlasMedia({ subject, sizes, loading = 'lazy', hidden = false }) {
  if (subject.image) {
    return <Photo image={subject.image} alt={hidden ? '' : subject.alt} sizes={sizes} loading={loading} />
  }
  return <AtlasPlate kind={subject.plate} alt={hidden ? '' : subject.alt} />
}
