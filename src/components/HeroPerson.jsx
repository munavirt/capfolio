/**
 * One photographic learner in the hero artwork.
 * Transparent cut-out (WebP with PNG fallback) plus an optional soft contact shadow.
 * The outer `.fig` wrapper is driven by the scroll timeline; `.fig__in` by the intro,
 * so the two GSAP timelines never tween the same element.
 */
const BASE = '/images/hero/characters/'

export default function HeroPerson({ variant, file, width, height, depth = 1, shadow = true }) {
  return (
    <div className={`fig fig--${variant}`} data-depth={depth} style={{ '--ar': `${width} / ${height}` }}>
      <div className="fig__in">
        {shadow && <span className="fig__shadow" aria-hidden />}
        <picture>
          <source srcSet={`${BASE}${file}.webp`} type="image/webp" />
          <img
            className="fig__img"
            src={`${BASE}${file}.png`}
            width={width}
            height={height}
            alt=""
            decoding="async"
            draggable="false"
          />
        </picture>
      </div>
    </div>
  )
}
