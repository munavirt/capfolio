import { ArrowRight } from 'lucide-react'

export default function ProgrammeCard({ programme, index }) {
  const { number, title, description, image, alt, href, id } = programme
  return (
    <div className="pcard-px">
    <article className="pcard" data-card={index} aria-labelledby={`${id}-title`}>
      <p className="pcard__num">
        <span>{number}</span>
        <i aria-hidden />
      </p>
      <h3 className="pcard__title" id={`${id}-title`}>
        {title.map((l) => (
          <span key={l}>{l}</span>
        ))}
      </h3>
      <p className="pcard__desc">{description}</p>

      <div className="pcard__media">
        <img
          src={image}
          alt={alt}
          width="1280"
          height="720"
          loading="lazy"
          decoding="async"
          draggable="false"
        />
      </div>

      <a className="pcard__cta" href={href} aria-label={`Explore programme: ${title.join(' ')}`}>
        <span>Explore programme</span>
        <span className="pcard__btn" aria-hidden>
          <ArrowRight size={16} strokeWidth={1.8} />
        </span>
      </a>
    </article>
    </div>
  )
}
