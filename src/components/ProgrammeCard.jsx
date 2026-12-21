import { ArrowRight } from 'lucide-react'
import Photo from './Photo.jsx'
import { programmeEnquiry } from '../data/site.js'

/*
 * Stacked cards (<1000px): the progression path turns vertical. Each card carries the same
 * node on its bottom edge, a line drops from it to the next card, and the last one ends in
 * the path's arrow, pointing on to What You'll Learn. Hidden where ProgressionPath shows.
 */
function Step({ last }) {
  return (
    <span className={`pstep ${last ? 'pstep--last' : ''}`} aria-hidden>
      <span className="pstep__line" />
      {last && (
        <svg className="pstep__arrow" viewBox="0 0 32 20" focusable="false">
          <path d="M3 4 L16 17 L29 4" fill="none" stroke="#4fa832" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
      <span className="pstep__node" />
    </span>
  )
}

export default function ProgrammeCard({ programme, index, last }) {
  const { number, title, description, image, alt, id } = programme
  const name = title.join(' ')
  const href = programmeEnquiry(name)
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
        <Photo
          image={image}
          alt={alt}
          sizes="(min-width: 1000px) 30vw, (min-width: 640px) 620px, 92vw"
          draggable="false"
        />
      </div>

      <a className="pcard__cta" href={href} target="_blank" rel="noopener noreferrer">
        <span>
          Explore {name}
          <span className="visually-hidden"> (opens WhatsApp)</span>
        </span>
        <span className="pcard__btn" aria-hidden>
          <ArrowRight size={16} strokeWidth={1.8} />
        </span>
      </a>
    </article>
    <Step last={last} />
    </div>
  )
}
